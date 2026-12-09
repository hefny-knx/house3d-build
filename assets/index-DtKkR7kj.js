const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-C1s7hNye.js","./editor-BJSQDGUr.css","./scan-CiUCubys.js","./scan-DrPONqNR.css","./console-C0bNvZ04.js","./console-keppEKOa.css","./island-JebMD2f8.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const om="modulepreload",rm=function(n,t){return new URL(n,t).href},ih={},ta=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=r(e.map(d=>{if(d=rm(d,i),d in ih)return;ih[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===d&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":om,h||(g.as="script"),g.crossOrigin="",g.href=d,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,p)=>{g.addEventListener("load",_),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},fu="homeassistant";function ke(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Ja=(n,t,e)=>Math.min(e,Math.max(t,n)),am=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Ja(i,0,255)).toString(16).padStart(2,"0")).join(""),lm=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Tl=n=>!n||n.state==="unavailable"||n.state==="unknown";function Rp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const cm=["auto","low","medium","high","turbo"],dm={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Lp(n=[]){const t={};for(const[e,i]of Object.entries(dm)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function um(n){if(Tl(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Ja(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Ja(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Ja(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=am(...t.rgb_color)),e}function hm(n){if(Tl(n))return null;const t=n.attributes||{},e=Rp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,d])=>d===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Lp(t.fan_modes),r=Object.entries(o).find(([,d])=>d===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const c={modes:["cool","heat","dry","fan","auto"].filter(d=>e[d]),fans:cm.filter(d=>o[d]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:c}}function fm(n){if(Tl(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const sh="script.light_soft_fade",pm=.6;function mm([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let c=0;return o>0&&(c=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(c*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function gm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=mm(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function vm(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(u,f={},g=o)=>[g,u,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const u={};Number.isFinite(t.brightness)&&(u.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(u.color_temp_kelvin=Math.round(t.temp));const f=lm(t.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&t.on!==!0)return[];const g=Object.keys(u).length&&s?.[sh]?gm(t,i,f,e):null;return g?[["script","turn_on",{entity_id:sh,variables:{lights:n,to:g,seconds:pm}}]]:[a("turn_on",u)]}if(o!=="climate")return[];const l=i?.attributes||{},c=Rp(l.hvac_modes),d=Lp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const u=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",g=t.mode||(u?f:e?.mode)||f,_=c[g]||Object.values(c)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&d[t.fan]&&h.push(a("set_fan_mode",{fan_mode:d[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof t[u]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[u]?u:"none"}));return h}const Tr=new Map;function _m(n){Tr.clear();const t=e=>e?.service===fu&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Tr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Tr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function xm({id:n,patch:t,state:e}){const i=Tr.get(n),s=ke();if(!i?.entity||!s)return;const o=vm(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:c,...d}=l;await s.callService(r,a,d,{entity_id:c})}}const Pp=new Set,ym=n=>{Pp.add(n)};function Mm(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=ke();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[c,d]of Tr){const h=d.entity?r.states[d.entity]:null,u=d.sensor?r.states[d.sensor]:null,f=e.get(c);if(Pp.delete(c)||i||!f||f.s!==h||f.t!==u)if(e.set(c,{s:h,t:u}),d.kind==="light"){const p=um(h);p&&(a.lights[c]=p,l=!0)}else{const p=h?hm(h):null,m=p?{...p.ac}:{},b=fm(u);b!=null&&(m.roomTemp=b),Object.keys(m).length&&(a.acs[c]=m,l=!0),p&&(a.features[c]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function bm(){const n=ke();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:fu,id:i,name:a.friendly_name||i,room:t(i),online:!Tl(s)};if(r==="light"){const c=a.supported_color_modes||[],d=[];c.some(h=>h!=="onoff")&&d.push("brightness"),c.includes("color_temp")&&d.push("temp"),c.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&d.push("color"),e.push({...l,kind:"light",capabilities:d,detail:`light · ${c.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const c=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:c,detail:`cover · ${a.device_class||"cover"}${c.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Jc="house3d-data";async function Dp(){const n=ke();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Jc}))?.house3d_plan||null}catch{return null}}async function Qc(n){const t=ke();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Jc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Jc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function wm(n){const t=ke();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===fu&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function Sm(n,t){const e=ke();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function Em(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=ke()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function oh(){const n=ke()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function Tm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const u=ke()?.states||{};return t&&u[t]?t:Object.keys(u).find(f=>f.startsWith("weather."))||null},l=()=>{const u=r&&ke()?.states?.[r];if(!u){n(null);return}if(u.state==="unavailable"||u.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:oh()}:null);return}const f=u.attributes||{},g={entity:r,condition:u.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:oh()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...g,at:Date.now()}))}catch{}n(g)},c=async()=>{const u=ke()?.connection;if(!(!u||!r||o))try{o=await u.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},d=()=>{const u=a();if(u!==r){r=u;try{o?.()}catch{}o=null,s=null,c()}const f=r&&ke()?.states?.[r];f!==i&&(i=f,l())};d();const h=setInterval(d,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const ln=n=>ke()?.states?.[n]||null;function rh(n){const t=ke();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function ea(n,t,e={}){const i=ke();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function Ms(n,t,e={},i=null){const s=ke();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Am(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=ke()?.states;if(l)for(const c of i){const d=l[c.distance];let h=d?Number(d.state):NaN;const u=d?.attributes?.unit_of_measurement;u==="cm"?h/=100:u==="mm"?h/=1e3:u==="ft"&&(h*=.3048);const f={present:o(l[c.presence]),moving:o(l[c.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[c.inBed])},g=JSON.stringify(f);s.get(c.id)!==g&&(s.set(c.id,g),t(c.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const td=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],Cm=["switch","outlet"],Rm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],hT=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],Lm=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],Pm=["curtain","shutter"],Dm=n=>Rm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Im=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},ah=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],Ip=["leak","gas","co2"],Nm=[...Ip,"valve","siren"],Um={switch:1.2,outlet:.3},na={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Om={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Fm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},lh={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function km([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in na)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Fm[o.type])+.04,a=Om[o.type]+.04,l=(o.rot||0)*Math.PI/180,c=n-o.pos[0],d=t-o.pos[1],h=c*Math.cos(l)-d*Math.sin(l),u=c*Math.sin(l)+d*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(u)>a/2)continue;const f=typeof na[o.type]=="function"?na[o.type](o):na[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function ch([n,t],e,i=[]){const s=(l,c)=>e.some(d=>l>d.x&&l<d.x+d.w&&c>d.z&&c<d.z+d.d),o=(l,c)=>i.some(d=>(d.type==="open"||d.type==="door")&&l>=Math.min(d.from[0],d.to[0])-.01&&l<=Math.max(d.from[0],d.to[0])+.01&&c>=Math.min(d.from[1],d.to[1])-.01&&c<=Math.max(d.from[1],d.to[1])+.01);let r=null;const a=.05;for(const l of e){const c=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[d,h,u,f,[g,_],p]of c)for(let m=d+.1;m<=h-.1+1e-6;m+=a){const[b,T]=f==="x"?[m,u]:[u,m];if(s(b+g*.06,T+_*.06)||o(b,T))continue;const M=Math.hypot(n-b,t-T);(!r||M<r.d)&&(r={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(T*1e3)/1e3],rot:p})}}return r}const dh=["north","south","east","west"];class ed extends Error{}const nd=td,Or=["tuya","link","sensor"];function Bm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Bn=n=>!!Bm(n),fT={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},br=["oak","walnut","tile","stone","marble","carpet","paving","grass"],ll=.3;function pu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function mu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Dp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new ed(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new ed(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function pT(){return gu(await mu())}function mn(n,t){if(!n)throw new ed(t)}const ia=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function gu(n){mn(n&&typeof n=="object","Plan must be a JSON object"),mn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,S)=>{mn(typeof x=="string"&&x,`${S} is missing an "id"`),mn(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=pu(n).map(x=>{mn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const S=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,k={id:x.id,name:x.name||x.id,wallHeight:S,elevation:o,wallColor:[x.wallColor,n.wallColor].find(O=>typeof O=="string"&&/^#[0-9a-f]{6}$/i.test(O))||null};return o+=S+ll,k}),a=r[0].id,l=(x,S)=>x.level==null?a:(mn(s.has(x.level),`${S} is on unknown floor "${x.level}"`),x.level),c=[],d=n.rooms.map(x=>{e(x.id,"A room"),mn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[S,k,O,G]=x.rect;return mn(O>0&&G>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:S,z:k,w:O,d:G,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(d.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of d){const S=x.partOf?h.get(x.partOf):x;mn(S,`Room "${x.id}" is part of unknown room "${x.partOf}"`),c.push({id:S.id,part:x.id,name:S.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?S.floor:x.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const u=[...h.values()].map(x=>{const S=c.filter(U=>U.id===x.id),k=Math.min(...S.map(U=>U.x)),O=Math.min(...S.map(U=>U.z)),G=Math.max(...S.map(U=>U.x+U.w)),H=Math.max(...S.map(U=>U.z+U.d));return{id:x.id,name:x.name,x:k,z:O,w:G-k,d:H-O,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(u.map(x=>x.id)),g=new Map(d.map(x=>[x.id,x.partOf||x.id])),_=new Map(u.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,S)=>(mn(ia(x.from)&&ia(x.to),`Opening #${S+1} needs "from" and "to" points`),mn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${S+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${S+1}`)})),m=(n.lights||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};return e(S.id,"A light"),mn(f.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),mn(td.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${td.join(", ")})`),mn(ia(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:_.get(S.room),...T(S)}}),b=new Set(m.map(x=>x.id));for(const x of m)mn(!x.poweredBy||b.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),mn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function T(x){const S=Cm.includes(x.type),k=!!(x.link?.id||x.tuya?.deviceId),O=Pm.includes(x.type),G={plate:S,dumb:!S&&!O&&!k&&(!!x.poweredBy||ah.includes(x.type)),device:ah.includes(x.type),poweredBy:x.poweredBy||null};if(S){G.capabilities=[];const H=ch(x.pos,c.filter(U=>U.id===x.room),p);H&&H.d<.6&&(G.pos=H.pos,G.rot=H.rot),G.y=x.y??Um[x.type]}if(Lm.includes(x.type)){const H=ch(x.pos,c.filter(U=>U.id===x.room),p);H&&H.d<.6&&(G.pos=H.pos,G.rot=H.rot)}if((G.dumb||G.device)&&!O&&(G.capabilities=[]),O&&(G.cover=!0),x.type==="tv"&&(G.color=x.color||"#7fb0ff"),x.type==="washer"&&(G.color=x.color||"#9cc8ff"),x.type==="dryer"&&(G.color=x.color||"#ffb27a"),x.type==="bike"&&(G.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(G.color=x.color||"#4dff9a"),x.type==="leak"&&(G.color="#3fa0ff"),x.type==="gas"&&(G.color="#ff3b2f"),x.type==="valve"&&(G.color=x.medium==="gas"?"#ffd24a":"#4dd2ff"),x.type==="siren"&&(G.color="#ff2020"),Nm.includes(x.type)&&(G.safety=x.type),lh[x.type]&&x.ySnap!==!1){const H=km(x.pos,n.furniture||[],x.level);H&&(G.surface=H,G.y=Math.round((H.top+lh[x.type](x))*1e3)/1e3)}return G}const M=(n.acs||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};e(S.id,"An AC"),mn(f.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),mn(ia(S.pos),`AC "${S.id}" needs "pos": [x, z]`),mn(dh.includes(S.wall),`AC "${S.id}" needs "wall": one of ${dh.join(", ")}`);const k=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",O=n.wallHeight??2.6,G={thermostat:1.5,cassette:O,ducted:O,floor:0,ac:2.2}[k];return{...S,name:S.name||S.id,type:k,y:S.y??G,min:S.min??16,max:S.max??30,level:_.get(S.room)}}),w=(n.scenes||[]).map(x=>(mn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,allOff:x.allOff===!0,routine:x.routine||null})),L=(n.furniture||[]).map((x,S)=>{const k=l(x,`Furniture #${S+1}`),O=r.find(G=>G.id===k).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:k,height:O+ll}:{...x,level:k}}),z=x=>({minX:Math.min(...x.map(S=>S.x)),minZ:Math.min(...x.map(S=>S.z)),maxX:Math.max(...x.map(S=>S.x+S.w)),maxZ:Math.max(...x.map(S=>S.z+S.d))}),E=z(u);for(const x of r){const S=u.filter(k=>k.level===x.id);x.bounds=S.length?z(S):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:u,roomParts:c,openings:p,furniture:L,lights:m,acs:M,scenes:w,bounds:E,network:Hm(n.network)}}const zm=["isp","router","switch","ap","camera","nvr","server","device"];function Hm(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:zm.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const mT=!1,uh=new URLSearchParams(location.search),Gm=uh.get("platform")||(uh.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Kn=Gm==="ios",Np=()=>!!ke();function gT(){}function vT(){}const mi=window.house=window.house||{};async function Vm(n,t={}){if(n==="command")return xm(t);if(n==="services.info")return{homeassistant:{connected:Np(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:bm(),errors:{}};if(n==="savePlan")return await Qc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const hh="house-control:state:v1",Up=["cool","heat","dry","fan","auto"],Op=["auto","low","medium","high","turbo"],$m=["swing","l1","l2","l3","l4","l5","off"],Vl=(n,t,e)=>Math.min(e,Math.max(t,n));function Wm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Fp=n=>!n.plate&&!n.dumb&&!n.device,$l=n=>Fp(n)&&!n.critical;function Xm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function qm(n){const t=new Set,e=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=Wm(U);for(const U of n.acs)s.acs[U.id]=Xm(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem(hh)||"null");for(const B of n.lights)B.type==="valve"&&!(U?.lights||{})[B.id]&&(s.lights[B.id].on=!0);for(const B of n.lights)B.type==="shutter"&&!(U?.lights||{})[B.id]&&Object.assign(s.lights[B.id],{on:!0,brightness:1});if(U&&U.home===n.name){for(const[B,A]of Object.entries(U.lights||{}))s.lights[B]&&Object.assign(s.lights[B],A);for(const[B,A]of Object.entries(U.acs||{}))s.acs[B]&&Object.assign(s.acs[B],A);for(const[B,A]of Object.entries(U.features||{}))s.acs[B]&&(o[B]=A);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)Dm(U)&&Object.assign(s.lights[U.id],Im(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(hh,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const c=n.lights.filter(U=>U.dumb&&U.poweredBy);function d(){for(const U of c)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){d();for(const B of t)B(U);U.type!=="tick"&&(l(),G(),U.adopted||(s.lights,s.acs,s.scene,U.source??H.source,void 0))}const u={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(B=>parseInt(U.slice(B,B+2),16)):null,m=(U,B,A)=>{if(U===B)return!0;if(typeof U=="number"&&typeof B=="number")return Math.abs(U-B)<(A==="temp"?60:A==="target"?.5:.015);const F=p(U),y=p(B);return!!(F&&y&&F.every((D,P)=>Math.abs(D-y[P])<=8))};function b(U,B){const A=_.get(U)||{want:{},timer:0};Object.assign(A.want,B),clearTimeout(A.timer),A.timer=0,_.set(U,A)}function T(U,B){const A=_.get(B);A&&(clearTimeout(A.timer),A.timer=setTimeout(()=>{_.get(B)===A&&_.delete(B),H.onSettled?.(B)},g[U]))}function M(U,B){const A=_.get(U);if(!A)return B;const F={};for(const[y,D]of Object.entries(B))y in A.want?m(D,A.want[y],y)&&(delete A.want[y],F[y]=D):F[y]=D;return F}function w(U,B,A){if(!Np())return Promise.resolve();const F=U==="light"?s.lights[B]:s.acs[B],y=Vm("command",{id:B,patch:A,state:{...F}});return Promise.race([y,new Promise(D=>setTimeout(D,2e4))])}function L(U,B,A,F){const y=f.get(B);if(y){y.pending={...y.pending,...A},y.before={...F,...y.before};return}const D={pending:null,before:null};f.set(B,D),z(U,B,A,F,D)}function z(U,B,A,F,y){const D=performance.now();w(U,B,A).catch(P=>E(U,B,A,F,y,P)).then(()=>setTimeout(()=>{if(!y.pending){f.delete(B),T(U,B);return}const[P,Y]=[y.pending,y.before];y.pending=y.before=null,z(U,B,P,Y,y)},Math.max(0,u[U]-(performance.now()-D))))}function E(U,B,A,F,y,D){const P=U==="light"?s.lights[B]:s.acs[B];let Y=!1;for(const et of D.detail?.failed||Object.keys(A))if(et in A){if(y.pending&&et in y.pending){y.before[et]=F[et];continue}P[et]===A[et]&&(P[et]=F[et],Y=!0)}Y&&h({type:U,id:B,reverted:!0}),H.onDeviceError?.(B,D.message)}function x(U,B){const A=e.get(U).capabilities,F={};return"on"in B&&(F.on=!!B.on),"brightness"in B&&A.includes("brightness")&&(F.brightness=Vl(B.brightness,.05,1)),"temp"in B&&A.includes("temp")&&(F.temp=Vl(B.temp,2200,6500),F.color=null),"color"in B&&A.includes("color")&&(F.color=B.color),"value"in B&&(F.value=Number.isFinite(B.value)?B.value:null),F}function S(U,B,{remote:A=!1}={}){const F=s.lights[U];if(!F)return!1;const y=x(U,B),D=Object.fromEntries(Object.entries(y).filter(([Y,et])=>F[Y]!==et));if(!A&&e.get(U).tuya?.sceneSwitch&&"on"in y&&(D.on=y.on),!Object.keys(D).length)return!1;const P=Object.fromEntries(Object.keys(D).map(Y=>[Y,F[Y]]));return Object.assign(F,y),A||(b(U,D),L("light",U,D,P)),!0}function k(U,B,{remote:A=!1}={}){const F=s.acs[U],y=i.get(U);if(!F)return!1;const D={...B};"target"in D&&(D.target=Vl(Math.round(D.target),y.min,y.max)),!A&&D.on===!0&&!F.on&&(D.idle=!1);const P=Object.fromEntries(Object.entries(D).filter(([Pt,W])=>F[Pt]!==W));if(!Object.keys(P).length)return!1;const Y=Object.fromEntries(Object.keys(P).map(Pt=>[Pt,F[Pt]]));Object.assign(F,D);const{roomTemp:et,idle:rt,...St}=P;return!A&&Object.keys(St).length&&(b(U,St),L("ac",U,St,Y)),!0}function O(U,B="lights"){const A=U[B]||{},F=Object.keys(B==="lights"?s.lights:s.acs),y=D=>B==="lights"?$l(e.get(D))?A["*"]?.on:void 0:i.get(D)?.critical?void 0:A["*"]?.on;return F.filter(D=>(A[D]?.on??y(D))===!0)}function G(){const U=Object.entries(s.lights).filter(([A])=>Fp(e.get(A))).map(([,A])=>A),B=Object.entries(s.acs).filter(([,A])=>A.on);return{lightsOn:U.filter(A=>A.on).length,lightsTotal:U.length,acOn:B.length,acTarget:B.length?B[0][1].target:null,acMode:B.length?B[0][1].mode:null}}const H={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:G,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:Up,fans:Op,sleep:!0,eco:!0,swing:!0}},on(U){return t.add(U),()=>t.delete(U)},setLight(U,B){const A=e.get(U);if(A?.dumb&&A.poweredBy){"on"in B&&H.setLight(A.poweredBy,{on:B.on});return}if(A?.circuit&&!B.solo){let F=!1;const y={};for(const D of["on","brightness"])D in B&&(y[D]=B[D]);for(const D of e.values())D.circuit!==A.circuit||D.dumb||(F=S(D.id,D.id===U?B:y)||F);F&&(s.scene=null,h({type:"bulk"}));return}S(U,B)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){H.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let B=!1;for(const A of Object.keys(s.lights))$l(e.get(A))&&(B=S(A,{on:U})||B);B&&(s.scene=null,h({type:"bulk"}))},setAC(U,B){k(U,B)&&h({type:"ac",id:U})},sceneActive(U){const B=n.scenes.find(A=>A.id===U);return B?.toggle?O(B).some(A=>s.lights[A]?.on):s.scene===U},applyScene(U){const B=n.scenes.find(y=>y.id===U);if(!B)return;if(B.toggle&&H.sceneActive(U)){for(const y of O(B))S(y,{on:!1});for(const y of O(B,"acs"))k(y,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}const A=["valve","leak","gas","co2","siren","presence"],F=y=>B.allOff&&!y.critical&&!A.includes(y.type);for(const y of Object.keys(s.lights)){const D=e.get(y);if(F(D)&&!D.dumb&&!(y in B.lights)){S(y,{on:!1});continue}if(F(D)&&D.dumb&&!D.poweredBy){S(y,{on:!1});continue}if(e.get(y).dumb)continue;const P={...$l(e.get(y))?B.lights["*"]||{}:{},...B.lights[y]||{}};!("color"in P)&&"temp"in P&&(P.color=null),S(y,P)}for(const y of Object.keys(s.acs)){if(B.allOff&&!i.get(y).critical){k(y,{on:!1});continue}const D={...i.get(y).critical?{}:B.acs["*"]||{},...B.acs[y]||{}};Object.keys(D).length&&k(y,D)}s.scene=U,h({type:"bulk",scene:U})},share(){s.lights,s.acs,s.scene},adopt(U){let B=!1;for(const[F,y]of Object.entries(U.lights||{}))B=S(F,y,{remote:!0})||B;for(const[F,y]of Object.entries(U.acs||{}))B=k(F,y,{remote:!0})||B;const A=U.scene??null;A!==s.scene&&(s.scene=A,B=!0),B&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let B=!1;for(const[A,F]of Object.entries(U.lights||{}))B=S(A,M(A,F),{remote:!0})||B;for(const[A,F]of Object.entries(U.acs||{}))B=k(A,M(A,F),{remote:!0})||B;for(const[A,F]of Object.entries(U.features||{}))!s.acs[A]||JSON.stringify(o[A])===JSON.stringify(F)||(o[A]=F,B=!0);B&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[B,A]of Object.entries(s.acs)){const F=i.get(B);if(F.tuya?.sensorId||F.sensor?.id||F.link?.id)continue;const y=Math.min(n.outdoorTemp-2,27),D=A.on&&A.mode!=="fan"?A.target:y,P=A.on?.2:.1,Y=Math.abs(D-A.roomTemp)<=P?D:A.roomTemp+Math.sign(D-A.roomTemp)*P;Y!==A.roomTemp&&(A.roomTemp=Math.round(Y*10)/10,U=!0)}if(U){for(const B of t)B({type:"tick"});l()}},3e3),H}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vu="186",Ym=0,fh=1,Km=2,Ar=1,Zm=2,wr=3,to=0,Jn=1,_i=2,Zi=0,Cr=1,cl=2,ph=3,mh=4,jm=5,Fo=100,Jm=101,Qm=102,tg=103,eg=104,ng=200,ig=201,sg=202,og=203,kp=204,Bp=205,rg=206,ag=207,lg=208,cg=209,dg=210,ug=211,hg=212,fg=213,pg=214,id=0,sd=1,od=2,Fr=3,rd=4,ad=5,ld=6,cd=7,zp=0,mg=1,gg=2,ji=0,_u=1,xu=2,yu=3,Al=4,Mu=5,bu=6,wu=7,Hp=300,eo=301,Wo=302,Wl=303,Xl=304,Cl=306,kr=1e3,fs=1001,dd=1002,Rn=1003,vg=1004,sa=1005,bn=1006,ql=1007,Zs=1008,li=1009,Gp=1010,Vp=1011,Br=1012,Su=1013,Ji=1014,qi=1015,Hn=1016,Eu=1017,Tu=1018,zr=1020,$p=35902,Wp=35899,Xp=1021,qp=1022,Ri=1023,_s=1026,js=1027,Yp=1028,Au=1029,no=1030,Cu=1031,Ru=1033,Qa=33776,tl=33777,el=33778,nl=33779,ud=35840,hd=35841,fd=35842,pd=35843,md=36196,gd=37492,vd=37496,_d=37488,xd=37489,dl=37490,yd=37491,Md=37808,bd=37809,wd=37810,Sd=37811,Ed=37812,Td=37813,Ad=37814,Cd=37815,Rd=37816,Ld=37817,Pd=37818,Dd=37819,Id=37820,Nd=37821,Ud=36492,Od=36494,Fd=36495,kd=36283,Bd=36284,ul=36285,zd=36286,_g=3200,Hd=0,xg=1,Rs="",pn="srgb",hl="srgb-linear",fl="linear",Ke="srgb",Yl=7680,yg=519,Mg=512,bg=513,wg=514,Lu=515,Sg=516,Eg=517,Pu=518,Tg=519,Kp=35044,pl=35048,gh="300 es",Yi=2e3,Hr=2001;function Ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cg(){const n=Gr("canvas");return n.style.display="block",n}const vh={};function ml(...n){const t="THREE."+n.shift();console.log(t,...n)}function Zp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=Zp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ze(...n){n=Zp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ho(...n){const t=n.join(" ");t in vh||(vh[t]=!0,ge(...n))}function Rg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Lg={[id]:sd,[od]:ld,[rd]:cd,[Fr]:ad,[sd]:id,[ld]:od,[cd]:rd,[ad]:Fr};class ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Rr=Math.PI/180,Xo=180/Math.PI;function ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Du(n,t){return(n%t+t)%t}function Pg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dg(n,t,e){return n!==t?(e-n)/(t-n):0}function Lr(n,t,e){return(1-e)*n+e*t}function Ig(n,t,e,i){return Lr(n,t,1-Math.exp(-e*i))}function Ng(n,t=1){return t-Math.abs(Du(n,t*2)-t)}function Ug(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kg(n,t){return n+Math.random()*(t-n)}function Bg(n){return n*(.5-Math.random())}function zg(n){n!==void 0&&(_h=n);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hg(n){return n*Rr}function Gg(n){return n*Xo}function Vg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),d=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),f=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*d,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const xs={DEG2RAD:Rr,RAD2DEG:Xo,generateUUID:ps,clamp:Re,euclideanModulo:Du,mapLinear:Pg,inverseLerp:Dg,lerp:Lr,damp:Ig,pingpong:Ng,smoothstep:Ug,smootherstep:Og,randInt:Fg,randFloat:kg,randFloatSpread:Bg,seededRandom:zg,degToRad:Hg,radToDeg:Gg,isPowerOfTwo:Vg,ceilPowerOfTwo:$g,floorPowerOfTwo:Wg,setQuaternionFromProperEuler:Xg,normalize:je,denormalize:Ci};class ie{static{ie.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(h!==_||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const b=Math.acos(p),T=Math.sin(b);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T,l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a}else{l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a;const b=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=b,c*=b,d*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-a*f,t[e+2]=c*g+d*f+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kl=new q,xh=new Zo;class we{static{we.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],b=s[1],T=s[4],M=s[7],w=s[2],L=s[5],z=s[8];return o[0]=r*_+a*b+l*w,o[3]=r*p+a*T+l*L,o[6]=r*m+a*M+l*z,o[1]=c*_+d*b+h*w,o[4]=c*p+d*T+h*L,o[7]=c*m+d*M+h*z,o[2]=u*_+f*b+g*w,o[5]=u*p+f*T+g*L,o[8]=u*m+f*M+g*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return Ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return Ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zl=new we,yh=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){const n={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ke&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ke&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Ho("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Ho("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hl]:{primaries:t,whitePoint:i,transfer:fl,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}const Oe=qg();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fo;class Yg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fo===void 0&&(fo=Gr("canvas")),fo.width=t.width,fo.height=t.height;const s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ms(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ms(e[i]/255)*255):e[i]=ms(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kg=0;class Iu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(jl(s[r].image)):o.push(jl(s[r]))}else o=jl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let Zg=0;const Jl=new q;class Ln extends ro{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,i=fs,s=fs,o=bn,r=Zs,a=Ri,l=li,c=Ln.DEFAULT_ANISOTROPY,d=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ps(),this.name="",this.source=new Iu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case dd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case dd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Hp;Ln.DEFAULT_ANISOTROPY=1;class en{static{en.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,M=(f+1)/2,w=(m+1)/2,L=(d+u)/4,z=(h+_)/4,E=(g+p)/4;return T>M&&T>w?T<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(T),s=L/i,o=z/i):M>w?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=L/s,o=E/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=z/o,s=E/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jg extends ro{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Ln(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Iu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends jg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class jp extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jg extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Qe{static{Qe.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p)}set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),o=1/po.setFromMatrixColumn(t,1).length(),r=1/po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u-_*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,tv)}lookAt(t,e,i){const s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),bs.crossVectors(i,ii),bs.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),bs.crossVectors(i,ii)),bs.normalize(),oa.crossVectors(ii,bs),s[0]=bs.x,s[4]=oa.x,s[8]=ii.x,s[1]=bs.y,s[5]=oa.y,s[9]=ii.y,s[2]=bs.z,s[6]=oa.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],b=i[3],T=i[7],M=i[11],w=i[15],L=s[0],z=s[4],E=s[8],x=s[12],S=s[1],k=s[5],O=s[9],G=s[13],H=s[2],U=s[6],B=s[10],A=s[14],F=s[3],y=s[7],D=s[11],P=s[15];return o[0]=r*L+a*S+l*H+c*F,o[4]=r*z+a*k+l*U+c*y,o[8]=r*E+a*O+l*B+c*D,o[12]=r*x+a*G+l*A+c*P,o[1]=d*L+h*S+u*H+f*F,o[5]=d*z+h*k+u*U+f*y,o[9]=d*E+h*O+u*B+f*D,o[13]=d*x+h*G+u*A+f*P,o[2]=g*L+_*S+p*H+m*F,o[6]=g*z+_*k+p*U+m*y,o[10]=g*E+_*O+p*B+m*D,o[14]=g*x+_*G+p*A+m*P,o[3]=b*L+T*S+M*H+w*F,o[7]=b*z+T*k+M*U+w*y,o[11]=b*E+T*O+M*B+w*D,o[15]=b*x+T*G+M*A+w*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],b=l*f-c*u,T=a*f-c*h,M=a*u-l*h,w=r*f-c*d,L=r*u-l*d,z=r*h-a*d;return e*(_*b-p*T+m*M)-i*(g*b-p*w+m*L)+s*(g*T-_*w+m*z)-o*(g*M-_*L+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-a*c)-i*(o*d-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=e*a-i*r,T=e*l-s*r,M=e*c-o*r,w=i*l-s*a,L=i*c-o*a,z=s*c-o*l,E=d*_-h*g,x=d*p-u*g,S=d*m-f*g,k=h*p-u*_,O=h*m-f*_,G=u*m-f*p,H=b*G-T*O+M*k+w*S-L*x+z*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/H;return t[0]=(a*G-l*O+c*k)*U,t[1]=(s*O-i*G-o*k)*U,t[2]=(_*z-p*L+m*w)*U,t[3]=(u*L-h*z-f*w)*U,t[4]=(l*S-r*G-c*x)*U,t[5]=(e*G-s*S+o*x)*U,t[6]=(p*M-g*z-m*T)*U,t[7]=(d*z-u*M+f*T)*U,t[8]=(r*O-a*S+c*E)*U,t[9]=(i*S-e*O-o*E)*U,t[10]=(g*L-_*M+m*b)*U,t[11]=(h*M-d*L-f*b)*U,t[12]=(a*x-r*k-l*E)*U,t[13]=(e*k-i*x+s*E)*U,t[14]=(_*T-g*w-p*b)*U,t[15]=(d*w-h*T+u*b)*U,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,g=o*h,_=r*d,p=r*h,m=a*h,b=l*c,T=l*d,M=l*h,w=i.x,L=i.y,z=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+M)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-M)*L,s[5]=(1-(u+m))*L,s[6]=(p+b)*L,s[7]=0,s[8]=(g+T)*z,s[9]=(p-b)*z,s[10]=(1-(u+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=po.set(s[0],s[1],s[2]).length();const a=po.set(s[4],s[5],s[6]).length(),l=po.set(s[8],s[9],s[10]).length();o<0&&(r=-r),wi.copy(this);const c=1/r,d=1/a,h=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=d,wi.elements[5]*=d,wi.elements[6]*=d,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,e.setFromRotationMatrix(wi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Yi,l=!1){const c=this.elements,d=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===Yi)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Hr)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Yi,l=!1){const c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===Yi)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===Hr)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const po=new q,wi=new Qe,Qg=new q(0,0,0),tv=new q(1,1,1),bs=new q,oa=new q,ii=new q,bh=new Qe,wh=new Zo;class Ls{constructor(t=0,e=0,i=0,s=Ls.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ls.DEFAULT_ORDER="XYZ";let Nu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ev=0;const Sh=new q,mo=new Zo,is=new Qe,ra=new q,ir=new q,nv=new q,iv=new Zo,Eh=new q(1,0,0),Th=new q(0,1,0),Ah=new q(0,0,1),Ch={type:"added"},sv={type:"removed"},go={type:"childadded",child:null},Ql={type:"childremoved",child:null};class un extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new q,e=new Ls,i=new Zo,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new we}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(ir,ra,this.up):is.lookAt(ra,ir,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(is),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),go.child=t,this.dispatchEvent(go),go.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sv),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,nv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,iv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new q(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ie extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ov={type:"move"};class tc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},aa={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=Du(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=ec(r,o,t+1/3),this.g=ec(r,o,t),this.b=ec(r,o,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function i(o){o!==void 0&&parseFloat(o)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const i=Jp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Oe.workingToColorSpace(Un.copy(this),t),Math.round(Re(Un.r*255,0,255))*65536+Math.round(Re(Un.g*255,0,255))*256+Math.round(Re(Un.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Un.copy(this),e);const i=Un.r,s=Un.g,o=Un.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=pn){Oe.workingToColorSpace(Un.copy(this),t);const e=Un.r,i=Un.g,s=Un.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(aa);const i=Lr(ws.h,aa.h,e),s=Lr(ws.s,aa.s,e),o=Lr(ws.l,aa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Yt;Yt.NAMES=Jp;class rv extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Si=new q,ss=new q,nc=new q,os=new q,vo=new q,_o=new q,Rh=new q,ic=new q,sc=new q,oc=new q,rc=new en,ac=new en,lc=new en;class xi{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Si.subVectors(s,e),ss.subVectors(i,e),nc.subVectors(t,e);const r=Si.dot(Si),a=Si.dot(ss),l=Si.dot(nc),c=ss.dot(ss),d=ss.dot(nc),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,os.x),l.addScaledVector(r,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return rc.setScalar(0),ac.setScalar(0),lc.setScalar(0),rc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(rc,o.x),r.addScaledVector(ac,o.y),r.addScaledVector(lc,o.z),r}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),ss.subVectors(t,e),Si.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Si.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return xi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;vo.subVectors(s,i),_o.subVectors(o,i),ic.subVectors(t,i);const l=vo.dot(ic),c=_o.dot(ic);if(l<=0&&c<=0)return e.copy(i);sc.subVectors(t,s);const d=vo.dot(sc),h=_o.dot(sc);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(vo,r);oc.subVectors(t,o);const f=vo.dot(oc),g=_o.dot(oc);if(g>=0&&f<=g)return e.copy(o);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(_o,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Rh.subVectors(o,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(Rh,a);const m=1/(p+_+u);return r=_*m,a=u*m,e.copy(i).addScaledVector(vo,r).addScaledVector(_o,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Pi{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ei):Ei.fromBufferAttribute(o,r),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),ca.subVectors(this.max,sr),xo.subVectors(t.a,sr),yo.subVectors(t.b,sr),Mo.subVectors(t.c,sr),Ss.subVectors(yo,xo),Es.subVectors(Mo,yo),Fs.subVectors(xo,Mo);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Fs.z,Fs.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Fs.z,0,-Fs.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Fs.y,Fs.x,0];return!cc(e,xo,yo,Mo,ca)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,xo,yo,Mo,ca))?!1:(da.crossVectors(Ss,Es),e=[da.x,da.y,da.z],cc(e,xo,yo,Mo,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const rs=[new q,new q,new q,new q,new q,new q,new q,new q],Ei=new q,la=new Pi,xo=new q,yo=new q,Mo=new q,Ss=new q,Es=new q,Fs=new q,sr=new q,ca=new q,da=new q,ks=new q;function cc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ks.fromArray(n,o);const a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),d=i.dot(ks);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const gn=new q,ua=new ie;let av=0;class zn extends ro{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:av++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kp,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),o=je(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Qp extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class t0 extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ue extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const lv=new Pi,or=new q,dc=new q;class ao{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lv.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);const e=or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(dc)),this.expandByPoint(or.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let cv=0;const gi=new Qe,uc=new un,bo=new q,si=new Pi,rr=new Pi,Mn=new q;class an extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?t0:Qp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new we().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ue(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];si.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(si.min,rr.min),si.expandByPoint(Mn),Mn.addVectors(si.max,rr.max),si.expandByPoint(Mn)):(si.expandByPoint(rr.min),si.expandByPoint(rr.max))}si.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Mn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Mn.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),Mn.add(bo)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new q,l[E]=new q;const c=new q,d=new q,h=new q,u=new ie,f=new ie,g=new ie,_=new q,p=new q;function m(E,x,S){c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,x),h.fromBufferAttribute(i,S),u.fromBufferAttribute(o,E),f.fromBufferAttribute(o,x),g.fromBufferAttribute(o,S),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const k=1/(f.x*g.y-g.x*f.y);isFinite(k)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(k),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(k),a[E].add(_),a[x].add(_),a[S].add(_),l[E].add(p),l[x].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,x=b.length;E<x;++E){const S=b[E],k=S.start,O=S.count;for(let G=k,H=k+O;G<H;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const T=new q,M=new q,w=new q,L=new q;function z(E){w.fromBufferAttribute(s,E),L.copy(w);const x=a[E];T.copy(x),T.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(L,x);const k=M.dot(l[E])<0?-1:1;r.setXYZW(E,T.x,T.y,T.z,k)}for(let E=0,x=b.length;E<x;++E){const S=b[E],k=S.start,O=S.count;for(let G=k,H=k+O;G<H;G+=3)z(t.getX(G+0)),z(t.getX(G+1)),z(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,c=new q,d=new q,h=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new zn(u,d,h)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kp,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Gn=new q;class Ki{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),o=je(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ki(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const hc=new q,dv=new q,uv=new we;class Cs{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=hc.subVectors(i,e).cross(dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(hc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uv.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hv=0;class Ds extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Cr,this.side=to,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kp,this.blendDst=Bp,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qo extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wo;const ar=new q,So=new q,Eo=new q,To=new ie,lr=new ie,n0=new Qe,ha=new q,cr=new q,fa=new q,Lh=new ie,fc=new ie,Ph=new ie;class Vr extends un{constructor(t=new qo){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new e0(e,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new Ki(i,3,0,!1)),wo.setAttribute("uv",new Ki(i,2,3,!1))}this.geometry=wo,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),n0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-Eo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;pa(ha.set(-.5,-.5,0),Eo,r,So,s,o),pa(cr.set(.5,-.5,0),Eo,r,So,s,o),pa(fa.set(.5,.5,0),Eo,r,So,s,o),Lh.set(0,0),fc.set(1,0),Ph.set(1,1);let a=t.ray.intersectTriangle(ha,cr,fa,!1,ar);if(a===null&&(pa(cr.set(-.5,.5,0),Eo,r,So,s,o),fc.set(0,1),a=t.ray.intersectTriangle(ha,fa,cr,!1,ar),a===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:xi.getInterpolation(ar,ha,cr,fa,Lh,fc,Ph,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(n,t,e,i,s,o){To.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(lr.x=o*To.x-s*To.y,lr.y=s*To.x+o*To.y):lr.copy(To),n.copy(t),n.x+=lr.x,n.y+=lr.y,n.applyMatrix4(n0)}const as=new q,pc=new q,ma=new q,ga=new q;class Rl{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(pc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pc).addScaledVector(ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);const i=as.dot(this.direction),s=as.dot(as)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,g=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=i.x-r.x,b=i.y-r.y,T=i.z-r.z,M=Math.abs(l),w=Math.abs(c),L=Math.abs(d);let z,E,x,S,k,O,G,H,U,B,A,F;if(M>=w&&M>=L?(x=l,O=h,U=g,F=m,l>=0?(z=c,E=d,S=u,k=f,G=_,H=p,B=b,A=T):(z=d,E=c,S=f,k=u,G=p,H=_,B=T,A=b)):w>=L?(x=c,O=u,U=_,F=b,c>=0?(z=d,E=l,S=f,k=h,G=p,H=g,B=T,A=m):(z=l,E=d,S=h,k=f,G=g,H=p,B=m,A=T)):(x=d,O=f,U=p,F=T,d>=0?(z=l,E=c,S=h,k=u,G=g,H=_,B=m,A=b):(z=c,E=l,S=u,k=h,G=_,H=g,B=b,A=m)),x===0)return null;const y=z/x,D=E/x,P=1/x,Y=S-y*O,et=k-D*O,rt=G-y*U,St=H-D*U,Pt=B-y*F,W=A-D*F,J=Pt*St-W*rt,Lt=Y*W-et*Pt,qt=rt*et-St*Y;if(s){if(J<0||Lt<0||qt<0)return null}else if((J<0||Lt<0||qt<0)&&(J>0||Lt>0||qt>0))return null;const ut=J+Lt+qt;if(ut===0)return null;const jt=P*(J*O+Lt*U+qt*F);return(ut>0?jt<0:jt>0)?null:this.at(jt/ut,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ci extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Dh=new Qe,Bs=new Rl,va=new ao,Ih=new q,_a=new q,xa=new q,ya=new q,mc=new q,Ma=new q,Nh=new q,ba=new q;class ae extends un{constructor(t=new an,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ma.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(mc.fromBufferAttribute(h,t),r?Ma.addScaledVector(mc,d):Ma.addScaledVector(mc.sub(e),d))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(o),Bs.copy(t.ray).recast(t.near),!(va.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(va,Ih)===null||Bs.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Dh.copy(o).invert(),Bs.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=T;M<w;M+=3){const L=a.getX(M),z=a.getX(M+1),E=a.getX(M+2);s=wa(this,m,t,i,c,d,h,L,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=wa(this,r,t,i,c,d,h,b,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=T;M<w;M+=3){const L=M,z=M+1,E=M+2;s=wa(this,m,t,i,c,d,h,L,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=p,T=p+1,M=p+2;s=wa(this,r,t,i,c,d,h,b,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function fv(n,t,e,i,s,o,r,a){let l;if(t.side===Jn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===to,a),l===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:n}}function wa(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,_a),n.getVertexPosition(l,xa),n.getVertexPosition(c,ya);const d=fv(n,t,e,i,_a,xa,ya,Nh);if(d){const h=new q;xi.getBarycoord(Nh,_a,xa,ya,h),s&&(d.uv=xi.getInterpolatedAttribute(s,a,l,c,h,new ie)),o&&(d.uv1=xi.getInterpolatedAttribute(o,a,l,c,h,new ie)),r&&(d.normal=xi.getInterpolatedAttribute(r,a,l,c,h,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new q,materialIndex:0};xi.getNormal(_a,xa,ya,u.normal),d.face=u,d.barycoord=h}return d}class pv extends Ln{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Rn,d=Rn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zs=new ao,mv=new ie(.5,.5),Sa=new q;class Uu{constructor(t=new Cs,e=new Cs,i=new Cs,s=new Cs,o=new Cs,r=new Cs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],d=o[4],h=o[5],u=o[6],f=o[7],g=o[8],_=o[9],p=o[10],m=o[11],b=o[12],T=o[13],M=o[14],w=o[15];if(s[0].setComponents(c-r,f-d,m-g,w-b).normalize(),s[1].setComponents(c+r,f+d,m+g,w+b).normalize(),s[2].setComponents(c+a,f+h,m+_,w+T).normalize(),s[3].setComponents(c-a,f-h,m-_,w-T).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,w-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-M).normalize(),e===Yi)s[5].setComponents(c+l,f+u,m+p,w+M).normalize();else if(e===Hr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);const e=mv.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class i0 extends Ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new q,vl=new q,Uh=new Qe,dr=new Rl,Ea=new ao,gc=new q,Oh=new q;class gv extends un{constructor(t=new an,e=new i0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)gl.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=gl.distanceTo(vl);t.setAttribute("lineDistance",new Ue(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=o,t.ray.intersectsSphere(Ea)===!1)return;Uh.copy(s).invert(),dr.copy(t.ray).applyMatrix4(Uh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=d.getX(_),b=d.getX(_+1),T=Ta(this,t,dr,l,m,b,_);T&&e.push(T)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(f),m=Ta(this,t,dr,l,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=Ta(this,t,dr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Ta(this,t,dr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ta(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(gl.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,o),e.distanceSqToSegment(gl,vl,gc,Oh)>i)return;gc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:Oh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Fh=new q,kh=new q;class vv extends gv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Fh.fromBufferAttribute(e,s),kh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fh.distanceTo(kh);t.setAttribute("lineDistance",new Ue(i,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s0 extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bh=new Qe,Gd=new Rl,Aa=new ao,Ca=new q;class _v extends un{constructor(t=new an,e=new s0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=o,t.ray.intersectsSphere(Aa)===!1)return;Bh.copy(s).invert(),Gd.copy(t.ray).applyMatrix4(Bh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const p=c.getX(g);Ca.fromBufferAttribute(h,p),zh(Ca,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,_=f;g<_;g++)Ca.fromBufferAttribute(h,g),zh(Ca,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function zh(n,t,e,i,s,o,r){const a=Gd.distanceSqToPoint(n);if(a<e){const l=new q;Gd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class o0 extends Ln{constructor(t=[],e=eo,i,s,o,r,a,l,c,d){super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qi extends Ln{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $r extends Ln{constructor(t,e,i=Ji,s,o,r,a=Rn,l=Rn,c,d=_s,h=1){if(d!==_s&&d!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Iu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class xv extends $r{constructor(t,e=Ji,i=eo,s,o,r=Rn,a=Rn,l,c=_s){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,o,r,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class r0 extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qn extends an{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(h,2));function g(_,p,m,b,T,M,w,L,z,E,x){const S=M/z,k=w/E,O=M/2,G=w/2,H=L/2,U=z+1,B=E+1;let A=0,F=0;const y=new q;for(let D=0;D<B;D++){const P=D*k-G;for(let Y=0;Y<U;Y++){const et=Y*S-O;y[_]=et*b,y[p]=P*T,y[m]=H,c.push(y.x,y.y,y.z),y[_]=0,y[p]=0,y[m]=L>0?1:-1,d.push(y.x,y.y,y.z),h.push(Y/z),h.push(1-D/E),A+=1}}for(let D=0;D<E;D++)for(let P=0;P<z;P++){const Y=u+P+U*D,et=u+P+U*(D+1),rt=u+(P+1)+U*(D+1),St=u+(P+1)+U*D;l.push(Y,et,St),l.push(et,rt,St),F+=6}a.addGroup(f,F,x),f+=F,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ou extends an{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],d=e/2,h=Math.PI/2*t,u=e,f=2*h+u,g=i*2+o,_=s+1,p=new q,m=new q;for(let b=0;b<=g;b++){let T=0,M=0,w=0,L=0;if(b<=i){const x=b/i,S=x*Math.PI/2;M=-d-t*Math.cos(S),w=t*Math.sin(S),L=-t*Math.cos(S),T=x*h}else if(b<=i+o){const x=(b-i)/o;M=-d+x*e,w=t,L=0,T=h+x*u}else{const x=(b-i-o)/i,S=x*Math.PI/2;M=d+t*Math.sin(S),w=t*Math.cos(S),L=t*Math.sin(S),T=h+u+x*h}const z=Math.max(0,Math.min(1,T/f));let E=0;b===0?E=.5/s:b===g&&(E=-.5/s);for(let x=0;x<=s;x++){const S=x/s,k=S*Math.PI*2,O=Math.sin(k),G=Math.cos(k);m.x=-w*G,m.y=M,m.z=w*O,a.push(m.x,m.y,m.z),p.set(-w*G,L,w*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+E,z)}if(b>0){const x=(b-1)*_;for(let S=0;S<s;S++){const k=x+S,O=x+S+1,G=b*_+S,H=b*_+S+1;r.push(k,O,G),r.push(O,H,G)}}}this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ll extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new q,d=new ie;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class An extends an{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const _=[],p=i/2;let m=0;b(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function b(){const M=new q,w=new q;let L=0;const z=(e-t)/i;for(let E=0;E<=o;E++){const x=[],S=E/o,k=S*(e-t)+t;for(let O=0;O<=s;O++){const G=O/s,H=G*l+a,U=Math.sin(H),B=Math.cos(H);w.x=k*U,w.y=-S*i+p,w.z=k*B,h.push(w.x,w.y,w.z),M.set(U,z,B).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-S),x.push(g++)}_.push(x)}for(let E=0;E<s;E++)for(let x=0;x<o;x++){const S=_[x][E],k=_[x+1][E],O=_[x+1][E+1],G=_[x][E+1];(t>0||x!==0)&&(d.push(S,k,G),L+=3),(e>0||x!==o-1)&&(d.push(k,O,G),L+=3)}c.addGroup(m,L,0),m+=L}function T(M){const w=g,L=new ie,z=new q;let E=0;const x=M===!0?t:e,S=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),g++;const k=g;for(let O=0;O<=s;O++){const H=O/s*l+a,U=Math.cos(H),B=Math.sin(H);z.x=x*B,z.y=p*S,z.z=x*U,h.push(z.x,z.y,z.z),u.push(0,S,0),L.x=U*.5+.5,L.y=B*.5*S+.5,f.push(L.x,L.y),g++}for(let O=0;O<s;O++){const G=w+O,H=k+O;M===!0?d.push(H,H+1,G):d.push(H+1,H,G),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pl extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),d(),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(o.slice(),3)),this.setAttribute("uv",new Ue(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const T=new q,M=new q,w=new q;for(let L=0;L<e.length;L+=3)f(e[L+0],T),f(e[L+1],M),f(e[L+2],w),l(T,M,w,b)}function l(b,T,M,w){const L=w+1,z=[];for(let E=0;E<=L;E++){z[E]=[];const x=b.clone().lerp(M,E/L),S=T.clone().lerp(M,E/L),k=L-E;for(let O=0;O<=k;O++)O===0&&E===L?z[E][O]=x:z[E][O]=x.clone().lerp(S,O/k)}for(let E=0;E<L;E++)for(let x=0;x<2*(L-E)-1;x++){const S=Math.floor(x/2);x%2===0?(u(z[E][S+1]),u(z[E+1][S]),u(z[E][S])):(u(z[E][S+1]),u(z[E+1][S+1]),u(z[E+1][S]))}}function c(b){const T=new q;for(let M=0;M<o.length;M+=3)T.x=o[M+0],T.y=o[M+1],T.z=o[M+2],T.normalize().multiplyScalar(b),o[M+0]=T.x,o[M+1]=T.y,o[M+2]=T.z}function d(){const b=new q;for(let T=0;T<o.length;T+=3){b.x=o[T+0],b.y=o[T+1],b.z=o[T+2];const M=p(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;r.push(M,1-w)}g(),h()}function h(){for(let b=0;b<r.length;b+=6){const T=r[b+0],M=r[b+2],w=r[b+4],L=Math.max(T,M,w),z=Math.min(T,M,w);L>.9&&z<.1&&(T<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,T){const M=b*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){const b=new q,T=new q,M=new q,w=new q,L=new ie,z=new ie,E=new ie;for(let x=0,S=0;x<o.length;x+=9,S+=6){b.set(o[x+0],o[x+1],o[x+2]),T.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),L.set(r[S+0],r[S+1]),z.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),w.copy(b).add(T).add(M).divideScalar(3);const k=p(w);_(L,S+0,b,k),_(z,S+2,T,k),_(E,S+4,M,k)}}function _(b,T,M,w){w<0&&b.x===1&&(r[T]=b.x-1),M.x===0&&M.z===0&&(r[T]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.vertices,t.indices,t.radius,t.detail)}}class Fu extends Pl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fu(t.radius,t.detail)}}class ku extends Pl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ku(t.radius,t.detail)}}class Di extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<d;m++){const b=m*u-r;for(let T=0;T<c;T++){const M=T*h-o;g.push(M,-b,0),_.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const T=b+c*m,M=b+c*(m+1),w=b+1+c*(m+1),L=b+1+c*m;f.push(T,M,L),f.push(M,w,L)}this.setIndex(f),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bu extends an{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let h=t;const u=(e-t)/s,f=new q,g=new ie;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=o+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const b=m+p,T=b,M=b+i+1,w=b+i+2,L=b+1;a.push(T,M,L),a.push(M,w,L)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wi extends an{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new q,u=new q,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const b=[],T=m/i,M=r+T*a,w=t*Math.cos(M),L=Math.sqrt(t*t-w*w);let z=0;m===0&&r===0?z=.5/e:m===i&&l===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){const x=E/e,S=s+x*o;h.x=-L*Math.cos(S),h.y=w,h.z=L*Math.sin(S),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(x+z,1-T),b.push(c++)}d.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){const T=d[m][b+1],M=d[m][b],w=d[m+1][b],L=d[m+1][b+1];(m!==0||r>0)&&f.push(T,M,L),(m!==i-1||l<Math.PI)&&f.push(M,w,L)}this.setIndex(f),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ti extends an{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new q,f=new q,g=new q;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let m=0;m<=s;m++){const b=m/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,b,M),l.push(b,T,M)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class yv extends an{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new q,o=new q;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const h=l[c],u=h.start,f=h.count;for(let g=u,_=u+f;g<_;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),b=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,b),Hh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,h),Hh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Ue(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Hh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Yo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Gh(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function $n(n){const t={};for(let e=0;e<n.length;e++){const i=Yo(n[e]);for(const s in i)t[s]=i[s]}return t}function Gh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function a0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const io={clone:Yo,merge:$n};var bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yo(t.uniforms),this.uniformsGroups=Mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new we().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class l0 extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yi extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sv extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ev extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Vh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Vh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Tv{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Av=new Tv;class zu{constructor(t){this.manager=t!==void 0?t:Av,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ao=new WeakMap;class Cv extends zu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=vc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=Ao.get(r);h===void 0&&(h=[],Ao.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=Gr("img");function l(){d(),e&&e(this);const h=Ao.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Ao.delete(this),o.manager.itemEnd(t)}function c(h){d(),s&&s(h),vc.remove(`image:${t}`);const u=Ao.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}Ao.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Rv extends zu{constructor(t){super(t)}load(t,e,i,s){const o=new Ln,r=new Cv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Dl extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Lv extends Dl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const _c=new Qe,$h=new q,Wh=new q;class Hu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uu,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ra=new q,La=new Zo,Bi=new q;let c0=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,La,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,La,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ra,La,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,La,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ts=new q,Xh=new ie,qh=new ie;class Zn extends c0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Xh,qh),e.subVectors(qh,Xh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pv extends Hu{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Xo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class d0 extends Dl{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Pv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Dv extends Hu{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Il extends Dl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Nl extends c0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Iv extends Hu{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Iv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Nv extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Co=-90,Ro=1;class Uv extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(Co,Ro,t,e);s.layers=this.layers,this.add(s);const o=new Zn(Co,Ro,t,e);o.layers=this.layers,this.add(o);const r=new Zn(Co,Ro,t,e);r.layers=this.layers,this.add(r);const a=new Zn(Co,Ro,t,e);a.layers=this.layers,this.add(a);const l=new Zn(Co,Ro,t,e);l.layers=this.layers,this.add(l);const c=new Zn(Co,Ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ov extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Fv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=kv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function kv(){this._document.hidden===!1&&this.reset()}class Vd extends e0{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Kh=new Qe;class Bv{constructor(t,e,i=0,s=1/0){this.ray=new Rl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,i=[]){return $d(t,this,i,e),i.sort(Zh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)$d(t[s],this,i,e);return i.sort(Zh),i}}function Zh(n,t){return n.distance-t.distance}function $d(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)$d(o[r],t,e,!0)}}class u0{static{u0.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const jh=new q,Pa=new q,Lo=new q,Po=new q,xc=new q,zv=new q,Hv=new q;class Gv{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){jh.subVectors(t,this.start),Pa.subVectors(this.end,this.start);const i=Pa.dot(Pa);if(i===0)return 0;let o=Pa.dot(jh)/i;return e&&(o=Re(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=zv,i=Hv){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,c=this.end,d=t.end;Lo.subVectors(c,a),Po.subVectors(d,l),xc.subVectors(a,l);const h=Lo.dot(Lo),u=Po.dot(Po),f=Po.dot(xc);if(h<=s&&u<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/u,r=Re(r,0,1);else{const g=Lo.dot(xc);if(u<=s)r=0,o=Re(-g/h,0,1);else{const _=Lo.dot(Po),p=h*u-_*_;p!==0?o=Re((_*f-g*u)/p,0,1):o=0,r=(_*o+f)/u,r<0?(r=0,o=Re(-g/h,0,1)):r>1&&(r=1,o=Re((_-g)/h,0,1))}}return e.copy(a).addScaledVector(Lo,o),i.copy(l).addScaledVector(Po,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Jh(n,t,e,i){const s=Vv(i);switch(e){case Xp:return n*t;case Yp:return n*t/s.components*s.byteLength;case Au:return n*t/s.components*s.byteLength;case no:return n*t*2/s.components*s.byteLength;case Cu:return n*t*2/s.components*s.byteLength;case qp:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case Ru:return n*t*4/s.components*s.byteLength;case Qa:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hd:case pd:return Math.max(n,16)*Math.max(t,8)/4;case ud:case fd:return Math.max(n,8)*Math.max(t,8)/2;case md:case gd:case _d:case xd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vd:case dl:case yd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Md:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ed:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Td:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ud:case Od:case Fd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kd:case Bd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ul:case zd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vv(n){switch(n){case li:case Gp:return{byteLength:1,components:1};case Br:case Vp:case Hn:return{byteLength:2,components:1};case Eu:case Tu:return{byteLength:2,components:4};case Ji:case Su:case qi:return{byteLength:4,components:1};case $p:case Wp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vu}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function h0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function $v(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,m1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",b1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`uniform sampler2D dfgLUT;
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
}`,$1=`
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,_x=`#define TOON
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
}`,xx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:qv,alphamap_pars_fragment:Yv,alphatest_fragment:Kv,alphatest_pars_fragment:Zv,aomap_fragment:jv,aomap_pars_fragment:Jv,batching_pars_vertex:Qv,batching_vertex:t1,begin_vertex:e1,beginnormal_vertex:n1,bsdfs:i1,iridescence_fragment:s1,bumpmap_pars_fragment:o1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:a1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:c1,color_fragment:d1,color_pars_fragment:u1,color_pars_vertex:h1,color_vertex:f1,common:p1,cube_uv_reflection_fragment:m1,defaultnormal_vertex:g1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:x1,emissivemap_pars_fragment:y1,colorspace_fragment:M1,colorspace_pars_fragment:b1,envmap_fragment:w1,envmap_common_pars_fragment:S1,envmap_pars_fragment:E1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:F1,envmap_vertex:A1,fog_vertex:C1,fog_pars_vertex:R1,fog_fragment:L1,fog_pars_fragment:P1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:I1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:U1,lights_pars_begin:O1,lights_toon_fragment:k1,lights_toon_pars_fragment:B1,lights_phong_fragment:z1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:$1,lights_fragment_maps:W1,lights_fragment_end:X1,lightprobes_pars_fragment:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:j1,map_fragment:J1,map_pars_fragment:Q1,map_particle_fragment:t_,map_particle_pars_fragment:e_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:o_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:d_,normal_pars_fragment:u_,normal_pars_vertex:h_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:__,opaque_fragment:x_,packing:y_,premultiplied_alpha_fragment:M_,project_vertex:b_,dithering_fragment:w_,dithering_pars_fragment:S_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:C_,shadowmap_vertex:R_,shadowmask_pars_fragment:L_,skinbase_vertex:P_,skinning_pars_vertex:D_,skinning_vertex:I_,skinnormal_vertex:N_,specularmap_fragment:U_,specularmap_pars_fragment:O_,tonemapping_fragment:F_,tonemapping_pars_fragment:k_,transmission_fragment:B_,transmission_pars_fragment:z_,uv_pars_fragment:H_,uv_pars_vertex:G_,uv_vertex:V_,worldpos_vertex:$_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:K_,cube_frag:Z_,depth_vert:j_,depth_frag:J_,distance_vert:Q_,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:ox,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:dx,meshnormal_vert:ux,meshnormal_frag:hx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:_x,points_vert:xx,points_frag:yx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:wx,sprite_frag:Sx},Wt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},jn={basic:{uniforms:$n([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:$n([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:$n([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:$n([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:$n([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:$n([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:$n([Wt.points,Wt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:$n([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:$n([Wt.common,Wt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:$n([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:$n([Wt.sprite,Wt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:$n([Wt.common,Wt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:$n([Wt.lights,Wt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};jn.physical={uniforms:$n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const Da={r:0,b:0,g:0},Ex=new Qe,f0=new we;f0.set(-1,0,0,0,1,0,0,0,1);function Tx(n,t,e,i,s,o){const r=new Yt(0);let a=s===!0?0:1,l,c,d=null,h=0,u=null;function f(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){const M=b.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(b){let T=!1;const M=f(b);M===null?p(r,a):M&&M.isColor&&(p(M,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,T){const M=f(T);M&&(M.isCubeTexture||M.mapping===Cl)?(c===void 0&&(c=new ae(new qn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Yo(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(f0),c.material.toneMapped=Oe.getTransfer(M.colorSpace)!==Ke,(d!==M||h!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ae(new Di(2,2),new vn({name:"BackgroundMaterial",uniforms:Yo(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:to,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(M.colorSpace)!==Ke,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,T){b.getRGB(Da,a0(n)),e.buffers.color.setClear(Da.r,Da.g,Da.b,T,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,T=1){r.set(b),a=T,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:g,addToRenderList:_,dispose:m}}function Ax(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(k,O,G,H,U){let B=!1;const A=h(k,H,G,O);o!==A&&(o=A,c(o.object)),B=f(k,H,G,U),B&&g(k,H,G,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(k,O,G,H),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function h(k,O,G,H){const U=H.wireframe===!0;let B=i[O.id];B===void 0&&(B={},i[O.id]=B);const A=k.isInstancedMesh===!0?k.id:0;let F=B[A];F===void 0&&(F={},B[A]=F);let y=F[G.id];y===void 0&&(y={},F[G.id]=y);let D=y[U];return D===void 0&&(D=u(l()),y[U]=D),D}function u(k){const O=[],G=[],H=[];for(let U=0;U<e;U++)O[U]=0,G[U]=0,H[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,O,G,H){const U=o.attributes,B=O.attributes;let A=0;const F=G.getAttributes();for(const y in F)if(F[y].location>=0){const P=U[y];let Y=B[y];if(Y===void 0&&(y==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),y==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),P===void 0||P.attribute!==Y||Y&&P.data!==Y.data)return!0;A++}return o.attributesNum!==A||o.index!==H}function g(k,O,G,H){const U={},B=O.attributes;let A=0;const F=G.getAttributes();for(const y in F)if(F[y].location>=0){let P=B[y];P===void 0&&(y==="instanceMatrix"&&k.instanceMatrix&&(P=k.instanceMatrix),y==="instanceColor"&&k.instanceColor&&(P=k.instanceColor));const Y={};Y.attribute=P,P&&P.data&&(Y.data=P.data),U[y]=Y,A++}o.attributes=U,o.attributesNum=A,o.index=H}function _(){const k=o.newAttributes;for(let O=0,G=k.length;O<G;O++)k[O]=0}function p(k){m(k,0)}function m(k,O){const G=o.newAttributes,H=o.enabledAttributes,U=o.attributeDivisors;G[k]=1,H[k]===0&&(n.enableVertexAttribArray(k),H[k]=1),U[k]!==O&&(n.vertexAttribDivisor(k,O),U[k]=O)}function b(){const k=o.newAttributes,O=o.enabledAttributes;for(let G=0,H=O.length;G<H;G++)O[G]!==k[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function T(k,O,G,H,U,B,A){A===!0?n.vertexAttribIPointer(k,O,G,U,B):n.vertexAttribPointer(k,O,G,H,U,B)}function M(k,O,G,H){_();const U=H.attributes,B=G.getAttributes(),A=O.defaultAttributeValues;for(const F in B){const y=B[F];if(y.location>=0){let D=U[F];if(D===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(D=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(D=k.instanceColor)),D!==void 0){const P=D.normalized,Y=D.itemSize,et=t.get(D);if(et===void 0)continue;const rt=et.buffer,St=et.type,Pt=et.bytesPerElement,W=St===n.INT||St===n.UNSIGNED_INT||D.gpuType===Su;if(D.isInterleavedBufferAttribute){const J=D.data,Lt=J.stride,qt=D.offset;if(J.isInstancedInterleavedBuffer){for(let ut=0;ut<y.locationSize;ut++)m(y.location+ut,J.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ut=0;ut<y.locationSize;ut++)p(y.location+ut);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ut=0;ut<y.locationSize;ut++)T(y.location+ut,Y/y.locationSize,St,P,Lt*Pt,(qt+Y/y.locationSize*ut)*Pt,W)}else{if(D.isInstancedBufferAttribute){for(let J=0;J<y.locationSize;J++)m(y.location+J,D.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let J=0;J<y.locationSize;J++)p(y.location+J);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let J=0;J<y.locationSize;J++)T(y.location+J,Y/y.locationSize,St,P,Y*Pt,Y/y.locationSize*J*Pt,W)}}else if(A!==void 0){const P=A[F];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(y.location,P);break;case 3:n.vertexAttrib3fv(y.location,P);break;case 4:n.vertexAttrib4fv(y.location,P);break;default:n.vertexAttrib1fv(y.location,P)}}}}b()}function w(){x();for(const k in i){const O=i[k];for(const G in O){const H=O[G];for(const U in H){const B=H[U];for(const A in B)d(B[A].object),delete B[A];delete H[U]}}delete i[k]}}function L(k){if(i[k.id]===void 0)return;const O=i[k.id];for(const G in O){const H=O[G];for(const U in H){const B=H[U];for(const A in B)d(B[A].object),delete B[A];delete H[U]}}delete i[k.id]}function z(k){for(const O in i){const G=i[O];for(const H in G){const U=G[H];if(U[k.id]===void 0)continue;const B=U[k.id];for(const A in B)d(B[A].object),delete B[A];delete U[k.id]}}}function E(k){for(const O in i){const G=i[O],H=k.isInstancedMesh===!0?k.id:0,U=G[H];if(U!==void 0){for(const B in U){const A=U[B];for(const F in A)d(A[F].object),delete A[F];delete U[B]}delete G[H],Object.keys(G).length===0&&delete i[O]}}}function x(){S(),r=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Cx(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Rx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==Ri&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const E=z===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==li&&z!==qi&&!E&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(ge("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:L}}function Lx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Cs,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||o&&!p)o?d(null):c();else{const b=o?0:i,T=b*4;let M=m.clippingState||null;l.value=M,M=d(g,u,T,f);for(let w=0;w!==T;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=f;T!==_;++T,M+=4)r.copy(h[T]).applyMatrix4(b,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Bo=4,Px=6,Dx=20,Ix=256,ur=new Nl,Qh=new Yt;let yc=null,Mc=0,bc=0,wc=!1;const Nx=new q,Hs=new q;class tf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Nx}=o;yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,Mc,bc),this._renderer.xr.enabled=wc,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===eo||t.mapping===Wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Hn,format:Ri,colorSpace:hl,depthBuffer:!1},s=ef(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ux(o)),this._blurMaterial=Fx(o,t,e),this._ggxMaterial=Ox(o,t,e)}return s}_compileMaterial(t){const e=new ae(new an,t);this._renderer.compile(e,ur)}_sceneToCubeUV(t,e,i,s,o){const l=new Zn(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qh),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ae(new qn,new ci({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,m=!0):(p.color.copy(Qh),m=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[T],o.y,o.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[T]));const w=this._cubeSize;Do(s,M*w,T>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===eo||t.mapping===Wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Do(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ur)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-Bo?i-g+Bo:0),m=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Do(o,p,m,3*_,2*_),s.setRenderTarget(o),s.render(a,ur),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,Do(t,p,m,3*_,2*_),s.setRenderTarget(t),s.render(a,ur)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=o,c.mipInt.value=this._lodMax-i;const d=this._sizeLods[s],h=3*d*(s>this._lodMax-Bo?s-this._lodMax+Bo:0),u=4*(this._cubeSize-d);Do(e,h,u,3*d,2*d),r.setRenderTarget(e),r.render(l,ur)}}function Ux(n){const t=[],e=[];let i=n;const s=n-Bo+1+Px;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,g=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let m=0;m<h;m++){const b=m%3*2/3-1,T=m>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];g.set(M,f*u*m);for(let w=0;w<u;w++){const L=d[w*2]*2-1,z=d[w*2+1]*2-1;m===0?Hs.set(1,z,L):m===1?Hs.set(-L,1,-z):m===2?Hs.set(-L,z,1):m===3?Hs.set(-1,z,-L):m===4?Hs.set(-L,-1,z):Hs.set(L,z,-1),Hs.toArray(_,(m*u+w)*f)}}const p=new an;p.setAttribute("position",new zn(g,f)),p.setAttribute("outputDirection",new zn(_,f)),e.push(new ae(p,null)),i>Bo&&i--}return{lodMeshes:e,sizeLods:t}}function ef(n,t,e){const i=new Pn(n,t,e);return i.texture.mapping=Cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Do(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ox(n,t,e){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ix,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Fx(n,t,e){return new vn({name:"SphericalGaussianBlur",defines:{SAMPLES:Dx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function nf(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function sf(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ul(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class p0 extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new o0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),o=new vn({name:"CubemapFromEquirect",uniforms:Yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Zi});o.uniforms.tEquirect.value=e;const r=new ae(s,o),a=e.minFilter;return e.minFilter===Zs&&(e.minFilter=bn),new Uv(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function kx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):o(u)}function o(u){if(u&&u.isTexture){const f=u.mapping;if(f===Wl||f===Xl)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new p0(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const f=u.mapping,g=f===Wl||f===Xl,_=f===eo||f===Wo;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new tf(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new tf(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function a(u,f){return f===Wl?u.mapping=eo:f===Xl&&(u.mapping=Wo),u}function l(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Bx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ho("WebGLRenderer: "+i+" extension not supported."),s}}}function zx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let T=0,M=b.length;T<M;T+=3){const w=b[T+0],L=b[T+1],z=b[T+2];u.push(w,L,L,z,z,w)}}else{const b=g.array;_=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){const w=T+0,L=T+1,z=T+2;u.push(w,L,L,z,z,w)}}const p=new(g.count>=65535?t0:Qp)(u,1);p.version=_;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Hx(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,h*r,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Gx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:ze("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Vx(n,t,e){const i=new WeakMap,s=new en;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let x=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const L=new Float32Array(M*w*4*h),z=new jp(L,M,w,h);z.type=qi,z.needsUpdate=!0;const E=T*4;for(let S=0;S<h;S++){const k=p[S],O=m[S],G=b[S],H=M*w*4*S;for(let U=0;U<k.count;U++){const B=U*E;f===!0&&(s.fromBufferAttribute(k,U),L[H+B+0]=s.x,L[H+B+1]=s.y,L[H+B+2]=s.z,L[H+B+3]=0),g===!0&&(s.fromBufferAttribute(O,U),L[H+B+4]=s.x,L[H+B+5]=s.y,L[H+B+6]=s.z,L[H+B+7]=0),_===!0&&(s.fromBufferAttribute(G,U),L[H+B+8]=s.x,L[H+B+9]=s.y,L[H+B+10]=s.z,L[H+B+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:z,size:new ie(M,w)},i.set(a,u),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function $x(n,t,e,i,s){let o=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==d&&(f.update(),o.set(f,d))}return u}function a(){o=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:a}}const Wx={[_u]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Xx(n,t,e,i,s,o){const r=new Pn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new an;c.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ue([0,2,0,0,2,0],2));const d=new l0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ae(c,d),u=new Nl(-1,1,1,-1,0,1);let f=null,g=null,_=!1,p,m=null,b=[],T=!1;this.setSize=function(M,w){r.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let L=0;L<b.length;L++){const z=b[L];z.setSize&&z.setSize(M,w)}},this.setEffects=function(M){b=M,T=b.length>0&&b[0].isRenderPass===!0;const w=r.width,L=r.height;b.length>0&&a===null&&(a=new Pn(w,L,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(w,L,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<b.length;z++){const E=b[z];E.setSize&&E.setSize(w,L)}},this.begin=function(M,w){if(_||M.toneMapping===ji&&b.length===0)return!1;if(m=w,w!==null){const L=w.width,z=w.height;(r.width!==L||r.height!==z)&&this.setSize(L,z)}return T===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ji,!0},this.hasRenderPass=function(){return T},this.end=function(M,w){M.toneMapping=p,_=!0;let L=r,z=a;for(let E=0;E<b.length;E++){const x=b[E];x.enabled!==!1&&(x.render(M,z,L,w),x.needsSwap!==!1&&(L=z,z=z===a?l:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,d.defines={},Oe.getTransfer(f)===Ke&&(d.defines.SRGB_TRANSFER="");const E=Wx[g];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(m),M.render(h,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const m0=new Ln,Wd=new $r(1,1),g0=new jp,v0=new Jg,_0=new o0,of=[],rf=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function jo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=of[s];if(o===void 0&&(o=new Float32Array(s),of[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function yn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ol(n,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),yn(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),yn(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),yn(e,t)}}function jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),yn(e,i)}}function Jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),yn(e,i)}}function Qx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,i))return;af.set(i),n.uniformMatrix4fv(this.addr,!1,af),yn(e,i)}}function ty(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ey(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),yn(e,t)}}function ny(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),yn(e,t)}}function iy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),yn(e,t)}}function sy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function oy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),yn(e,t)}}function ry(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),yn(e,t)}}function ay(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),yn(e,t)}}function ly(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Wd.compareFunction=e.isReversedDepthBuffer()?Pu:Lu,o=Wd):o=m0,e.setTexture2D(t||o,s)}function cy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function dy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_0,s)}function uy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||g0,s)}function hy(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Kx;case 35666:return Zx;case 35674:return jx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return oy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(n,t){n.uniform1fv(this.addr,t)}function py(n,t){const e=jo(t,this.size,2);n.uniform2fv(this.addr,e)}function my(n,t){const e=jo(t,this.size,3);n.uniform3fv(this.addr,e)}function gy(n,t){const e=jo(t,this.size,4);n.uniform4fv(this.addr,e)}function vy(n,t){const e=jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _y(n,t){const e=jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xy(n,t){const e=jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yy(n,t){n.uniform1iv(this.addr,t)}function My(n,t){n.uniform2iv(this.addr,t)}function by(n,t){n.uniform3iv(this.addr,t)}function wy(n,t){n.uniform4iv(this.addr,t)}function Sy(n,t){n.uniform1uiv(this.addr,t)}function Ey(n,t){n.uniform2uiv(this.addr,t)}function Ty(n,t){n.uniform3uiv(this.addr,t)}function Ay(n,t){n.uniform4uiv(this.addr,t)}function Cy(n,t,e){const i=this.cache,s=t.length,o=Ol(e,s);xn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Wd:r=m0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Ry(n,t,e){const i=this.cache,s=t.length,o=Ol(e,s);xn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||v0,o[r])}function Ly(n,t,e){const i=this.cache,s=t.length,o=Ol(e,s);xn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||_0,o[r])}function Py(n,t,e){const i=this.cache,s=t.length,o=Ol(e,s);xn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||g0,o[r])}function Dy(n){switch(n){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return _y;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return wy;case 5125:return Sy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Py}}class Iy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hy(e.type)}}class Ny{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}}class Uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Sc=/(\w+)(\])?(\[|\.)?/g;function df(n,t){n.seq.push(t),n.map[t.id]=t}function Oy(n,t,e){const i=n.name,s=i.length;for(Sc.lastIndex=0;;){const o=Sc.exec(i),r=Sc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){df(e,c===void 0?new Iy(a,n,t):new Ny(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Uy(a),df(e,h)),e=h}}}class il{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Oy(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function uf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Fy=37297;let ky=0;function By(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const hf=new we;function zy(n){Oe._getMatrix(hf,Oe.workingColorSpace,n);const t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case fl:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ff(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+By(n.getShaderSource(t),a)}else return o}function Hy(n,t){const e=zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Gy={[_u]:"Linear",[xu]:"Reinhard",[yu]:"Cineon",[Al]:"ACESFilmic",[bu]:"AgX",[wu]:"Neutral",[Mu]:"Custom"};function Vy(n,t){const e=Gy[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ia=new q;function $y(){Oe.getLuminanceCoefficients(Ia);const n=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Xy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Sr(n){return n!==""}function pf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(Yy,Zy)}const Ky=new Map;function Zy(n,t){let e=Le[t];if(e===void 0){const i=Ky.get(t);if(i!==void 0)e=Le[i],ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Xd(e)}const jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(n){return n.replace(jy,Jy)}function Jy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function vf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Qy={[Ar]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function tM(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eM={[eo]:"ENVMAP_TYPE_CUBE",[Wo]:"ENVMAP_TYPE_CUBE",[Cl]:"ENVMAP_TYPE_CUBE_UV"};function nM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":eM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const iM={[Wo]:"ENVMAP_MODE_REFRACTION"};function sM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const oM={[zp]:"ENVMAP_BLENDING_MULTIPLY",[mg]:"ENVMAP_BLENDING_MIX",[gg]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=tM(e),c=nM(e),d=sM(e),h=rM(e),u=aM(e),f=Wy(e),g=Xy(o),_=s.createProgram();let p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?Le.tonemapping_pars_fragment:"",e.toneMapping!==ji?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),r=Xd(r),r=pf(r,e),r=mf(r,e),a=Xd(a),a=pf(a,e),a=mf(a,e),r=gf(r),a=gf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=b+p+r,M=b+m+a,w=uf(s,s.VERTEX_SHADER,T),L=uf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(k){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(L)||"",U=O.trim(),B=G.trim(),A=H.trim();let F=!0,y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,L);else{const D=ff(s,w,"vertex"),P=ff(s,L,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+U+`
`+D+`
`+P)}else U!==""?ge("WebGLProgram: Program Info Log:",U):(B===""||A==="")&&(y=!1);y&&(k.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:A,prefix:m}})}s.deleteShader(w),s.deleteShader(L),E=new il(s,_),x=qy(s,_)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let x;this.getAttributes=function(){return x===void 0&&z(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Fy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=L,this}let cM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new uM(t),e.set(t,i)),i}}class uM{constructor(t){this.id=cM++,this.code=t,this.usedTimes=0}}function hM(n){return n===no||n===dl||n===ul}function fM(n,t,e,i,s,o){const r=new Nu,a=new dM,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,x,S,k,O,G){const H=k.fog,U=O.geometry,B=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,A=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,F=t.get(E.envMap||B,A),y=F&&F.mapping===Cl?F.image.height:null,D=f[E.type];E.precision!==null&&(u=i.getMaxPrecision(E.precision),u!==E.precision&&ge("WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=P!==void 0?P.length:0;let et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let rt,St,Pt,W;if(D){const We=jn[D];rt=We.vertexShader,St=We.fragmentShader}else{rt=E.vertexShader,St=E.fragmentShader;const We=a.getVertexShaderStage(E),Fe=a.getFragmentShaderStage(E);a.update(E,We,Fe),Pt=We.id,W=Fe.id}const J=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),qt=O.isInstancedMesh===!0,ut=O.isBatchedMesh===!0,jt=!!E.map,he=!!E.matcap,de=!!F,ve=!!E.aoMap,Pe=!!E.lightMap,Se=!!E.bumpMap&&E.wireframe===!1,He=!!E.normalMap,on=!!E.displacementMap,sn=!!E.emissiveMap,_e=!!E.metalnessMap,$e=!!E.roughnessMap,Q=E.anisotropy>0,nn=E.clearcoat>0,Ee=E.dispersion>0,$=E.retroreflectivity>0,C=E.iridescence>0,at=E.sheen>0,ht=E.transmission>0,vt=Q&&!!E.anisotropyMap,Ct=nn&&!!E.clearcoatMap,Nt=nn&&!!E.clearcoatNormalMap,yt=nn&&!!E.clearcoatRoughnessMap,Mt=C&&!!E.iridescenceMap,Ht=C&&!!E.iridescenceThicknessMap,Qt=at&&!!E.sheenColorMap,Gt=at&&!!E.sheenRoughnessMap,It=!!E.specularMap,Jt=!!E.specularColorMap,se=!!E.specularIntensityMap,fe=ht&&!!E.transmissionMap,nt=ht&&!!E.thicknessMap,Ft=!!E.gradientMap,_t=!!E.alphaMap,Bt=E.alphaTest>0,Vt=!!E.alphaHash,bt=!!E.extensions;let ne=ji;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ne=n.toneMapping);const te={shaderID:D,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:St,defines:E.defines,customVertexShaderID:Pt,customFragmentShaderID:W,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:ut,batchingColor:ut&&O._colorsTexture!==null,instancing:qt,instancingColor:qt&&O.instanceColor!==null,instancingMorph:qt&&O.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:jt,matcap:he,envMap:de,envMapMode:de&&F.mapping,envMapCubeUVHeight:y,aoMap:ve,lightMap:Pe,bumpMap:Se,normalMap:He,displacementMap:on,emissiveMap:sn,normalMapObjectSpace:He&&E.normalMapType===xg,normalMapTangentSpace:He&&E.normalMapType===Hd,packedNormalMap:He&&E.normalMapType===Hd&&hM(E.normalMap.format),metalnessMap:_e,roughnessMap:$e,anisotropy:Q,anisotropyMap:vt,clearcoat:nn,clearcoatMap:Ct,clearcoatNormalMap:Nt,clearcoatRoughnessMap:yt,dispersion:Ee,retroreflection:$,iridescence:C,iridescenceMap:Mt,iridescenceThicknessMap:Ht,sheen:at,sheenColorMap:Qt,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:Jt,specularIntensityMap:se,transmission:ht,transmissionMap:fe,thicknessMap:nt,gradientMap:Ft,opaque:E.transparent===!1&&E.blending===Cr&&E.alphaToCoverage===!1,alphaMap:_t,alphaTest:Bt,alphaHash:Vt,combine:E.combine,mapUv:jt&&g(E.map.channel),aoMapUv:ve&&g(E.aoMap.channel),lightMapUv:Pe&&g(E.lightMap.channel),bumpMapUv:Se&&g(E.bumpMap.channel),normalMapUv:He&&g(E.normalMap.channel),displacementMapUv:on&&g(E.displacementMap.channel),emissiveMapUv:sn&&g(E.emissiveMap.channel),metalnessMapUv:_e&&g(E.metalnessMap.channel),roughnessMapUv:$e&&g(E.roughnessMap.channel),anisotropyMapUv:vt&&g(E.anisotropyMap.channel),clearcoatMapUv:Ct&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&g(E.sheenRoughnessMap.channel),specularMapUv:It&&g(E.specularMap.channel),specularColorMapUv:Jt&&g(E.specularColorMap.channel),specularIntensityMapUv:se&&g(E.specularIntensityMap.channel),transmissionMapUv:fe&&g(E.transmissionMap.channel),thicknessMapUv:nt&&g(E.thicknessMap.channel),alphaMapUv:_t&&g(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(He||Q),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(jt||_t),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&He===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:et,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:jt&&E.map.isVideoTexture===!0&&Oe.getTransfer(E.map.colorSpace)===Ke,decodeVideoTextureEmissive:sn&&E.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(E.emissiveMap.colorSpace)===Ke,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_i,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:bt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&E.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const S in E.defines)x.push(S),x.push(E.defines[S]);return E.isRawShaderMaterial===!1&&(m(x,E),b(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function m(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numSunLights),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numSunLightShadows),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function b(E,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function T(E){const x=f[E.type];let S;if(x){const k=jn[x];S=io.clone(k.uniforms)}else S=E.uniforms;return S}function M(E,x){let S=d.get(x);return S!==void 0?++S.usedTimes:(S=new lM(n,x,E,s),c.push(S),d.set(x,S)),S}function w(E){if(--E.usedTimes===0){const x=c.indexOf(E);c[x]=c[c.length-1],c.pop(),d.delete(E.cacheKey),E.destroy()}}function L(E){a.remove(E)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:w,releaseShaderCache:L,programs:c,dispose:z}}function pM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function mM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _f(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=r(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=p,b.group=m),t++,b}function l(u,f,g,_,p,m,b){b.reversedDepth===!0&&(p=-p);const T=a(u,f,g,_,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,f,g,_,p,m){const b=a(u,f,g,_,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function d(u,f){e.length>1&&e.sort(u||mM),i.length>1&&i.sort(f||_f),s.length>1&&s.sort(f||_f)}function h(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:h,sort:d}}function gM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new xf,n.set(i,[r])):s>=o.length?(r=new xf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function vM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Yt};break;case"SpotLight":e={position:new q,direction:new q,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function _M(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xM=0;function yM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function MM(n){const t=new vM,e=_M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,o=new Qe,r=new Qe;function a(c){let d=0,h=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,T=0,M=0,w=0,L=0,z=0,E=0,x=0,S=0;c.sort(yM);for(let O=0,G=c.length;O<G;O++){const H=c[O],U=H.color,B=H.intensity,A=H.distance;let F=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===no?F=H.shadow.map.texture:F=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)d+=U.r*B,h+=U.g*B,u+=U.b*B;else if(H.isLightProbe){for(let y=0;y<9;y++)i.probe[y].addScaledVector(H.sh.coefficients[y],B);S++}else if(H.isSunLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const D=H.shadow,P=e.get(H);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=P,i.sunShadowMap[g]=F;const Y=D.getViewportCount();for(let et=0;et<Y;et++)i.sunShadowMatrix[_+et]=D.getMatrix(et),i.sunShadowCascade[_+et]=D._cascadeData[et];_+=Y,g++}i.sun[f]=y,f++}else if(H.isDirectionalLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const D=H.shadow,P=e.get(H);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=H.shadow.matrix,w++}i.directional[p]=y,p++}else if(H.isSpotLight){const y=t.get(H);y.position.setFromMatrixPosition(H.matrixWorld),y.color.copy(U).multiplyScalar(B),y.distance=A,y.coneCos=Math.cos(H.angle),y.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),y.decay=H.decay,i.spot[b]=y;const D=H.shadow;if(H.map&&(i.spotLightMap[E]=H.map,E++,D.updateMatrices(H),H.castShadow&&x++),i.spotLightMatrix[b]=D.matrix,H.castShadow){const P=e.get(H);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.spotShadow[b]=P,i.spotShadowMap[b]=F,z++}b++}else if(H.isRectAreaLight){const y=t.get(H);y.color.copy(U).multiplyScalar(B),y.halfWidth.set(H.width*.5,0,0),y.halfHeight.set(0,H.height*.5,0),i.rectArea[T]=y,T++}else if(H.isPointLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),y.distance=H.distance,y.decay=H.decay,H.castShadow){const D=H.shadow,P=e.get(H);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,P.shadowCameraNear=D.camera.near,P.shadowCameraFar=D.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=H.shadow.matrix,L++}i.point[m]=y,m++}else if(H.isHemisphereLight){const y=t.get(H);y.skyColor.copy(H.color).multiplyScalar(B),y.groundColor.copy(H.groundColor).multiplyScalar(B),i.hemi[M]=y,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const k=i.hash;(k.sunLength!==f||k.directionalLength!==p||k.pointLength!==m||k.spotLength!==b||k.rectAreaLength!==T||k.hemiLength!==M||k.numSunShadows!==g||k.numDirectionalShadows!==w||k.numPointShadows!==L||k.numSpotShadows!==z||k.numSpotMaps!==E||k.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+E-x,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,k.sunLength=f,k.directionalLength=p,k.pointLength=m,k.spotLength=b,k.rectAreaLength=T,k.hemiLength=M,k.numSunShadows=g,k.numDirectionalShadows=w,k.numPointShadows=L,k.numSpotShadows=z,k.numSpotMaps=E,k.numLightProbes=S,i.version=xM++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0,p=0;const m=d.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){const M=c[b];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function yf(n){const t=new MM(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function bM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new yf(n),t.set(s,[a])):o>=r.length?(a=new yf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,EM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],TM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Mf=new Qe,hr=new q,Ec=new q;function AM(n,t,e){let i=new Uu;const s=new ie,o=new ie,r=new en,a=new Sv,l=new Ev,c={},d=e.maxTextureSize,h={[to]:Jn,[Jn]:to,[_i]:_i},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:wM,fragmentShader:SM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let m=this.type;this.render=function(L,z,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===Zm&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=m!==this.type;G&&z.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(U=>U.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,U=L.length;H<U;H++){const B=L[H],A=B.shadow;if(A===void 0){ge("WebGLShadowMap:",B,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);const F=A.getFrameExtents();s.multiply(F),o.copy(A.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/F.x),s.x=o.x*F.x,A.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/F.y),s.y=o.y*F.y,A.mapSize.y=o.y));const y=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=y,A.map===null||G===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===wr){if(B.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Pn(s.x,s.y,{format:no,type:Hn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),A.map.texture.name=B.name+".shadowMap",A.map.depthTexture=new $r(s.x,s.y,qi),A.map.depthTexture.name=B.name+".shadowMapDepth",A.map.depthTexture.format=_s,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Rn,A.map.depthTexture.magFilter=Rn}else B.isPointLight?(A.map=new p0(s.x),A.map.depthTexture=new xv(s.x,Ji)):(A.map=new Pn(s.x,s.y),A.map.depthTexture=new $r(s.x,s.y,Ji)),A.map.depthTexture.name=B.name+".shadowMap",A.map.depthTexture.format=_s,this.type===Ar?(A.map.depthTexture.compareFunction=y?Pu:Lu,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Rn,A.map.depthTexture.magFilter=Rn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);const D=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();B.isPointLight!==!0&&A.updateMatrices(B,E);for(let P=0;P<D;P++){const Y=A.getCamera(P);if(B.isPointLight){const et=A.camera,rt=A.matrix,St=B.distance||et.far;St!==et.far&&(et.far=St,et.updateProjectionMatrix()),hr.setFromMatrixPosition(B.matrixWorld),et.position.copy(hr),Ec.copy(et.position),Ec.add(EM[P]),et.up.copy(TM[P]),et.lookAt(Ec),et.updateMatrixWorld(),rt.makeTranslation(-hr.x,-hr.y,-hr.z),Mf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Mf,et.coordinateSystem,et.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,P),n.clear();else{P===0&&(n.setRenderTarget(A.map),n.clear());const et=A.getViewport(P);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),O.viewport(r)}i=A.getFrustum(P),M(z,E,Y,B,this.type)}A.isPointLightShadow!==!0&&this.type===wr&&b(A,E),A.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,S,k)};function b(L,z){const E=t.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new Pn(s.x,s.y,{format:no,type:Hn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(z,null,E,u,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(z,null,E,f,_,null)}function T(L,z,E,x){let S=null;const k=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)S=k;else if(S=E.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const O=S.uuid,G=z.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let U=H[G];U===void 0&&(U=S.clone(),H[G]=U,z.addEventListener("dispose",w)),S=U}if(S.visible=z.visible,S.wireframe=z.wireframe,x===wr?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:h[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=n.properties.get(S);O.light=E}return S}function M(L,z,E,x,S){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===wr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);const G=t.update(L),H=L.material;if(Array.isArray(H)){const U=G.groups;for(let B=0,A=U.length;B<A;B++){const F=U[B],y=H[F.materialIndex];if(y&&y.visible){const D=T(L,y,x,S);L.onBeforeShadow(n,L,z,E,G,D,F),n.renderBufferDirect(E,null,G,D,L,F),L.onAfterShadow(n,L,z,E,G,D,F)}}}else if(H.visible){const U=T(L,H,x,S);L.onBeforeShadow(n,L,z,E,G,U,null),n.renderBufferDirect(E,null,G,U,L,null),L.onAfterShadow(n,L,z,E,G,U,null)}}const O=L.children;for(let G=0,H=O.length;G<H;G++)M(O[G],z,E,x,S)}function w(L){L.target.removeEventListener("dispose",w);for(const E in c){const x=c[E],S=L.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function CM(n,t){function e(){let nt=!1;const Ft=new en;let _t=null;const Bt=new en(0,0,0,0);return{setMask:function(Vt){_t!==Vt&&!nt&&(n.colorMask(Vt,Vt,Vt,Vt),_t=Vt)},setLocked:function(Vt){nt=Vt},setClear:function(Vt,bt,ne,te,We){We===!0&&(Vt*=te,bt*=te,ne*=te),Ft.set(Vt,bt,ne,te),Bt.equals(Ft)===!1&&(n.clearColor(Vt,bt,ne,te),Bt.copy(Ft))},reset:function(){nt=!1,_t=null,Bt.set(-1,0,0,0)}}}function i(){let nt=!1,Ft=!1,_t=null,Bt=null,Vt=null;return{setReversed:function(bt){if(Ft!==bt){const ne=t.get("EXT_clip_control");bt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Ft=bt;const te=Vt;Vt=null,this.setClear(te)}},getReversed:function(){return Ft},setTest:function(bt){bt?J(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(bt){_t!==bt&&!nt&&(n.depthMask(bt),_t=bt)},setFunc:function(bt){if(Ft&&(bt=Lg[bt]),Bt!==bt){switch(bt){case id:n.depthFunc(n.NEVER);break;case sd:n.depthFunc(n.ALWAYS);break;case od:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case rd:n.depthFunc(n.EQUAL);break;case ad:n.depthFunc(n.GEQUAL);break;case ld:n.depthFunc(n.GREATER);break;case cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=bt}},setLocked:function(bt){nt=bt},setClear:function(bt){Vt!==bt&&(Vt=bt,Ft&&(bt=1-bt),n.clearDepth(bt))},reset:function(){nt=!1,_t=null,Bt=null,Vt=null,Ft=!1}}}function s(){let nt=!1,Ft=null,_t=null,Bt=null,Vt=null,bt=null,ne=null,te=null,We=null;return{setTest:function(Fe){nt||(Fe?J(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(Fe){Ft!==Fe&&!nt&&(n.stencilMask(Fe),Ft=Fe)},setFunc:function(Fe,Dn,dn){(_t!==Fe||Bt!==Dn||Vt!==dn)&&(n.stencilFunc(Fe,Dn,dn),_t=Fe,Bt=Dn,Vt=dn)},setOp:function(Fe,Dn,dn){(bt!==Fe||ne!==Dn||te!==dn)&&(n.stencilOp(Fe,Dn,dn),bt=Fe,ne=Dn,te=dn)},setLocked:function(Fe){nt=Fe},setClear:function(Fe){We!==Fe&&(n.clearStencil(Fe),We=Fe)},reset:function(){nt=!1,Ft=null,_t=null,Bt=null,Vt=null,bt=null,ne=null,te=null,We=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,M=null,w=null,L=null,z=null,E=new Yt(0,0,0),x=0,S=!1,k=null,O=null,G=null,H=null,U=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,F=0;const y=n.getParameter(n.VERSION);y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(y)[1]),A=F>=1):y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),A=F>=2);let D=null,P={};const Y=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),rt=new en().fromArray(Y),St=new en().fromArray(et);function Pt(nt,Ft,_t,Bt){const Vt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(nt,bt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<_t;ne++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Vt):n.texImage2D(Ft+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Vt);return bt}const W={};W[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(n.DEPTH_TEST),r.setFunc(Fr),Se(!1),He(fh),J(n.CULL_FACE),ve(Zi);function J(nt){d[nt]!==!0&&(n.enable(nt),d[nt]=!0)}function Lt(nt){d[nt]!==!1&&(n.disable(nt),d[nt]=!1)}function qt(nt,Ft){return u[nt]!==Ft?(n.bindFramebuffer(nt,Ft),u[nt]=Ft,nt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ft),nt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function ut(nt,Ft){let _t=g,Bt=!1;if(nt){_t=f.get(Ft),_t===void 0&&(_t=[],f.set(Ft,_t));const Vt=nt.textures;if(_t.length!==Vt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,ne=Vt.length;bt<ne;bt++)_t[bt]=n.COLOR_ATTACHMENT0+bt;_t.length=Vt.length,Bt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(_t)}function jt(nt){return _!==nt?(n.useProgram(nt),_=nt,!0):!1}const he={[Fo]:n.FUNC_ADD,[Jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};he[tg]=n.MIN,he[eg]=n.MAX;const de={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[kp]:n.SRC_ALPHA,[dg]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[rg]:n.DST_ALPHA,[og]:n.ONE_MINUS_SRC_COLOR,[Bp]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(nt,Ft,_t,Bt,Vt,bt,ne,te,We,Fe){if(nt===Zi){p===!0&&(Lt(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),nt!==jm){if(nt!==m||Fe!==S){if((b!==Fo||w!==Fo)&&(n.blendEquation(n.FUNC_ADD),b=Fo,w=Fo),Fe)switch(nt){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ph:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",nt);break}T=null,M=null,L=null,z=null,E.set(0,0,0),x=0,m=nt,S=Fe}return}Vt=Vt||Ft,bt=bt||_t,ne=ne||Bt,(Ft!==b||Vt!==w)&&(n.blendEquationSeparate(he[Ft],he[Vt]),b=Ft,w=Vt),(_t!==T||Bt!==M||bt!==L||ne!==z)&&(n.blendFuncSeparate(de[_t],de[Bt],de[bt],de[ne]),T=_t,M=Bt,L=bt,z=ne),(te.equals(E)===!1||We!==x)&&(n.blendColor(te.r,te.g,te.b,We),E.copy(te),x=We),m=nt,S=!1}function Pe(nt,Ft){nt.side===_i?Lt(n.CULL_FACE):J(n.CULL_FACE);let _t=nt.side===Jn;Ft&&(_t=!_t),Se(_t),nt.blending===Cr&&nt.transparent===!1?ve(Zi):ve(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),o.setMask(nt.colorWrite);const Bt=nt.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),sn(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(nt){k!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),k=nt)}function He(nt){nt!==Ym?(J(n.CULL_FACE),nt!==O&&(nt===fh?n.cullFace(n.BACK):nt===Km?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),O=nt}function on(nt){nt!==G&&(A&&n.lineWidth(nt),G=nt)}function sn(nt,Ft,_t){nt?(J(n.POLYGON_OFFSET_FILL),(H!==Ft||U!==_t)&&(H=Ft,U=_t,r.getReversed()&&(Ft=-Ft),n.polygonOffset(Ft,_t))):Lt(n.POLYGON_OFFSET_FILL)}function _e(nt){nt?J(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function $e(nt){nt===void 0&&(nt=n.TEXTURE0+B-1),D!==nt&&(n.activeTexture(nt),D=nt)}function Q(nt,Ft,_t){_t===void 0&&(D===null?_t=n.TEXTURE0+B-1:_t=D);let Bt=P[_t];Bt===void 0&&(Bt={type:void 0,texture:void 0},P[_t]=Bt),(Bt.type!==nt||Bt.texture!==Ft)&&(D!==_t&&(n.activeTexture(_t),D=_t),n.bindTexture(nt,Ft||W[nt]),Bt.type=nt,Bt.texture=Ft)}function nn(){const nt=P[D];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function C(){try{n.texSubImage2D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function at(){try{n.texSubImage3D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function Ct(){try{n.texStorage2D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function Nt(){try{n.texStorage3D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function yt(){try{n.texImage2D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function Mt(){try{n.texImage3D(...arguments)}catch(nt){ze("WebGLState:",nt)}}function Ht(nt){return h[nt]!==void 0?h[nt]:n.getParameter(nt)}function Qt(nt,Ft){h[nt]!==Ft&&(n.pixelStorei(nt,Ft),h[nt]=Ft)}function Gt(nt){rt.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),rt.copy(nt))}function It(nt){St.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),St.copy(nt))}function Jt(nt,Ft){let _t=c.get(Ft);_t===void 0&&(_t=new WeakMap,c.set(Ft,_t));let Bt=_t.get(nt);Bt===void 0&&(Bt=n.getUniformBlockIndex(Ft,nt.name),_t.set(nt,Bt))}function se(nt,Ft){const Bt=c.get(Ft).get(nt);l.get(Ft)!==Bt&&(n.uniformBlockBinding(Ft,Bt,nt.__bindingPointIndex),l.set(Ft,Bt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},D=null,P={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,M=null,w=null,L=null,z=null,E=new Yt(0,0,0),x=0,S=!1,k=null,O=null,G=null,H=null,U=null,rt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:Lt,bindFramebuffer:qt,drawBuffers:ut,useProgram:jt,setBlending:ve,setMaterial:Pe,setFlipSided:Se,setCullFace:He,setLineWidth:on,setPolygonOffset:sn,setScissorTest:_e,activeTexture:$e,bindTexture:Q,unbindTexture:nn,compressedTexImage2D:Ee,compressedTexImage3D:$,texImage2D:yt,texImage3D:Mt,pixelStorei:Qt,getParameter:Ht,updateUBOMapping:Jt,uniformBlockBinding:se,texStorage2D:Ct,texStorage3D:Nt,texSubImage2D:C,texSubImage3D:at,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:Gt,viewport:It,reset:fe}}function RM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,d=new WeakMap,h=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _($,C){return g?new OffscreenCanvas($,C):Gr("canvas")}function p($,C,at){let ht=1;const vt=Ee($);if((vt.width>at||vt.height>at)&&(ht=at/Math.max(vt.width,vt.height)),ht<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){const Ct=Math.floor(ht*vt.width),Nt=Math.floor(ht*vt.height);u===void 0&&(u=_(Ct,Nt));const yt=C?_(Ct,Nt):u;return yt.width=Ct,yt.height=Nt,yt.getContext("2d").drawImage($,0,0,Ct,Nt),ge("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ct+"x"+Nt+")."),yt}else return"data"in $&&ge("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),$;return $}function m($){return $.generateMipmaps}function b($){n.generateMipmap($)}function T($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M($,C,at,ht,vt,Ct=!1){if($!==null){if(n[$]!==void 0)return n[$];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Nt;ht&&(Nt=t.get("EXT_texture_norm16"),Nt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=C;if(C===n.RED&&(at===n.FLOAT&&(yt=n.R32F),at===n.HALF_FLOAT&&(yt=n.R16F),at===n.UNSIGNED_BYTE&&(yt=n.R8),at===n.UNSIGNED_SHORT&&Nt&&(yt=Nt.R16_EXT),at===n.SHORT&&Nt&&(yt=Nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.R8UI),at===n.UNSIGNED_SHORT&&(yt=n.R16UI),at===n.UNSIGNED_INT&&(yt=n.R32UI),at===n.BYTE&&(yt=n.R8I),at===n.SHORT&&(yt=n.R16I),at===n.INT&&(yt=n.R32I)),C===n.RG&&(at===n.FLOAT&&(yt=n.RG32F),at===n.HALF_FLOAT&&(yt=n.RG16F),at===n.UNSIGNED_BYTE&&(yt=n.RG8),at===n.UNSIGNED_SHORT&&Nt&&(yt=Nt.RG16_EXT),at===n.SHORT&&Nt&&(yt=Nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RG8UI),at===n.UNSIGNED_SHORT&&(yt=n.RG16UI),at===n.UNSIGNED_INT&&(yt=n.RG32UI),at===n.BYTE&&(yt=n.RG8I),at===n.SHORT&&(yt=n.RG16I),at===n.INT&&(yt=n.RG32I)),C===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(yt=n.RGB16UI),at===n.UNSIGNED_INT&&(yt=n.RGB32UI),at===n.BYTE&&(yt=n.RGB8I),at===n.SHORT&&(yt=n.RGB16I),at===n.INT&&(yt=n.RGB32I)),C===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(yt=n.RGBA16UI),at===n.UNSIGNED_INT&&(yt=n.RGBA32UI),at===n.BYTE&&(yt=n.RGBA8I),at===n.SHORT&&(yt=n.RGBA16I),at===n.INT&&(yt=n.RGBA32I)),C===n.RGB&&(at===n.UNSIGNED_SHORT&&Nt&&(yt=Nt.RGB16_EXT),at===n.SHORT&&Nt&&(yt=Nt.RGB16_SNORM_EXT),at===n.UNSIGNED_INT_5_9_9_9_REV&&(yt=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(yt=n.R11F_G11F_B10F)),C===n.RGBA){const Mt=Ct?fl:Oe.getTransfer(vt);at===n.FLOAT&&(yt=n.RGBA32F),at===n.HALF_FLOAT&&(yt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(yt=Mt===Ke?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT&&Nt&&(yt=Nt.RGBA16_EXT),at===n.SHORT&&Nt&&(yt=Nt.RGBA16_SNORM_EXT),at===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function w($,C){let at;return $?C===null||C===Ji||C===zr?at=n.DEPTH24_STENCIL8:C===qi?at=n.DEPTH32F_STENCIL8:C===Br&&(at=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ji||C===zr?at=n.DEPTH_COMPONENT24:C===qi?at=n.DEPTH_COMPONENT32F:C===Br&&(at=n.DEPTH_COMPONENT16),at}function L($,C){return m($)===!0||$.isFramebufferTexture&&$.minFilter!==Rn&&$.minFilter!==bn?Math.log2(Math.max(C.width,C.height))+1:$.mipmaps!==void 0&&$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?C.mipmaps.length:1}function z($){const C=$.target;C.removeEventListener("dispose",z),x(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&h.delete(C)}function E($){const C=$.target;C.removeEventListener("dispose",E),k(C)}function x($){const C=i.get($);if(C.__webglInit===void 0)return;const at=$.source,ht=f.get(at);if(ht){const vt=ht[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S($),Object.keys(ht).length===0&&f.delete(at)}i.remove($)}function S($){const C=i.get($);n.deleteTexture(C.__webglTexture);const at=$.source,ht=f.get(at);delete ht[C.__cacheKey],r.memory.textures--}function k($){const C=i.get($);if($.depthTexture&&($.depthTexture.dispose(),i.remove($.depthTexture)),$.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let vt=0;vt<C.__webglFramebuffer[ht].length;vt++)n.deleteFramebuffer(C.__webglFramebuffer[ht][vt]);else n.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)n.deleteFramebuffer(C.__webglFramebuffer[ht]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const at=$.textures;for(let ht=0,vt=at.length;ht<vt;ht++){const Ct=i.get(at[ht]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),r.memory.textures--),i.remove(at[ht])}i.remove($)}let O=0;function G(){O=0}function H(){return O}function U($){O=$}function B(){const $=O;return $>=s.maxTextures&&ge("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,$}function A($){const C=[];return C.push($.wrapS),C.push($.wrapT),C.push($.wrapR||0),C.push($.magFilter),C.push($.minFilter),C.push($.anisotropy),C.push($.internalFormat),C.push($.format),C.push($.type),C.push($.generateMipmaps),C.push($.premultiplyAlpha),C.push($.flipY),C.push($.unpackAlignment),C.push($.colorSpace),C.join()}function F($,C){const at=i.get($);if($.isVideoTexture&&Q($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&at.__version!==$.version){const ht=$.image;if(ht===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(at,$,C);return}}else $.isExternalTexture&&(at.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+C)}function y($,C){const at=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&at.__version!==$.version){Lt(at,$,C);return}else $.isExternalTexture&&(at.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+C)}function D($,C){const at=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&at.__version!==$.version){Lt(at,$,C);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+C)}function P($,C){const at=i.get($);if($.isCubeDepthTexture!==!0&&$.version>0&&at.__version!==$.version){qt(at,$,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+C)}const Y={[kr]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[dd]:n.MIRRORED_REPEAT},et={[Rn]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[Zs]:n.LINEAR_MIPMAP_LINEAR},rt={[Mg]:n.NEVER,[Tg]:n.ALWAYS,[bg]:n.LESS,[Lu]:n.LEQUAL,[wg]:n.EQUAL,[Pu]:n.GEQUAL,[Sg]:n.GREATER,[Eg]:n.NOTEQUAL};function St($,C){if(C.type===qi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===bn||C.magFilter===ql||C.magFilter===sa||C.magFilter===Zs||C.minFilter===bn||C.minFilter===ql||C.minFilter===sa||C.minFilter===Zs)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,Y[C.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,Y[C.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,Y[C.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,et[C.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,rt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Rn||C.minFilter!==sa&&C.minFilter!==Zs||C.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");n.texParameterf($,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Pt($,C){let at=!1;$.__webglInit===void 0&&($.__webglInit=!0,C.addEventListener("dispose",z));const ht=C.source;let vt=f.get(ht);vt===void 0&&(vt={},f.set(ht,vt));const Ct=A(C);if(Ct!==$.__cacheKey){vt[Ct]===void 0&&(vt[Ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,at=!0),vt[Ct].usedTimes++;const Nt=vt[$.__cacheKey];Nt!==void 0&&(vt[$.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(C)),$.__cacheKey=Ct,$.__webglTexture=vt[Ct].texture}return at}function W($,C,at){return Math.floor(Math.floor($/at)/C)}function J($,C,at,ht){const Ct=$.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,at,ht,C.data);else{Ct.sort((Qt,Gt)=>Qt.start-Gt.start);let Nt=0;for(let Qt=1;Qt<Ct.length;Qt++){const Gt=Ct[Nt],It=Ct[Qt],Jt=Gt.start+Gt.count,se=W(It.start,C.width,4),fe=W(Gt.start,C.width,4);It.start<=Jt+1&&se===fe&&W(It.start+It.count-1,C.width,4)===se?Gt.count=Math.max(Gt.count,It.start+It.count-Gt.start):(++Nt,Ct[Nt]=It)}Ct.length=Nt+1;const yt=e.getParameter(n.UNPACK_ROW_LENGTH),Mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Qt=0,Gt=Ct.length;Qt<Gt;Qt++){const It=Ct[Qt],Jt=Math.floor(It.start/4),se=Math.ceil(It.count/4),fe=Jt%C.width,nt=Math.floor(Jt/C.width),Ft=se,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,fe,nt,Ft,_t,at,ht,C.data)}$.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,yt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function Lt($,C,at){let ht=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=n.TEXTURE_3D);const vt=Pt($,C),Ct=C.source;e.bindTexture(ht,$.__webglTexture,n.TEXTURE0+at);const Nt=i.get(Ct);if(Ct.version!==Nt.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+at),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const _t=Oe.getPrimaries(Oe.workingColorSpace),Bt=C.colorSpace===Rs?null:Oe.getPrimaries(C.colorSpace),Vt=C.colorSpace===Rs||_t===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Mt=p(C.image,!1,s.maxTextureSize);Mt=nn(C,Mt);const Ht=o.convert(C.format,C.colorSpace),Qt=o.convert(C.type);let Gt=M(C.internalFormat,Ht,Qt,C.normalized,C.colorSpace,C.isVideoTexture);St(ht,C);let It;const Jt=C.mipmaps,se=C.isVideoTexture!==!0,fe=Nt.__version===void 0||vt===!0,nt=Ct.dataReady,Ft=L(C,Mt);if(C.isDepthTexture)Gt=w(C.format===js,C.type),fe&&(se?e.texStorage2D(n.TEXTURE_2D,1,Gt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,Mt.width,Mt.height,0,Ht,Qt,null));else if(C.isDataTexture)if(Jt.length>0){se&&fe&&e.texStorage2D(n.TEXTURE_2D,Ft,Gt,Jt[0].width,Jt[0].height);for(let _t=0,Bt=Jt.length;_t<Bt;_t++)It=Jt[_t],se?nt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,It.width,It.height,Ht,Qt,It.data):e.texImage2D(n.TEXTURE_2D,_t,Gt,It.width,It.height,0,Ht,Qt,It.data);C.generateMipmaps=!1}else se?(fe&&e.texStorage2D(n.TEXTURE_2D,Ft,Gt,Mt.width,Mt.height),nt&&J(C,Mt,Ht,Qt)):e.texImage2D(n.TEXTURE_2D,0,Gt,Mt.width,Mt.height,0,Ht,Qt,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){se&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Gt,Jt[0].width,Jt[0].height,Mt.depth);for(let _t=0,Bt=Jt.length;_t<Bt;_t++)if(It=Jt[_t],C.format!==Ri)if(Ht!==null)if(se){if(nt)if(C.layerUpdates.size>0){const Vt=Jh(It.width,It.height,C.format,C.type);for(const bt of C.layerUpdates){const ne=It.data.subarray(bt*Vt/It.data.BYTES_PER_ELEMENT,(bt+1)*Vt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,bt,It.width,It.height,1,Ht,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,Mt.depth,Ht,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Gt,It.width,It.height,Mt.depth,0,It.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,Mt.depth,Ht,Qt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Gt,It.width,It.height,Mt.depth,0,Ht,Qt,It.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{se&&fe&&e.texStorage2D(n.TEXTURE_2D,Ft,Gt,Jt[0].width,Jt[0].height);for(let _t=0,Bt=Jt.length;_t<Bt;_t++)It=Jt[_t],C.format!==Ri?Ht!==null?se?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,It.width,It.height,Ht,It.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Gt,It.width,It.height,0,It.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?nt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,It.width,It.height,Ht,Qt,It.data):e.texImage2D(n.TEXTURE_2D,_t,Gt,It.width,It.height,0,Ht,Qt,It.data)}else if(C.isDataArrayTexture)if(se){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Gt,Mt.width,Mt.height,Mt.depth),nt)if(C.layerUpdates.size>0){const _t=Jh(Mt.width,Mt.height,C.format,C.type);for(const Bt of C.layerUpdates){const Vt=Mt.data.subarray(Bt*_t/Mt.data.BYTES_PER_ELEMENT,(Bt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,Mt.width,Mt.height,1,Ht,Qt,Vt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,Qt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,Mt.width,Mt.height,Mt.depth,0,Ht,Qt,Mt.data);else if(C.isData3DTexture)se?(fe&&e.texStorage3D(n.TEXTURE_3D,Ft,Gt,Mt.width,Mt.height,Mt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,Qt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,Mt.width,Mt.height,Mt.depth,0,Ht,Qt,Mt.data);else if(C.isFramebufferTexture){if(fe)if(se)e.texStorage2D(n.TEXTURE_2D,Ft,Gt,Mt.width,Mt.height);else{let _t=Mt.width,Bt=Mt.height;for(let Vt=0;Vt<Ft;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,Gt,_t,Bt,0,Ht,Qt,null),_t>>=1,Bt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const _t=n.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),Mt.parentNode!==_t){_t.appendChild(Mt),h.add(C),_t.onpaint=Bt=>{const Vt=Bt.changedElements;for(const bt of h)Vt.includes(bt.image)&&(bt.needsUpdate=!0)},_t.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Mt);else{const Vt=n.RGBA,bt=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Vt,bt,ne,Mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Jt.length>0){if(se&&fe){const _t=Ee(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Gt,_t.width,_t.height)}for(let _t=0,Bt=Jt.length;_t<Bt;_t++)It=Jt[_t],se?nt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Ht,Qt,It):e.texImage2D(n.TEXTURE_2D,_t,Gt,Ht,Qt,It);C.generateMipmaps=!1}else if(se){if(fe){const _t=Ee(Mt);e.texStorage2D(n.TEXTURE_2D,Ft,Gt,_t.width,_t.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,Qt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Ht,Qt,Mt);m(C)&&b(ht),Nt.__version=Ct.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function qt($,C,at){if(C.image.length!==6)return;const ht=Pt($,C),vt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+at);const Ct=i.get(vt);if(vt.version!==Ct.__version||ht===!0){e.activeTexture(n.TEXTURE0+at);const Nt=Oe.getPrimaries(Oe.workingColorSpace),yt=C.colorSpace===Rs?null:Oe.getPrimaries(C.colorSpace),Mt=C.colorSpace===Rs||Nt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,Qt=C.image[0]&&C.image[0].isDataTexture,Gt=[];for(let bt=0;bt<6;bt++)!Ht&&!Qt?Gt[bt]=p(C.image[bt],!0,s.maxCubemapSize):Gt[bt]=Qt?C.image[bt].image:C.image[bt],Gt[bt]=nn(C,Gt[bt]);const It=Gt[0],Jt=o.convert(C.format,C.colorSpace),se=o.convert(C.type),fe=M(C.internalFormat,Jt,se,C.normalized,C.colorSpace),nt=C.isVideoTexture!==!0,Ft=Ct.__version===void 0||ht===!0,_t=vt.dataReady;let Bt=L(C,It);St(n.TEXTURE_CUBE_MAP,C);let Vt;if(Ht){nt&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,fe,It.width,It.height);for(let bt=0;bt<6;bt++){Vt=Gt[bt].mipmaps;for(let ne=0;ne<Vt.length;ne++){const te=Vt[ne];C.format!==Ri?Jt!==null?nt?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,te.width,te.height,Jt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,fe,te.width,te.height,0,te.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,te.width,te.height,Jt,se,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,fe,te.width,te.height,0,Jt,se,te.data)}}}else{if(Vt=C.mipmaps,nt&&Ft){Vt.length>0&&Bt++;const bt=Ee(Gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,fe,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Qt){nt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Gt[bt].width,Gt[bt].height,Jt,se,Gt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,fe,Gt[bt].width,Gt[bt].height,0,Jt,se,Gt[bt].data);for(let ne=0;ne<Vt.length;ne++){const We=Vt[ne].image[bt].image;nt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,We.width,We.height,Jt,se,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,fe,We.width,We.height,0,Jt,se,We.data)}}else{nt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Jt,se,Gt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,fe,Jt,se,Gt[bt]);for(let ne=0;ne<Vt.length;ne++){const te=Vt[ne];nt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,Jt,se,te.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,fe,Jt,se,te.image[bt])}}}m(C)&&b(n.TEXTURE_CUBE_MAP),Ct.__version=vt.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function ut($,C,at,ht,vt,Ct){const Nt=o.convert(at.format,at.colorSpace),yt=o.convert(at.type),Mt=M(at.internalFormat,Nt,yt,at.normalized,at.colorSpace),Ht=i.get(C),Qt=i.get(at);if(Qt.__renderTarget=C,!Ht.__hasExternalTextures){const Gt=Math.max(1,C.width>>Ct),It=Math.max(1,C.height>>Ct);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ct,Mt,Gt,It,C.depth,0,Nt,yt,null):e.texImage2D(vt,Ct,Mt,Gt,It,0,Nt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,$),$e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,vt,Qt.__webglTexture,0,_e(C)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,vt,Qt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt($,C,at){if(n.bindRenderbuffer(n.RENDERBUFFER,$),C.depthBuffer){const ht=C.depthTexture,vt=ht&&ht.isDepthTexture?ht.type:null,Ct=w(C.stencilBuffer,vt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$e(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(C),Ct,C.width,C.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(C),Ct,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,$)}else{const ht=C.textures;for(let vt=0;vt<ht.length;vt++){const Ct=ht[vt],Nt=o.convert(Ct.format,Ct.colorSpace),yt=o.convert(Ct.type),Mt=M(Ct.internalFormat,Nt,yt,Ct.normalized,Ct.colorSpace);$e(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(C),Mt,C.width,C.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(C),Mt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he($,C,at){const ht=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,$),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=i.get(C.depthTexture);if(vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ht){if(vt.__webglInit===void 0&&(vt.__webglInit=!0,C.depthTexture.addEventListener("dispose",z)),vt.__webglTexture===void 0){vt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),St(n.TEXTURE_CUBE_MAP,C.depthTexture);const Ht=o.convert(C.depthTexture.format),Qt=o.convert(C.depthTexture.type);let Gt;C.depthTexture.format===_s?Gt=n.DEPTH_COMPONENT24:C.depthTexture.format===js&&(Gt=n.DEPTH24_STENCIL8);for(let It=0;It<6;It++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Gt,C.width,C.height,0,Ht,Qt,null)}}else F(C.depthTexture,0);const Ct=vt.__webglTexture,Nt=_e(C),yt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+at:n.TEXTURE_2D,Mt=C.depthTexture.format===js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===_s)$e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,yt,Ct,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,yt,Ct,0);else if(C.depthTexture.format===js)$e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,yt,Ct,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,yt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de($){const C=i.get($),at=$.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==$.depthTexture){const ht=$.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){const vt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",vt)};ht.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=ht}if($.depthTexture&&!C.__autoAllocateDepthBuffer)if(at)for(let ht=0;ht<6;ht++)he(C.__webglFramebuffer[ht],$,ht);else{const ht=$.texture.mipmaps;ht&&ht.length>0?he(C.__webglFramebuffer[0],$,0):he(C.__webglFramebuffer,$,0)}else if(at){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=n.createRenderbuffer(),jt(C.__webglDepthbuffer[ht],$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=C.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Ct)}}else{const ht=$.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),jt(C.__webglDepthbuffer,$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve($,C,at){const ht=i.get($);C!==void 0&&ut(ht.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&de($)}function Pe($){const C=$.texture,at=i.get($),ht=i.get(C);$.addEventListener("dispose",E);const vt=$.textures,Ct=$.isWebGLCubeRenderTarget===!0,Nt=vt.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=C.version,r.memory.textures++),Ct){at.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0){at.__webglFramebuffer[yt]=[];for(let Mt=0;Mt<C.mipmaps.length;Mt++)at.__webglFramebuffer[yt][Mt]=n.createFramebuffer()}else at.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){at.__webglFramebuffer=[];for(let yt=0;yt<C.mipmaps.length;yt++)at.__webglFramebuffer[yt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let yt=0,Mt=vt.length;yt<Mt;yt++){const Ht=i.get(vt[yt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),r.memory.textures++)}if($.samples>0&&$e($)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let yt=0;yt<vt.length;yt++){const Mt=vt[yt];at.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[yt]);const Ht=o.convert(Mt.format,Mt.colorSpace),Qt=o.convert(Mt.type),Gt=M(Mt.internalFormat,Ht,Qt,Mt.normalized,Mt.colorSpace,$.isXRRenderTarget===!0),It=_e($);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Gt,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,at.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(at.__webglDepthRenderbuffer,$,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),St(n.TEXTURE_CUBE_MAP,C);for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Mt=0;Mt<C.mipmaps.length;Mt++)ut(at.__webglFramebuffer[yt][Mt],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Mt);else ut(at.__webglFramebuffer[yt],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(C)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let yt=0,Mt=vt.length;yt<Mt;yt++){const Ht=vt[yt],Qt=i.get(Ht);let Gt=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(Gt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Gt,Qt.__webglTexture),St(Gt,Ht),ut(at.__webglFramebuffer,$,Ht,n.COLOR_ATTACHMENT0+yt,Gt,0),m(Ht)&&b(Gt)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(yt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,ht.__webglTexture),St(yt,C),C.mipmaps&&C.mipmaps.length>0)for(let Mt=0;Mt<C.mipmaps.length;Mt++)ut(at.__webglFramebuffer[Mt],$,C,n.COLOR_ATTACHMENT0,yt,Mt);else ut(at.__webglFramebuffer,$,C,n.COLOR_ATTACHMENT0,yt,0);m(C)&&b(yt),e.unbindTexture()}$.depthBuffer&&de($)}function Se($){const C=$.textures;for(let at=0,ht=C.length;at<ht;at++){const vt=C[at];if(m(vt)){const Ct=T($),Nt=i.get(vt).__webglTexture;e.bindTexture(Ct,Nt),b(Ct),e.unbindTexture()}}}const He=[],on=[];function sn($){if($.samples>0){if($e($)===!1){const C=$.textures,at=$.width,ht=$.height;let vt=n.COLOR_BUFFER_BIT;const Ct=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get($),yt=C.length>1;if(yt)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Mt=$.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){if($.resolveDepthBuffer&&($.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ht]);const Qt=i.get(C[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,at,ht,0,0,at,ht,vt,n.NEAREST),l===!0&&(He.length=0,on.length=0,He.push(n.COLOR_ATTACHMENT0+Ht),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&(He.push(Ct),on.push(Ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,on)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ht]);const Qt=i.get(C[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){const C=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function _e($){return Math.min(s.maxSamples,$.samples)}function $e($){const C=i.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Q($){const C=r.render.frame;d.get($)!==C&&(d.set($,C),$.update())}function nn($,C){const at=$.colorSpace,ht=$.format,vt=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||at!==hl&&at!==Rs&&(Oe.getTransfer(at)===Ke?(ht!==Ri||vt!==li)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",at)),C}function Ee($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(c.width=$.naturalWidth||$.width,c.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(c.width=$.displayWidth,c.height=$.displayHeight):(c.width=$.width,c.height=$.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.getTextureUnits=H,this.setTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=y,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=ve,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=$e,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function LM(n,t){function e(i,s=Rs){let o;const r=Oe.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return n.BYTE;if(i===Vp)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Su)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Xp)return n.ALPHA;if(i===qp)return n.RGB;if(i===Ri)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Yp)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===no)return n.RG;if(i===Cu)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===Qa||i===tl||i===el||i===nl)if(r===Ke)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Qa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Qa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===hd||i===fd||i===pd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ud)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===md||i===gd||i===vd||i===_d||i===xd||i===dl||i===yd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===md||i===gd)return r===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===vd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===_d)return o.COMPRESSED_R11_EAC;if(i===xd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===dl)return o.COMPRESSED_RG11_EAC;if(i===yd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===bd||i===wd||i===Sd||i===Ed||i===Td||i===Ad||i===Cd||i===Rd||i===Ld||i===Pd||i===Dd||i===Id||i===Nd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Md)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return r===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ud||i===Od||i===Fd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ud)return r===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Od)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Bd||i===ul||i===zd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===kd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`;class IM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new r0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new vn({vertexShader:PM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NM extends ro{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new IM,m={},b=e.getContextAttributes();let T=null,M=null;const w=[],L=[],z=new ie;let E=null,x=null;const S=new Zn;S.viewport=new en;const k=new Zn;k.viewport=new en;const O=[S,k],G=new Ov;let H=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=w[W];return J===void 0&&(J=new tc,w[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=w[W];return J===void 0&&(J=new tc,w[W]=J),J.getGripSpace()},this.getHand=function(W){let J=w[W];return J===void 0&&(J=new tc,w[W]=J),J.getHandSpace()};function B(W){const J=L.indexOf(W.inputSource);if(J===-1)return;const Lt=w[J];Lt!==void 0&&(Lt.update(W.inputSource,W.frame,c||r),Lt.dispatchEvent({type:W.type,data:W.inputSource}))}function A(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",F);for(let W=0;W<w.length;W++){const J=L[W];J!==null&&(L[W]=null,w[W].disconnect(J))}H=null,U=null,p.reset();for(const W in m)delete m[W];if(t.setRenderTarget(T),f=null,u=null,h=null,s=null,M=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),x!==null){const W=x.camera;W.fov=x.fov,W.zoom=x.zoom,W.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",A),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,qt=null,ut=null;b.depth&&(ut=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=b.stencil?js:_s,qt=b.stencil?zr:Ji);const jt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Pn(u.textureWidth,u.textureHeight,{format:Ri,type:li,depthTexture:new $r(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:li,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(W){for(let J=0;J<W.removed.length;J++){const Lt=W.removed[J],qt=L.indexOf(Lt);qt>=0&&(L[qt]=null,w[qt].disconnect(Lt))}for(let J=0;J<W.added.length;J++){const Lt=W.added[J];let qt=L.indexOf(Lt);if(qt===-1){for(let jt=0;jt<w.length;jt++)if(jt>=L.length){L.push(Lt),qt=jt;break}else if(L[jt]===null){L[jt]=Lt,qt=jt;break}if(qt===-1)break}const ut=w[qt];ut&&ut.connect(Lt)}}const y=new q,D=new q;function P(W,J,Lt){y.setFromMatrixPosition(J.matrixWorld),D.setFromMatrixPosition(Lt.matrixWorld);const qt=y.distanceTo(D),ut=J.projectionMatrix.elements,jt=Lt.projectionMatrix.elements,he=ut[14]/(ut[10]-1),de=ut[14]/(ut[10]+1),ve=(ut[9]+1)/ut[5],Pe=(ut[9]-1)/ut[5],Se=(ut[8]-1)/ut[0],He=(jt[8]+1)/jt[0],on=he*Se,sn=he*He,_e=qt/(-Se+He),$e=_e*-Se;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX($e),W.translateZ(_e),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ut[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Q=he+_e,nn=de+_e,Ee=on-$e,$=sn+(qt-$e),C=ve*de/nn*Q,at=Pe*de/nn*Q;W.projectionMatrix.makePerspective(Ee,$,C,at,Q,nn),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Y(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,Lt=W.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),G.near=k.near=S.near=J,G.far=k.far=S.far=Lt,(H!==G.near||U!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),H=G.near,U=G.far),G.layers.mask=W.layers.mask|6,S.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;const qt=W.parent,ut=G.cameras;Y(G,qt);for(let jt=0;jt<ut.length;jt++)Y(ut[jt],qt);ut.length===2?P(G,S,k):G.projectionMatrix.copy(S.projectionMatrix),x===null&&W.isPerspectiveCamera&&(x={camera:W,fov:W.fov,zoom:W.zoom}),et(W,G,qt)};function et(W,J,Lt){Lt===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(Lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(W){return m[W]};let rt=null;function St(W,J){if(d=J.getViewerPose(c||r),g=J,d!==null){const Lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let qt=!1;Lt.length!==G.cameras.length&&(G.cameras.length=0,qt=!0);for(let de=0;de<Lt.length;de++){const ve=Lt[de];let Pe=null;if(f!==null)Pe=f.getViewport(ve);else{const He=h.getViewSubImage(u,ve);Pe=He.viewport,de===0&&(t.setRenderTargetTextures(M,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(M))}let Se=O[de];Se===void 0&&(Se=new Zn,Se.layers.enable(de),Se.viewport=new en,O[de]=Se),Se.matrix.fromArray(ve.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ve.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),de===0&&(G.matrix.copy(Se.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),qt===!0&&G.cameras.push(Se)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const de=h.getDepthInformation(Lt[0]);de&&de.isValid&&de.texture&&p.init(de,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let de=0;de<Lt.length;de++){const ve=Lt[de].camera;if(ve){let Pe=m[ve];Pe||(Pe=new r0,m[ve]=Pe);const Se=h.getCameraImage(ve);Pe.sourceTexture=Se}}}}for(let Lt=0;Lt<w.length;Lt++){const qt=L[Lt],ut=w[Lt];qt!==null&&ut!==void 0&&ut.update(qt,J,c||r)}rt&&rt(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const Pt=new h0;Pt.setAnimationLoop(St),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}}const UM=new Qe,x0=new we;x0.set(-1,0,0,0,1,0,0,0,1);function OM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,a0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),_(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=t.get(m),T=b.envMap,M=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(x0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const L=w.program;i.uniformBlockBinding(M,L)}function c(M,w){let L=s[M.id];L===void 0&&(p(M),L=d(M),s[M.id]=L,M.addEventListener("dispose",b));const z=w.program;i.updateUBOMapping(M,z);const E=t.render.frame;o[M.id]!==E&&(u(M),o[M.id]=E)}function d(M){const w=h();M.__bindingPointIndex=w;const L=n.createBuffer(),z=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,L),L}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],L=M.uniforms,z=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,x=L.length;E<x;E++){const S=L[E];if(Array.isArray(S))for(let k=0,O=S.length;k<O;k++)f(S[k],E,k,z);else f(S,E,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,L,z){if(_(M,w,L,z)===!0){const E=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let k=0;k<x.length;k++){const O=x[k],G=m(O);g(O,M.__data,S),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(S+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function g(M,w,L){typeof M=="number"||typeof M=="boolean"?w[0]=M:M.isMatrix3?(w[0]=M.elements[0],w[1]=M.elements[1],w[2]=M.elements[2],w[3]=0,w[4]=M.elements[3],w[5]=M.elements[4],w[6]=M.elements[5],w[7]=0,w[8]=M.elements[6],w[9]=M.elements[7],w[10]=M.elements[8],w[11]=0):ArrayBuffer.isView(M)?w.set(new M.constructor(M.buffer,M.byteOffset,w.length)):M.toArray(w,L)}function _(M,w,L,z){const E=M.value,x=w+"_"+L;if(z[x]===void 0)return typeof E=="number"||typeof E=="boolean"?z[x]=E:ArrayBuffer.isView(E)?z[x]=E.slice():z[x]=E.clone(),!0;{const S=z[x];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return z[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function p(M){const w=M.uniforms;let L=0;const z=16;for(let x=0,S=w.length;x<S;x++){const k=Array.isArray(w[x])?w[x]:[w[x]];for(let O=0,G=k.length;O<G;O++){const H=k[O],U=Array.isArray(H.value)?H.value:[H.value];for(let B=0,A=U.length;B<A;B++){const F=U[B],y=m(F),D=L%z,P=D%y.boundary,Y=D+P;L+=P,Y!==0&&z-Y<y.storage&&(L+=z-Y),H.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=L,L+=y.storage}}}const E=L%z;return E>0&&(L+=z-E),M.__size=L,M.__cache={},this}function m(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",M),w}function b(M){const w=M.target;w.removeEventListener("dispose",b);const L=r.indexOf(w.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function T(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:c,dispose:T}}const kM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function BM(){return zi===null&&(zi=new pv(kM,16,16,no,Hn),zi.name="DFG_LUT",zi.minFilter=bn,zi.magFilter=bn,zi.wrapS=fs,zi.wrapT=fs,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class zM{constructor(t={}){const{canvas:e=Cg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=li}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=f,p=new Set([Ru,Cu,Au]),m=new Set([li,Ji,Br,zr,Eu,Tu]),b=new Uint32Array(4),T=new Int32Array(4),M=new q;let w=null,L=null;const z=[],E=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let k=!1,O=null,G=null,H=null,U=null;this._outputColorSpace=pn;let B=0,A=0,F=null,y=-1,D=null;const P=new en,Y=new en;let et=null;const rt=new Yt(0);let St=0,Pt=e.width,W=e.height,J=1,Lt=null,qt=null;const ut=new en(0,0,Pt,W),jt=new en(0,0,Pt,W);let he=!1;const de=new Uu;let ve=!1,Pe=!1;const Se=new Qe,He=new q,on=new en,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function $e(){return F===null?J:1}let Q=i;function nn(I,Z){return e.getContext(I,Z)}let Ee,$,C,at,ht,vt,Ct,Nt,yt,Mt,Ht,Qt,Gt,It,Jt,se,fe,nt,Ft,_t,Bt,Vt,bt;try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vu}`),e.addEventListener("webglcontextlost",We,!1),e.addEventListener("webglcontextrestored",Fe,!1),e.addEventListener("webglcontextcreationerror",Dn,!1),Q===null){const Z="webgl2";if(Q=nn(Z,I),Q===null)throw nn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Fe,!1),e.removeEventListener("webglcontextcreationerror",Dn,!1),ze("WebGLRenderer: "+I.message),I}function ne(){Ee=new Bx(Q),Ee.init(),Bt=new LM(Q,Ee),$=new Rx(Q,Ee,t,Bt),C=new CM(Q,Ee),$.reversedDepthBuffer&&u&&C.buffers.depth.setReversed(!0),G=Q.createFramebuffer(),H=Q.createFramebuffer(),U=Q.createFramebuffer(),at=new Gx(Q),ht=new pM,vt=new RM(Q,Ee,C,ht,$,Bt,at),Ct=new kx(S),Nt=new $v(Q),Vt=new Ax(Q,Nt),yt=new zx(Q,Nt,at,Vt),Mt=new $x(Q,yt,Nt,Vt,at),nt=new Vx(Q,$,vt),Jt=new Lx(ht),Ht=new fM(S,Ct,Ee,$,Vt,Jt),Qt=new OM(S,ht),Gt=new gM,It=new bM(Ee),fe=new Tx(S,Ct,C,Mt,g,l),se=new AM(S,Mt,$),bt=new FM(Q,at,$,C),Ft=new Cx(Q,Ee,at),_t=new Hx(Q,Ee,at),at.programs=Ht.programs,S.capabilities=$,S.extensions=Ee,S.properties=ht,S.renderLists=Gt,S.shadowMap=se,S.state=C,S.info=at}_!==li&&(x=new Xx(_,e.width,e.height,a,s,o));const te=new NM(S,Q);this.xr=te,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const I=Ee.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Ee.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(Pt,W,!1))},this.getSize=function(I){return I.set(Pt,W)},this.setSize=function(I,Z,pt=!0){if(te.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=I,W=Z,e.width=Math.floor(I*J),e.height=Math.floor(Z*J),pt===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(Pt*J,W*J).floor()},this.setDrawingBufferSize=function(I,Z,pt){Pt=I,W=Z,J=pt,e.width=Math.floor(I*pt),e.height=Math.floor(Z*pt),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(_===li){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,Z,pt,ct){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,Z,pt,ct),C.viewport(P.copy(ut).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(jt)},this.setScissor=function(I,Z,pt,ct){I.isVector4?jt.set(I.x,I.y,I.z,I.w):jt.set(I,Z,pt,ct),C.scissor(Y.copy(jt).multiplyScalar(J).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(I){C.setScissorTest(he=I)},this.setOpaqueSort=function(I){Lt=I},this.setTransparentSort=function(I){qt=I},this.getClearColor=function(I){return I.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,pt=!0){let ct=0;if(I){let lt=!1;if(F!==null){const R=F.texture.format;lt=p.has(R)}if(lt){const R=F.texture.type,X=m.has(R),tt=fe.getClearColor(),st=fe.getClearAlpha(),dt=tt.r,xt=tt.g,gt=tt.b;X?(b[0]=dt,b[1]=xt,b[2]=gt,b[3]=st,Q.clearBufferuiv(Q.COLOR,0,b)):(T[0]=dt,T[1]=xt,T[2]=gt,T[3]=st,Q.clearBufferiv(Q.COLOR,0,T))}else ct|=Q.COLOR_BUFFER_BIT}Z&&(ct|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ct|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&Q.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Fe,!1),e.removeEventListener("webglcontextcreationerror",Dn,!1),fe.dispose(),Gt.dispose(),It.dispose(),ht.dispose(),Ct.dispose(),Mt.dispose(),Vt.dispose(),bt.dispose(),Ht.dispose(),te.dispose(),te.removeEventListener("sessionstart",ti),te.removeEventListener("sessionend",wn),Sn.stop()};function We(I){I.preventDefault(),ml("WebGLRenderer: Context Lost."),k=!0}function Fe(){ml("WebGLRenderer: Context Restored."),k=!1;const I=at.autoReset,Z=se.enabled,pt=se.autoUpdate,ct=se.needsUpdate,lt=se.type;ne(),at.autoReset=I,se.enabled=Z,se.autoUpdate=pt,se.needsUpdate=ct,se.type=lt}function Dn(I){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function dn(I){const Z=I.target;Z.removeEventListener("dispose",dn),lo(Z)}function lo(I){Ii(I),ht.remove(I)}function Ii(I){const Z=ht.get(I).programs;Z!==void 0&&(Z.forEach(function(pt){Ht.releaseProgram(pt)}),I.isShaderMaterial&&Ht.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,pt,ct,lt,R){Z===null&&(Z=sn);const X=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,tt=uo(I,Z,pt,ct,lt);C.setMaterial(ct,X);let st=pt.index,dt=1;if(ct.wireframe===!0){if(st=yt.getWireframeAttribute(pt),st===void 0)return;dt=2}const xt=pt.drawRange,gt=pt.attributes.position;let ft=xt.start*dt,wt=(xt.start+xt.count)*dt;R!==null&&(ft=Math.max(ft,R.start*dt),wt=Math.min(wt,(R.start+R.count)*dt)),st!==null?(ft=Math.max(ft,0),wt=Math.min(wt,st.count)):gt!=null&&(ft=Math.max(ft,0),wt=Math.min(wt,gt.count));const Xt=wt-ft;if(Xt<0||Xt===1/0)return;Vt.setup(lt,ct,tt,pt,st);let Ot,kt=Ft;if(st!==null&&(Ot=Nt.get(st),kt=_t,kt.setIndex(Ot)),lt.isMesh)ct.wireframe===!0?(C.setLineWidth(ct.wireframeLinewidth*$e()),kt.setMode(Q.LINES)):kt.setMode(Q.TRIANGLES);else if(lt.isLine){let pe=ct.linewidth;pe===void 0&&(pe=1),C.setLineWidth(pe*$e()),lt.isLineSegments?kt.setMode(Q.LINES):lt.isLineLoop?kt.setMode(Q.LINE_LOOP):kt.setMode(Q.LINE_STRIP)}else lt.isPoints?kt.setMode(Q.POINTS):lt.isSprite&&kt.setMode(Q.TRIANGLES);if(lt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))kt.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const pe=lt._multiDrawStarts,Rt=lt._multiDrawCounts,Te=lt._multiDrawCount,re=st?Nt.get(st).bytesPerElement:1,Ne=ht.get(ct).currentProgram.getUniforms();for(let be=0;be<Te;be++)Ne.setValue(Q,"_gl_DrawID",be),kt.render(pe[be]/re,Rt[be])}else if(lt.isInstancedMesh)kt.renderInstances(ft,Xt,lt.count);else if(pt.isInstancedBufferGeometry){const pe=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Rt=Math.min(pt.instanceCount,pe);kt.renderInstances(ft,Xt,Rt)}else kt.render(ft,Xt)};function Mi(I,Z,pt,ct){O!==null&&I.isNodeMaterial&&O.setObject(ct,I),ve===!0&&Jt.setState(I,pt,!1),I.transparent===!0&&I.side===_i&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Ui(I,Z,ct),I.side=to,I.needsUpdate=!0,Ui(I,Z,ct),I.side=_i):Ui(I,Z,ct)}this.compile=function(I,Z,pt=null){pt===null&&(pt=I),O!==null&&O.renderStart(I,Z,pt),L=It.get(pt),L.init(Z),E.push(L),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(L.pushLight(lt),lt.castShadow&&L.pushShadow(lt))}),I!==pt&&I.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(L.pushLight(lt),lt.castShadow&&L.pushShadow(lt))}),L.setupLights(),O!==null&&O.updateLights(L.state.lightsArray),Pe=this.localClippingEnabled,ve=Jt.init(this.clippingPlanes,Pe),ve===!0&&Jt.setGlobalState(this.clippingPlanes,Z),O!==null&&se.render(L.state.shadowsArray,pt,Z);const ct=new Set;return I.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const R=lt.material;if(R)if(Array.isArray(R))for(let X=0;X<R.length;X++){const tt=R[X];Mi(tt,pt,Z,lt),ct.add(tt)}else Mi(R,pt,Z,lt),ct.add(R)}),L=E.pop(),O!==null&&O.renderEnd(),ct},this.compileAsync=function(I,Z,pt=null){const ct=this.compile(I,Z,pt);return new Promise(lt=>{function R(){if(ct.forEach(function(X){const st=ht.get(X).currentProgram;(st===void 0||st.isReady())&&ct.delete(X)}),ct.size===0){lt(I);return}setTimeout(R,10)}Ee.get("KHR_parallel_shader_compile")!==null?R():setTimeout(R,10)})};let Qn=null;function di(I){Qn&&Qn(I)}function ti(){Sn.stop()}function wn(){Sn.start()}const Sn=new h0;Sn.setAnimationLoop(di),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(I){Qn=I,te.setAnimationLoop(I),I===null?Sn.stop():Sn.start()},te.addEventListener("sessionstart",ti),te.addEventListener("sessionend",wn),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(I,Z);const pt=te.enabled===!0&&te.isPresenting===!0,ct=x!==null&&(F===null||pt)&&x.begin(S,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(Z),Z=te.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,Z,F),L=It.get(I,E.length),L.init(Z),L.state.textureUnits=vt.getTextureUnits(),E.push(L),Se.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),de.setFromProjectionMatrix(Se,Yi,Z.reversedDepth),Pe=this.localClippingEnabled,ve=Jt.init(this.clippingPlanes,Pe),w=Gt.get(I,z.length),w.init(),z.push(w),te.enabled===!0&&te.isPresenting===!0){const X=S.xr.getDepthSensingMesh();X!==null&&ui(X,Z,-1/0,S.sortObjects)}ui(I,Z,0,S.sortObjects),w.finish(),O!==null&&O.updateLights(L.state.lightsArray),S.sortObjects===!0&&w.sort(Lt,qt),_e=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,_e&&fe.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ve===!0&&Jt.beginShadows();const lt=L.state.shadowsArray;if(se.render(lt,I,Z),ve===!0&&Jt.endShadows(),(ct&&x.hasRenderPass())===!1){const X=w.opaque,tt=w.transmissive;if(L.setupLights(),Z.isArrayCamera){const st=Z.cameras;if(tt.length>0)for(let dt=0,xt=st.length;dt<xt;dt++){const gt=st[dt];Is(X,tt,I,gt)}_e&&fe.render(I);for(let dt=0,xt=st.length;dt<xt;dt++){const gt=st[dt];Ni(w,I,gt,gt.viewport)}}else tt.length>0&&Is(X,tt,I,Z),_e&&fe.render(I),Ni(w,I,Z)}F!==null&&A===0&&(vt.updateMultisampleRenderTarget(F),vt.updateRenderTargetMipmap(F)),ct&&x.end(S),I.isScene===!0&&I.onAfterRender(S,I,Z),Vt.resetDefaultState(),y=-1,D=null,E.pop(),E.length>0?(L=E[E.length-1],vt.setTextureUnits(L.state.textureUnits),ve===!0&&Jt.setGlobalState(S.clippingPlanes,L.state.camera)):L=null,z.pop(),z.length>0?w=z[z.length-1]:w=null,O!==null&&O.renderEnd()};function ui(I,Z,pt,ct){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLightProbeGrid)L.pushLightProbeGrid(I);else if(I.isLight)L.pushLight(I),I.castShadow&&L.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(de)){ct&&on.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);const X=Mt.update(I),tt=I.material;tt.visible&&w.push(I,X,tt,pt,on.z,null,Z)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(de))){const X=Mt.update(I),tt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),on.copy(I.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),on.copy(X.boundingSphere.center)),on.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(tt)){const st=X.groups;for(let dt=0,xt=st.length;dt<xt;dt++){const gt=st[dt],ft=tt[gt.materialIndex];ft&&ft.visible&&w.push(I,X,ft,pt,on.z,gt,Z)}}else tt.visible&&w.push(I,X,tt,pt,on.z,null,Z)}}const R=I.children;for(let X=0,tt=R.length;X<tt;X++)ui(R[X],Z,pt,ct)}function Ni(I,Z,pt,ct){const{opaque:lt,transmissive:R,transparent:X}=I;L.setupLightsView(pt),ve===!0&&Jt.setGlobalState(S.clippingPlanes,pt),ct&&C.viewport(P.copy(ct)),lt.length>0&&bi(lt,Z,pt),R.length>0&&bi(R,Z,pt),X.length>0&&bi(X,Z,pt),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Is(I,Z,pt,ct){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ct.id]===void 0){const ft=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ct.id]=new Pn(1,1,{generateMipmaps:!0,type:ft?Hn:li,minFilter:Zs,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}const R=L.state.transmissionRenderTarget[ct.id],X=ct.viewport||P;R.setSize(X.z*S.transmissionResolutionScale,X.w*S.transmissionResolutionScale);const tt=S.getRenderTarget(),st=S.getActiveCubeFace(),dt=S.getActiveMipmapLevel();S.setRenderTarget(R),S.getClearColor(rt),St=S.getClearAlpha(),St<1&&S.setClearColor(16777215,.5),S.clear(),_e&&fe.render(pt);const xt=S.toneMapping;S.toneMapping=ji;const gt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),L.setupLightsView(ct),ve===!0&&Jt.setGlobalState(S.clippingPlanes,ct),bi(I,pt,ct),vt.updateMultisampleRenderTarget(R),vt.updateRenderTargetMipmap(R),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let wt=0,Xt=Z.length;wt<Xt;wt++){const Ot=Z[wt],{object:kt,geometry:pe,material:Rt,group:Te}=Ot;if(Rt.side===_i&&kt.layers.test(ct.layers)){const re=Rt.side;Rt.side=Jn,Rt.needsUpdate=!0,ts(kt,pt,ct,pe,Rt,Te),Rt.side=re,Rt.needsUpdate=!0,ft=!0}}ft===!0&&(vt.updateMultisampleRenderTarget(R),vt.updateRenderTargetMipmap(R))}S.setRenderTarget(tt,st,dt),S.setClearColor(rt,St),gt!==void 0&&(ct.viewport=gt),S.toneMapping=xt}function bi(I,Z,pt){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let lt=0,R=I.length;lt<R;lt++){const X=I[lt],{object:tt,geometry:st,group:dt}=X;let xt=X.material;xt.allowOverride===!0&&ct!==null&&(xt=ct),tt.layers.test(pt.layers)&&ts(tt,Z,pt,st,xt,dt)}}function ts(I,Z,pt,ct,lt,R){O!==null&&lt.isNodeMaterial&&O.setObject(I,lt),I.onBeforeRender(S,Z,pt,ct,lt,R),I.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),lt.onBeforeRender(S,Z,pt,ct,I,R),lt.transparent===!0&&lt.side===_i&&lt.forceSinglePass===!1?(lt.side=Jn,lt.needsUpdate=!0,S.renderBufferDirect(pt,Z,ct,lt,I,R),lt.side=to,lt.needsUpdate=!0,S.renderBufferDirect(pt,Z,ct,lt,I,R),lt.side=_i):S.renderBufferDirect(pt,Z,ct,lt,I,R),I.onAfterRender(S,Z,pt,ct,lt,R)}function Ui(I,Z,pt){Z.isScene!==!0&&(Z=sn);const ct=ht.get(I),lt=L.state.lights,R=L.state.shadowsArray,X=lt.state.version,tt=Ht.getParameters(I,lt.state,R,Z,pt,L.state.lightProbeGridArray),st=Ht.getProgramCacheKey(tt);let dt=ct.programs;ct.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,ct.fog=Z.fog;const xt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ct.envMap=Ct.get(I.envMap||ct.environment,xt),ct.envMapRotation=ct.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,dt===void 0&&(I.addEventListener("dispose",dn),dt=new Map,ct.programs=dt);let gt=dt.get(st);if(gt!==void 0){if(ct.currentProgram===gt&&ct.lightsStateVersion===X)return Ns(I,tt),gt}else tt.uniforms=Ht.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,pt,tt),I.onBeforeCompile(tt,S),gt=Ht.acquireProgram(tt,st),dt.set(st,gt),ct.uniforms=tt.uniforms;const ft=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ft.clippingPlanes=Jt.uniform),Ns(I,tt),ct.needsLights=In(I),ct.lightsStateVersion=X,ct.needsLights&&(ft.ambientLightColor.value=lt.state.ambient,ft.lightProbe.value=lt.state.probe,ft.sunLights.value=lt.state.sun,ft.sunLightShadows.value=lt.state.sunShadow,ft.directionalLights.value=lt.state.directional,ft.directionalLightShadows.value=lt.state.directionalShadow,ft.spotLights.value=lt.state.spot,ft.spotLightShadows.value=lt.state.spotShadow,ft.rectAreaLights.value=lt.state.rectArea,ft.ltc_1.value=lt.state.rectAreaLTC1,ft.ltc_2.value=lt.state.rectAreaLTC2,ft.pointLights.value=lt.state.point,ft.pointLightShadows.value=lt.state.pointShadow,ft.hemisphereLights.value=lt.state.hemi,ft.sunShadowMatrix.value=lt.state.sunShadowMatrix,ft.sunShadowCascade.value=lt.state.sunShadowCascade,ft.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,ft.spotLightMatrix.value=lt.state.spotLightMatrix,ft.spotLightMap.value=lt.state.spotLightMap,ft.pointShadowMatrix.value=lt.state.pointShadowMatrix),ct.lightProbeGrid=L.state.lightProbeGridArray.length>0,ct.currentProgram=gt,ct.uniformsList=null,gt}function co(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=il.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Ns(I,Z){const pt=ht.get(I);pt.outputColorSpace=Z.outputColorSpace,pt.batching=Z.batching,pt.batchingColor=Z.batchingColor,pt.instancing=Z.instancing,pt.instancingColor=Z.instancingColor,pt.instancingMorph=Z.instancingMorph,pt.skinning=Z.skinning,pt.morphTargets=Z.morphTargets,pt.morphNormals=Z.morphNormals,pt.morphColors=Z.morphColors,pt.morphTargetsCount=Z.morphTargetsCount,pt.numClippingPlanes=Z.numClippingPlanes,pt.numIntersection=Z.numClipIntersection,pt.vertexAlphas=Z.vertexAlphas,pt.vertexTangents=Z.vertexTangents,pt.toneMapping=Z.toneMapping}function tr(I,Z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;M.setFromMatrixPosition(Z.matrixWorld);for(let pt=0,ct=I.length;pt<ct;pt++){const lt=I[pt];if(lt.texture!==null&&lt.boundingBox.containsPoint(M))return lt}return null}function uo(I,Z,pt,ct,lt){Z.isScene!==!0&&(Z=sn),vt.resetTextureUnits();const R=Z.fog,X=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?Z.environment:null,tt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Oe.workingColorSpace,st=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,dt=Ct.get(ct.envMap||X,st),xt=ct.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,gt=!!pt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ft=!!pt.morphAttributes.position,wt=!!pt.morphAttributes.normal,Xt=!!pt.morphAttributes.color;let Ot=ji;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ot=S.toneMapping);const kt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,pe=kt!==void 0?kt.length:0,Rt=ht.get(ct),Te=L.state.lights;if(ve===!0&&(Pe===!0||I!==D)){const le=I===D&&ct.id===y;Jt.setState(ct,I,le)}let re=!1;ct.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Te.state.version||Rt.outputColorSpace!==tt||lt.isBatchedMesh&&Rt.batching===!1||!lt.isBatchedMesh&&Rt.batching===!0||lt.isBatchedMesh&&Rt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Rt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Rt.instancing===!1||!lt.isInstancedMesh&&Rt.instancing===!0||lt.isSkinnedMesh&&Rt.skinning===!1||!lt.isSkinnedMesh&&Rt.skinning===!0||lt.isInstancedMesh&&Rt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Rt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Rt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Rt.instancingMorph===!1&&lt.morphTexture!==null||Rt.envMap!==dt||ct.fog===!0&&Rt.fog!==R||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Jt.numPlanes||Rt.numIntersection!==Jt.numIntersection)||Rt.vertexAlphas!==xt||Rt.vertexTangents!==gt||Rt.morphTargets!==ft||Rt.morphNormals!==wt||Rt.morphColors!==Xt||Rt.toneMapping!==Ot||Rt.morphTargetsCount!==pe||!!Rt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(re=!0):(re=!0,Rt.__version=ct.version);let Ne=Rt.currentProgram;re===!0&&(Ne=Ui(ct,Z,lt),O&&ct.isNodeMaterial&&O.onUpdateProgram(ct,Ne,Rt));let be=!1,Dt=!1,Ye=!1;const me=Ne.getUniforms(),De=Rt.uniforms;if(C.useProgram(Ne.program)&&(be=!0,Dt=!0,Ye=!0),ct.id!==y&&(y=ct.id,Dt=!0),Rt.needsLights){const le=tr(L.state.lightProbeGridArray,lt);Rt.lightProbeGrid!==le&&(Rt.lightProbeGrid=le,Dt=!0)}if(be||D!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),me.setValue(Q,"projectionMatrix",I.projectionMatrix),me.setValue(Q,"viewMatrix",I.matrixWorldInverse);const ye=me.map.cameraPosition;ye!==void 0&&ye.setValue(Q,He.setFromMatrixPosition(I.matrixWorld)),$.logarithmicDepthBuffer&&me.setValue(Q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&me.setValue(Q,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,Dt=!0,Ye=!0)}if(Rt.needsLights&&(Te.state.sunShadowMap.length>0&&me.setValue(Q,"sunShadowMap",Te.state.sunShadowMap,vt),Te.state.directionalShadowMap.length>0&&me.setValue(Q,"directionalShadowMap",Te.state.directionalShadowMap,vt),Te.state.spotShadowMap.length>0&&me.setValue(Q,"spotShadowMap",Te.state.spotShadowMap,vt),Te.state.pointShadowMap.length>0&&me.setValue(Q,"pointShadowMap",Te.state.pointShadowMap,vt)),lt.isSkinnedMesh){me.setOptional(Q,lt,"bindMatrix"),me.setOptional(Q,lt,"bindMatrixInverse");const le=lt.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),me.setValue(Q,"boneTexture",le.boneTexture,vt))}lt.isBatchedMesh&&(me.setOptional(Q,lt,"batchingTexture"),me.setValue(Q,"batchingTexture",lt._matricesTexture,vt),me.setOptional(Q,lt,"batchingIdTexture"),me.setValue(Q,"batchingIdTexture",lt._indirectTexture,vt),me.setOptional(Q,lt,"batchingColorTexture"),lt._colorsTexture!==null&&me.setValue(Q,"batchingColorTexture",lt._colorsTexture,vt));const oe=pt.morphAttributes;if((oe.position!==void 0||oe.normal!==void 0||oe.color!==void 0)&&nt.update(lt,pt,Ne),(Dt||Rt.receiveShadow!==lt.receiveShadow)&&(Rt.receiveShadow=lt.receiveShadow,me.setValue(Q,"receiveShadow",lt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&Z.environment!==null&&(De.envMapIntensity.value=Z.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=BM()),Dt){if(me.setValue(Q,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&Tt(De,Ye),R&&ct.fog===!0&&Qt.refreshFogUniforms(De,R),Qt.refreshMaterialUniforms(De,ct,J,W,L.state.transmissionRenderTarget[I.id]),Rt.needsLights&&Rt.lightProbeGrid){const le=Rt.lightProbeGrid;De.probesSH.value=le.texture,De.probesMin.value.copy(le.boundingBox.min),De.probesMax.value.copy(le.boundingBox.max),De.probesResolution.value.copy(le.resolution)}il.upload(Q,co(Rt),De,vt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(il.upload(Q,co(Rt),De,vt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&me.setValue(Q,"center",lt.center),me.setValue(Q,"modelViewMatrix",lt.modelViewMatrix),me.setValue(Q,"normalMatrix",lt.normalMatrix),me.setValue(Q,"modelMatrix",lt.matrixWorld),ct.uniformsGroups!==void 0){const le=ct.uniformsGroups;for(let ye=0,Ut=le.length;ye<Ut;ye++){const ce=le[ye];bt.update(ce,Ne),bt.bind(ce,Ne)}}return Ne}function Tt(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.sunLights.needsUpdate=Z,I.sunLightShadows.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function In(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,Z,pt){const ct=ht.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),ht.get(I.texture).__webglTexture=Z,ht.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:pt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){const pt=ht.get(I);pt.__webglFramebuffer=Z,pt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,pt=0){F=I,B=Z,A=pt;let ct=null,lt=!1,R=!1;if(I){const tt=ht.get(I);if(tt.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(Q.FRAMEBUFFER,tt.__webglFramebuffer),P.copy(I.viewport),Y.copy(I.scissor),et=I.scissorTest,C.viewport(P),C.scissor(Y),C.setScissorTest(et),y=-1;return}else if(tt.__webglFramebuffer===void 0)vt.setupRenderTarget(I);else if(tt.__hasExternalTextures)vt.rebindTextures(I,ht.get(I.texture).__webglTexture,ht.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const xt=I.depthTexture;if(tt.__boundDepthTexture!==xt){if(xt!==null&&ht.has(xt)&&(I.width!==xt.image.width||I.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(I)}}const st=I.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(R=!0);const dt=ht.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(dt[Z])?ct=dt[Z][pt]:ct=dt[Z],lt=!0):I.samples>0&&vt.useMultisampledRTT(I)===!1?ct=ht.get(I).__webglMultisampledFramebuffer:Array.isArray(dt)?ct=dt[pt]:ct=dt,P.copy(I.viewport),Y.copy(I.scissor),et=I.scissorTest}else P.copy(ut).multiplyScalar(J).floor(),Y.copy(jt).multiplyScalar(J).floor(),et=he;if(pt!==0&&(ct=G),C.bindFramebuffer(Q.FRAMEBUFFER,ct)&&C.drawBuffers(I,ct),C.viewport(P),C.scissor(Y),C.setScissorTest(et),lt){const tt=ht.get(I.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,tt.__webglTexture,pt)}else if(R){const tt=Z;for(let st=0;st<I.textures.length;st++){const dt=ht.get(I.textures[st]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+st,dt.__webglTexture,pt,tt)}}else if(I!==null&&pt!==0){const tt=ht.get(I.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,tt.__webglTexture,pt)}y=-1};function ys(I){const Z=ht.get(I);return(Z.__readFormat!==I.format||Z.__readType!==I.type)&&(Z.__readFormat=I.format,Z.__readType=I.type,Z.__formatReadable=$.textureFormatReadable(I.format),Z.__typeReadable=$.textureTypeReadable(I.type)),Z}this.readRenderTargetPixels=function(I,Z,pt,ct,lt,R,X,tt=0){if(!(I&&I.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&X!==void 0&&(st=st[X]),st){C.bindFramebuffer(Q.FRAMEBUFFER,st);try{const dt=I.textures[tt],xt=dt.format,gt=dt.type;I.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+tt);const ft=ys(dt);if(ft.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ct&&pt>=0&&pt<=I.height-lt&&Q.readPixels(Z,pt,ct,lt,Bt.convert(xt),Bt.convert(gt),R)}finally{const dt=F!==null?ht.get(F).__webglFramebuffer:null;C.bindFramebuffer(Q.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,pt,ct,lt,R,X,tt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&X!==void 0&&(st=st[X]),st)if(Z>=0&&Z<=I.width-ct&&pt>=0&&pt<=I.height-lt){C.bindFramebuffer(Q.FRAMEBUFFER,st);const dt=I.textures[tt],xt=dt.format,gt=dt.type;I.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+tt);const ft=ys(dt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,wt),Q.bufferData(Q.PIXEL_PACK_BUFFER,R.byteLength,Q.STREAM_READ),Q.readPixels(Z,pt,ct,lt,Bt.convert(xt),Bt.convert(gt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Xt=F!==null?ht.get(F).__webglFramebuffer:null;C.bindFramebuffer(Q.FRAMEBUFFER,Xt);const Ot=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Rg(Q,Ot,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,wt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,R),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(wt),Q.deleteSync(Ot),R}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,pt=0){const ct=Math.pow(2,-pt),lt=Math.floor(I.image.width*ct),R=Math.floor(I.image.height*ct),X=Z!==null?Z.x:0,tt=Z!==null?Z.y:0;vt.setTexture2D(I,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,pt,0,0,X,tt,lt,R),C.unbindTexture()},this.copyTextureToTexture=function(I,Z,pt=null,ct=null,lt=0,R=0){let X,tt,st,dt,xt,gt,ft,wt,Xt;const Ot=I.isCompressedTexture?I.mipmaps[R]:I.image;if(pt!==null)X=pt.max.x-pt.min.x,tt=pt.max.y-pt.min.y,st=pt.isBox3?pt.max.z-pt.min.z:1,dt=pt.min.x,xt=pt.min.y,gt=pt.isBox3?pt.min.z:0;else{const De=Math.pow(2,-lt);X=Math.floor(Ot.width*De),tt=Math.floor(Ot.height*De),I.isDataArrayTexture?st=Ot.depth:I.isData3DTexture?st=Math.floor(Ot.depth*De):st=1,dt=0,xt=0,gt=0}ct!==null?(ft=ct.x,wt=ct.y,Xt=ct.z):(ft=0,wt=0,Xt=0);const kt=Bt.convert(Z.format),pe=Bt.convert(Z.type);let Rt;Z.isData3DTexture?(vt.setTexture3D(Z,0),Rt=Q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(vt.setTexture2DArray(Z,0),Rt=Q.TEXTURE_2D_ARRAY):(vt.setTexture2D(Z,0),Rt=Q.TEXTURE_2D),C.activeTexture(Q.TEXTURE0),C.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(Q.UNPACK_ALIGNMENT,Z.unpackAlignment);const Te=C.getParameter(Q.UNPACK_ROW_LENGTH),re=C.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ne=C.getParameter(Q.UNPACK_SKIP_PIXELS),be=C.getParameter(Q.UNPACK_SKIP_ROWS),Dt=C.getParameter(Q.UNPACK_SKIP_IMAGES);C.pixelStorei(Q.UNPACK_ROW_LENGTH,Ot.width),C.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ot.height),C.pixelStorei(Q.UNPACK_SKIP_PIXELS,dt),C.pixelStorei(Q.UNPACK_SKIP_ROWS,xt),C.pixelStorei(Q.UNPACK_SKIP_IMAGES,gt);const Ye=I.isDataArrayTexture||I.isData3DTexture,me=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){const De=ht.get(I),oe=ht.get(Z),le=ht.get(De.__renderTarget),ye=ht.get(oe.__renderTarget);C.bindFramebuffer(Q.READ_FRAMEBUFFER,le.__webglFramebuffer),C.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ut=0;Ut<st;Ut++)Ye&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ht.get(I).__webglTexture,lt,gt+Ut),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ht.get(Z).__webglTexture,R,Xt+Ut)),Q.blitFramebuffer(dt,xt,X,tt,ft,wt,X,tt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);C.bindFramebuffer(Q.READ_FRAMEBUFFER,null),C.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(lt!==0||I.isRenderTargetTexture||ht.has(I)){const De=ht.get(I),oe=ht.get(Z);C.bindFramebuffer(Q.READ_FRAMEBUFFER,H),C.bindFramebuffer(Q.DRAW_FRAMEBUFFER,U);for(let le=0;le<st;le++)Ye?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,De.__webglTexture,lt,gt+le):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,De.__webglTexture,lt),me?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,oe.__webglTexture,R,Xt+le):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,oe.__webglTexture,R),lt!==0?Q.blitFramebuffer(dt,xt,X,tt,ft,wt,X,tt,Q.COLOR_BUFFER_BIT,Q.NEAREST):me?Q.copyTexSubImage3D(Rt,R,ft,wt,Xt+le,dt,xt,X,tt):Q.copyTexSubImage2D(Rt,R,ft,wt,dt,xt,X,tt);C.bindFramebuffer(Q.READ_FRAMEBUFFER,null),C.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else me?I.isDataTexture||I.isData3DTexture?Q.texSubImage3D(Rt,R,ft,wt,Xt,X,tt,st,kt,pe,Ot.data):Z.isCompressedArrayTexture?Q.compressedTexSubImage3D(Rt,R,ft,wt,Xt,X,tt,st,kt,Ot.data):Q.texSubImage3D(Rt,R,ft,wt,Xt,X,tt,st,kt,pe,Ot):I.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,R,ft,wt,X,tt,kt,pe,Ot.data):I.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,R,ft,wt,Ot.width,Ot.height,kt,Ot.data):Q.texSubImage2D(Q.TEXTURE_2D,R,ft,wt,X,tt,kt,pe,Ot);C.pixelStorei(Q.UNPACK_ROW_LENGTH,Te),C.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,re),C.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ne),C.pixelStorei(Q.UNPACK_SKIP_ROWS,be),C.pixelStorei(Q.UNPACK_SKIP_IMAGES,Dt),R===0&&Z.generateMipmaps&&Q.generateMipmap(Rt),C.unbindTexture()},this.initRenderTarget=function(I){ht.get(I).__webglFramebuffer===void 0&&vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?vt.setTextureCube(I,0):I.isData3DTexture?vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?vt.setTexture2DArray(I,0):vt.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){B=0,A=0,F=null,C.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}}const HM=30,GM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function VM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Qi(n);return i.colorSpace=pn,i}function $M(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ie;r.name="weather",n.add(r);const a=()=>{},l=VM(),c=[],d=7;for(let y=0;y<d;y++){const D=new qo({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),P=new Vr(D);P.raycast=a,P.renderOrder=2;const Y=e*(.26+.14*(y*37%10)/10);P.scale.set(Y,Y*.5,1),P.userData={a:y/d*Math.PI*2+y%2*.3,r:e*(.62+.12*(y%3)),h:4.6+y%3*.9,rank:y*3%d},P.visible=!1,r.add(P),c.push(P)}const h=900,u=new Float32Array(h*6),f=new Float32Array(h*3);for(let y=0;y<h;y++)f[y*3]=Math.random(),f[y*3+1]=Math.random(),f[y*3+2]=Math.random();const g=new an;g.setAttribute("position",new zn(u,3).setUsage(pl));const _=new i0({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new vv(g,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let m=null;function b(){if(m||!o)return;const y=document.createElement("canvas");y.className="rain-flat",o.insertBefore(y,o.firstChild?.nextSibling||null),m={cvs:y,ctx:y.getContext("2d"),raf:0,last:0,drops:[]};for(let P=0;P<140;P++)m.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const D=P=>{if(m.raf=requestAnimationFrame(D),P-m.last<1e3/24)return;const Y=Math.min(.1,(P-(m.last||P))/1e3);m.last=P;const{cvs:et,ctx:rt}=m,St=Math.min(1.5,window.devicePixelRatio||1),Pt=et.clientWidth,W=et.clientHeight;(et.width!==Math.round(Pt*St)||et.height!==Math.round(W*St))&&(et.width=Math.round(Pt*St),et.height=Math.round(W*St)),rt.setTransform(St,0,0,St,0,0),rt.clearRect(0,0,Pt,W);const J=(M.snow||0)>(M.rain||0),Lt=Math.min(1,Math.max(M.rain||0,M.snow||0)),qt=Math.round(m.drops.length*Lt),ut=S*.25;rt.strokeStyle=J?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*L})`,rt.fillStyle="rgba(255,255,255,0.85)",rt.lineWidth=1,rt.beginPath();for(let jt=0;jt<qt;jt++){const he=m.drops[jt];he.y+=Y*(J?.08:1.1)*he.s,he.x+=Y*ut*(J?.3:1),he.y>1&&(he.y-=1,he.x=Math.random()),he.x>1?he.x-=1:he.x<0&&(he.x+=1);const de=he.x*Pt+(J?Math.sin(P/700+jt)*6:0),ve=he.y*W;J?(rt.moveTo(de+1.6,ve),rt.arc(de,ve,1.6*he.s,0,Math.PI*2)):(rt.moveTo(de,ve),rt.lineTo(de-ut*14,ve-16*he.s))}J?rt.fill():rt.stroke()};m.raf=requestAnimationFrame(D)}function T(){m&&(cancelAnimationFrame(m.raf),m.cvs.remove(),m=null)}let M={clouds:0},w=0,L=1,z=0,E=6,x=3,S=.15,k=0,O=0,G=0,H=3;const U=e*.62;function B(y){const D=M.rain||0,P=M.snow||0,Y=Math.round(h*Math.min(1,Math.max(D,P)));g.setDrawRange(0,Y*2);const et=P>D?1.4:9,rt=P>D?.06:.32;for(let St=0;St<Y;St++){const Pt=St*3,W=t.x-U+f[Pt]*U*2,J=t.z-U+f[Pt+2]*U*2,Lt=W>i.minX&&W<i.maxX&&J>i.minZ&&J<i.maxZ,qt=E-(Lt?x:z);f[Pt+1]=(f[Pt+1]+y*et/qt)%1;const ut=f[Pt+1],jt=P>D?Math.sin(O*1.3+St)*.12:0,he=W+S*ut*.6+jt,de=J+k*ut*.6,ve=E-ut*qt,Pe=St*6;u[Pe]=he,u[Pe+1]=ve,u[Pe+2]=de,u[Pe+3]=he-S*rt*.6,u[Pe+4]=ve+rt,u[Pe+5]=de-k*rt*.6}g.attributes.position.needsUpdate=!0,_.color.set(P>D?16777215:11454719),_.opacity=(P>D?.85:.38)*(.6+.4*L)}function A(){const y=new Yt("#5d6679").lerp(new Yt(M.rain||M.storm?"#c9ced8":"#ffffff"),L);c.forEach(D=>{const P=D.userData.rank<Math.round(w*d)?1:0;D.material.opacity=P*(.42+.3*L)*Math.min(1,w*1.6),D.material.color.copy(y),G>0&&D.material.color.lerp(new Yt("#ffffff"),G),D.visible=D.material.opacity>.01})}function F(){for(const y of c){const{a:D,r:P,h:Y}=y.userData;y.position.set(t.x+Math.cos(D)*P,z+Y,t.z+Math.sin(D)*P)}}return{root:r,set(y){M={clouds:0,...y?GM[y.condition]||{}:{}};const D=Number(y?.windBearing),P=Math.min(1.2,(Number(y?.windSpeed)||10)/30);if(Number.isFinite(D)){const Y=(D+180)*Math.PI/180;S=Math.sin(Y)*P,k=-Math.cos(Y)*P}this.refresh(),F(),A()},refresh(){const y=!!(M.rain||M.snow);p.visible=y&&!s(),p.visible&&B(0),y&&s()?b():T()},place(y,D){z=y.elevation,x=z+(y.wallHeight||3)+.05,E=x+3.5,L=D,F(),A(),p.visible&&B(0)},get overcast(){return M.clouds||0},get flash(){return G},get animating(){return p.visible||!!M.storm||Math.abs(w-(M.clouds||0))>.01||G>0},update(y){O+=y;let D=!1;const P=M.clouds||0;if(Math.abs(w-P)>.01?(w+=(P-w)*(1-Math.exp(-y*1.5)),D=!0):w!==P&&(w=P,D=!0),w>0)for(const Y of c)Y.userData.a+=y*.012;return M.storm&&(H-=y,H<=0&&(G=1,H=4+Math.random()*8)),G>0&&(G=Math.max(0,G-y*3.2),D=!0),w>0&&(F(),A()),p.visible&&(B(y),D=!0),D},dispose(){T(),l.dispose(),g.dispose(),_.dispose(),c.forEach(y=>y.material.dispose()),r.parent?.remove(r)}}}const WM=new URL("media/acs-tv.jpg",document.baseURI).href;class Fl{constructor(){this.color=new Yt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new Rv().load(WM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let c=0;c<s.length;c+=4)o+=s[c],r+=s[c+1],a+=s[c+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,pn).multiplyScalar(2.2)}catch{}this.pending=!0,Fl.onReady?.()}),this.texture.colorSpace=pn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const XM=new Nl(-1,1,1,-1,0,1);class qM extends an{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const YM=new qM;class kl{constructor(t){this._mesh=new ae(YM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,XM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class KM extends Jo{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof vn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=io.clone(t.uniforms),this.material=new vn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new kl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class bf extends Jo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class ZM extends Jo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class jM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ie);this._width=i.width,this._height=i.height,e=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new KM(sl),this.copyPass.material.blending=Zi,this.timer=new Fv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bf!==void 0&&(r instanceof bf?i=!0:r instanceof ZM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class JM extends Jo{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const QM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ko extends Jo{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(o,r,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Pn(o,r,{type:Hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Pn(o,r,{type:Hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}const a=QM;this.highPassUniforms=io.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ie(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=io.clone(sl.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,premultipliedAlpha:!0,blending:cl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new kl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,c=a+l;s.push((r*a+(r+1)*l)/c),o.push(c)}return new vn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new vn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ko.BlurDirectionX=new ie(1,0);Ko.BlurDirectionY=new ie(0,1);const Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class t2 extends Jo{constructor(){super(),this.isOutputPass=!0,this.uniforms=io.clone(Na.uniforms),this.material=new l0({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_u?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fr=new q;function vi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;fr.copy(t),fr[i]=0,fr.normalize();const c=.5*r/(r+a),d=1-fr.angleTo(n)/l;return Math.sign(fr[e])===1?d*c:a/(r+a)+c+c*(1-d)}class Gu extends qn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,c=new q,d=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new q,p=.5/r;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=d.x*Math.sign(l.x)+c.x*o,h[m+1]=d.y*Math.sign(l.y)+c.y*o,h[m+2]=d.z*Math.sign(l.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[b+0]=vi(_,c,"z","y",o,i),f[b+1]=1-vi(_,c,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-vi(_,c,"z","y",o,i),f[b+1]=1-vi(_,c,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-vi(_,c,"x","z",o,t),f[b+1]=vi(_,c,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-vi(_,c,"x","z",o,t),f[b+1]=1-vi(_,c,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-vi(_,c,"x","y",o,t),f[b+1]=1-vi(_,c,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=vi(_,c,"x","y",o,t),f[b+1]=1-vi(_,c,"y","x",o,e);break}}static fromJSON(t){return new Gu(t.width,t.height,t.depth,t.segments,t.radius)}}const wf=new Map,Vu=new WeakSet,e2=n=>Vu.has(n);function it(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=wf.get(r);return a||(a=new yi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Yt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Vu.add(a),wf.set(r,a)),a}function j(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new Gu(n,t,e,2,o):new qn(n,t,e);return r.translate(0,t/2,0),new ae(r,i)}function ee(n,t,e,i,s=28){const o=new An(n,t,e,s);return o.translate(0,e/2,0),new ae(o,i)}function V(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Ps(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Sf=2.4;function Qo(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Qi(e);return i.wrapS=i.wrapT=kr,i.colorSpace=pn,i.anisotropy=8,i}function so(n,t){const e=new Yt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function Ef(n){return Qo(1024,(t,e)=>{const i=Ps(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=so(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){const d=r*o+i()*o;t.beginPath(),t.moveTo(a,d),t.lineTo(a+l,d+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Tf(n,t,e){return Qo(512,(i,s)=>{const o=Ps(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=so(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function n2(){return Qo(512,(n,t)=>{const e=Ps(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=so("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function i2(){return Qo(512,(n,t)=>{const e=Ps(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=so("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function s2(){return Qo(512,(n,t)=>{const e=Ps(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=so("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,c=r*s;for(n.beginPath(),n.moveTo(l,c);c<(r+1)*s;)l+=(e()-.5)*34,c+=10+e()*18,n.lineTo(l,c);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function o2(){return Qo(512,(n,t)=>{const e=Ps(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=so("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=so("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Af={marble:s2,carpet:o2,paving:n2,grass:i2,oak:()=>Ef("#c7a47c"),walnut:()=>Ef("#94705a"),tile:()=>Tf("#d5dade",4,"#aab0b8"),stone:()=>Tf("#a2a7ae",3,"#7c828b")},Ua=new Map;function r2(n){const t=Af[n]?n:"oak";return Ua.has(t)||(Ua.set(t,new yi({map:Af[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Vu.add(Ua.get(t))),Ua.get(t)}function a2(n,t){const e=new Di(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/Sf,i.getZ(r)/Sf);const o=new ae(e,r2(t));return o.receiveShadow=!0,o}const ko=.2,y0=.1,Cf=.14,Io=1e-4,Rf=.15,Lf=.05,l2=.28,pr=n=>Math.round(n*1e3);function c2(n){const t=new Map,e=(a,l)=>{const c=`${a}:${pr(l)}`;return t.has(c)||t.set(c,{axis:a,c:l,edges:[],openings:[]}),t.get(c)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],c=l?`x:${pr(a.from[1])}`:`z:${pr(a.from[0])}`,d=t.get(c);if(!d)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];d.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(d=>[pr(d.a),pr(d.b)]))].sort((d,h)=>d-h).map(d=>d/1e3),c=[];for(let d=0;d<l.length-1;d++){const h=(l[d]+l[d+1])/2,u=a.edges.filter(_=>_.a<h&&h<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:l[d],b:l[d+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=c[c.length-1];g&&Math.abs(g.b-f.a)<Io&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:c.push(f)}c.forEach((d,h)=>{d.freeA=!(c[h-1]&&Math.abs(c[h-1].b-d.a)<Io),d.freeB=!(c[h+1]&&Math.abs(c[h+1].a-d.b)<Io)}),i.push(...c)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?ko:y0)/2,r=(a,l)=>i.filter(c=>c.axis!==a.axis&&s(c)&&Math.abs(c.c-l)<Io&&c.a-Io<=a.c&&a.c<=c.b+Io);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function d2(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,c,d,h,u,f]of a){const g=u==="h"?c:l;let _=[[u==="h"?l:c,u==="h"?d:h]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:f<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[b,T]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,w])=>[[M,Math.min(w,b)],[Math.max(M,T),w]].filter(([L,z])=>z-L>1e-6))}for(const[p,m]of _)t.push(u==="h"?[p,g,m,g]:[g,p,g,m])}}return t}function u2(n,t=n.levels[0]){const e=new Ie,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===t.id),a=n.openings.filter(S=>S.level===t.id),{minX:l,minZ:c,maxX:d,maxZ:h}=t.bounds;if(t.elevation===0){const S=j(d-l+.7,.3,h-c+.7,it("#141927",{rough:.9}),{r:.12});V(S,(l+d)/2,-.305,(c+h)/2),S.receiveShadow=!0,e.add(S)}else{const S=it("#1d2232",{rough:.9});for(const k of r){const O=j(k.w+ko,ll-.01,k.d+ko,S,{r:0});V(O,k.x+k.w/2,-ll,k.z+k.d/2),O.receiveShadow=!0,e.add(O)}}for(const S of r){const k=a2(S,S.floor);k.userData={kind:"room",id:S.id},i.push(k),e.add(k)}const u=new ci({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:_i}),f=o+.06;for(const S of new Set(r.filter(k=>k.active===!1).map(k=>k.id))){const k=r.filter(O=>O.id===S);for(const O of k){const G=new ae(new Di(O.w,O.d),u);G.rotation.x=-Math.PI/2,G.position.set(O.x+O.w/2,f+.002,O.z+O.d/2),G.renderOrder=5,e.add(G)}for(const[O,G,H,U]of d2(k)){const B=Math.hypot(H-O,U-G),A=new ae(new Di(B,f),u);A.position.set((O+H)/2,f/2+.002,(G+U)/2),G===U?A.rotation.y=0:A.rotation.y=Math.PI/2,A.renderOrder=5,e.add(A)}}const g=it(t.wallColor||"#e7e3db",{rough:.95}),_=it("#262b3a",{rough:.8}),p=[g,g,_,g,g,g],m=new ci({colorWrite:!1,depthWrite:!1}),b=new yi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),T=it("#2c3142",{rough:.6}),M=(S,k,O,G,H,U,B=p,A=e)=>{const F=O-k,y=S.axis==="x"?new qn(F,H-G,U):new qn(U,H-G,F),D=new ae(y,B),P=(k+O)/2;return D.position.set(S.axis==="x"?P:S.c,(G+H)/2,S.axis==="x"?S.c:P),D.castShadow=D.receiveShadow=!0,A.add(D),D},w=new Map,L=(S,k)=>{const O=`${S},${k}`;if(!w.has(O)){const G={nx:S,nz:k,tall:new Ie,curb:new Ie,near:null,up:1};e.add(G.tall,G.curb),w.set(O,G)}return w.get(O)},z=r.filter(S=>!S.outdoor);for(const S of c2({roomParts:z,openings:a})){const k=S.kind==="exterior",O=k?ko:y0,G=S.a-S.extA,H=S.b+S.extB,U=S.opening?.type;let B=e;if(k&&U!=="open"){const F=(y,D)=>{const P=M(S,G,H,y,D,O+.02,m,e);P.receiveShadow=!1};U==="window"?(F(0,S.opening.sill),F(Math.min(S.opening.head,s),s+.05)):F(0,s+.05)}if(k){const F=L(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);U!=="door"&&M(S,G,H,0,Cf,O,p,F.curb),B=F.tall}if(U==="door"||U==="open")continue;const A=k?s:o;if(U==="window"&&k){const{sill:F,head:y}=S.opening;M(S,G,H,0,F,O,p,B),M(S,G,H,Math.min(y,s),s,O,p,B);const D=M(S,G,H,F,y,.03,b,B);D.castShadow=!1;const P=.05,Y=[[G,G+P,F,y],[H-P,H,F,y],[G,H,F,F+P],[G,H,y-P,y]];H-G>1.2&&Y.push([(G+H)/2-P/2,(G+H)/2+P/2,F,y]);for(const[et,rt,St,Pt]of Y)M(S,et,rt,St,Pt,.07,T,B);continue}U!=="window"&&(M(S,G,H,0,A,O,p,B),!k&&o<s&&(M(S,G,H,o,s,.04,m).receiveShadow=!1))}for(const S of z){const k=new ae(new qn(S.w+ko,.06,S.d+ko),m);k.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),k.castShadow=!0,e.add(k)}const E=Cf/s,x=S=>{const k=S.up===0;S.curb.visible=k,S.tall.visible=!k,S.tall.scale.y=E+(1-E)*S.up*S.up*(3-2*S.up)};return{group:e,floors:i,glass:b,view(S,k){for(const O of w.values()){const G=O.nx*S+O.nz*k;O.near===null?(O.near=G>Rf,O.up=O.near?0:1,x(O)):O.near=G>Rf+(O.near?-Lf:Lf)}},update(S){let k=!1,O=!1;for(const G of w.values()){const H=G.near?0:1;if(G.up===H)continue;const U=S/l2;G.up=H>G.up?Math.min(H,G.up+U):Math.max(H,G.up-U),x(G),G.up===H?O=!0:k=!0}return k?"moving":O?"stopped":null}}}const As="#a98459",No="#5a4334",ls="#eceae5",_n="#1b1c21",Uo="#9a9fa8",rn=(...n)=>{const t=new Ie;return t.add(...n.flat().filter(Boolean)),t};function ol(n,t=.75){return`#${new Yt(n).multiplyScalar(t).getHexString()}`}function Vi(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(V(ee(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function Pf(n,t,e,i){const s=it(e,{rough:1}),o=it(ol(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Vi(n,t,.1,it(_n,{rough:.5}),.08),V(j(n,.2,t,o,{r:.05}),0,.1,0),V(j(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const d of[-1,1])l.push(V(j(r,.36,t,o,{r:.08}),d*(n/2-r/2),.3,0));const c=a/i;for(let d=0;d<i;d++){const h=-a/2+c*(d+.5);l.push(V(j(c-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const u=V(j(c-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return rn(l)}function Oa(n=_n){const t=it(n,{rough:.7}),e=V(j(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,rn(...Vi(.42,.42,.44,t,.04,.015),V(j(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Df=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],If=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Nf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Fa({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=it(e||Df[t%Df.length],{rough:.85}),o=it(i,{rough:.85}),r=it(If[t%If.length],{rough:.7}),a=it(Nf[t%Nf.length],{rough:.9}),l=it("#141414",{rough:.6}),c=new ae(new Wi(.105,18,14),r),d=new ae(new Wi(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ie;return n==="sit"?(h.add(V(j(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),V(j(.3,.47,.12,o,{r:.04}),0,.02,.36),V(j(.3,.05,.22,l,{r:.02}),0,0,.42),V(j(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),V(j(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),V(j(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),V(j(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),V(j(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),V(j(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),c.position.set(0,.49+.8,-.05)):(h.add(V(j(.13,.82,.15,o,{r:.05}),-.085,.03,0),V(j(.13,.82,.15,o,{r:.05}),.085,.03,0),V(j(.14,.05,.26,l,{r:.02}),-.085,0,.04),V(j(.14,.05,.26,l,{r:.02}),.085,0,.04),V(j(.4,.6,.23,s,{r:.08}),0,.82,0),V(j(.085,.58,.1,s,{r:.04}),-.245,.84,0),V(j(.085,.58,.1,s,{r:.04}),.245,.84,0),V(j(.08,.08,.08,r,{r:.03}),0,1.4,0)),c.position.set(0,1.56,0)),d.position.copy(c.position).add(new q(0,.012,-.012)),h.add(c,d),h}function h2(n){return[V(j(n,.04,.65,it(As,{rough:.55}),{r:.012}),0,.72,0),...Vi(n,.65,.72,it(_n),.06,.02),V(j(.56,.34,.025,it(_n,{rough:.3}),{r:.008}),0,.86,-.18),V(j(.2,.1,.12,it(_n),{r:.008}),0,.76,-.18)]}function Gs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(V(j(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const M0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=rn(V(j(n[0],.016,n[1],it(t,{rough:1}),{r:.006}),0,0,0),V(j(n[0]-.24,.018,n[1]-.24,it(ol(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=Pf(n,.95,t,n>2?3:2),i=V(j(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return Pf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=it(As,{rough:.6});return rn(V(j(n,.04,.58,t,{r:.015}),0,.36,0),V(j(n-.16,.02,.44,it(_n,{rough:.5}),{r:.008}),0,.14,0),...Vi(n,.58,.36,it(_n,{rough:.5}),.07,.015),V(j(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),V(ee(.05,.04,.09,it(ls,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new yi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return rn(V(j(n,.36,.4,it(No,{rough:.6}),{r:.015}),0,.1,0),...Vi(n,.4,.1,it(_n),.08,.015),...Gs(n,.3,.13,.2,3,it(_n)),V(j(t+.03,e+.03,.035,it(_n,{rough:.4}),{r:.008}),0,.72,-.15),V(j(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),V(j(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return rn(V(j(n,.36,.4,it(No,{rough:.6}),{r:.015}),0,.1,0),...Vi(n,.4,.1,it(_n),.08,.015),...Gs(n,.3,.13,.2,3,it(_n)))},sideboard({width:n=1.6}){return rn(...Vi(n,.42,.16,it(_n),.07,.015),V(j(n,.6,.42,it(As,{rough:.6}),{r:.015}),0,.16,0),...Gs(n,.54,.19,.21,4,it(No)),V(ee(.07,.05,.26,it("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),V(j(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=it("#b48d63",{rough:.55}),s=rn(V(j(n,.05,.95,i,{r:.02}),0,.71,0),...Vi(n,.95,.71,it(_n,{rough:.5}),.1,.028),V(ee(.16,.1,.07,it(ls,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,c=r<o?o:t-o,d=Oa("#2b2e37");d.position.set(-n/2+n/c*(l+.5),0,a*(.95/2+.12)),d.rotation.y=a>0?Math.PI:0,s.add(d)}return s},island({width:n=2,stools:t=3}){const e=rn(V(j(n-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),V(j(n,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(rn(V(ee(.16,.16,.012,it(_n,{rough:.4})),s,0,.62),V(ee(.015,.015,.64,it(Uo,{rough:.3,metal:.8}),10),s,0,.62),V(ee(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=it("#e4e1da",{rough:.6}),i=it("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=rn(V(j(n,.86,.6,e,{r:.008}),0,0,0),...Gs(n,.78,.06,.3,s,i),V(j(n+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),V(j(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),V(j(.5,.012,.38,it(Uo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),V(ee(.015,.015,.24,it(Uo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(V(j(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Gs(n,.66,1.51,.05,s,i),V(j(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5});return rn(V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=it("#f1efea",{rough:1}),s=rn(V(j(n+.1,.26,2.1+.04,it(No,{rough:.7}),{r:.03}),0,.04,0),V(j(n+.16,1.02,.1,it(ol(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),V(j(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),V(j(n+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),V(j(n+.06,.05,.3,it(ol(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=V(j(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return rn(V(j(.46,.44,.4,it(As,{rough:.6}),{r:.015}),0,.06,0),...Vi(.46,.4,.06,it(_n),.06,.014),V(j(.4,.006,.005,it(No),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=rn(...Vi(n,.45,.1,it(_n),.06,.015),V(j(n,.74,.45,it(ls,{rough:.6}),{r:.015}),0,.1,0),V(ee(.09,.07,.18,it("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(V(j(n-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Ps(Math.round(n*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],i=rn(V(ee(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),V(ee(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),V(ee(.015,.02,n*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),c=t()*Math.PI*2,d=new ae(new Fu(.13+t()*.1,1),e[o%3]);d.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),d.scale.y=.75+t()*.3,i.add(d)}return i},vanity({width:n=1}){const t=new yi({color:"#b9c7dc",roughness:.12,metalness:.9});return rn(V(j(n,.62,.48,it(As,{rough:.6}),{r:.012}),0,.2,0),...Gs(n,.56,.23,.24,2,it(No)),V(j(n+.03,.04,.5,it(ls,{rough:.25}),{r:.012}),0,.82,0),V(ee(.19,.15,.1,it(ls,{rough:.2})),0,.86,.02),V(ee(.012,.012,.2,it(Uo,{rough:.2,metal:.9}),10),0,.86,-.18),V(j(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return rn(V(j(1.7,.56,.78,it(ls,{rough:.25}),{r:.1}),0,0,0),V(j(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),V(ee(.014,.014,.2,it(Uo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=it(ls,{rough:.25}),t=V(ee(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=V(ee(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,rn(V(j(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=Oa("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...h2(n),i];if(t){const o=Fa({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return rn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Fa({pose:n,look:t,shirt:e,pants:i}):rn(Oa("#2b2e37"),Fa({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return rn(V(j(n,t,.6,it(ls,{rough:.6}),{r:.015}),0,0,0),...Gs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),it("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Ps(Math.round(n*100+t*7)),i=it(As,{rough:.6}),s=rn(V(j(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(V(j(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(V(j(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let c=-n/2+.06;for(;c<n/2-.12;){const d=.03+e()*.04,h=.2+e()*.1;s.add(V(j(d,h,.2,it(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),c+d/2,l+.03,0)),c+=d+.004,e()<.12&&(c+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=it(ls,{rough:.45}),o=it(As,{rough:.5}),r=t/2,a=Oa("#2b2e37");return a.position.z=r-1,rn(V(j(n,1.08,.1,s,{r:.02}),0,0,r-.05),V(j(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),V(j(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),V(j(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),V(j(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),V(j(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),V(j(.5,.32,.025,it(_n,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[V(Fa({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=it("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return rn(V(j(n,e-.09,t,it("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),V(j(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),V(j(n*.7,.04,.16,it(Uo,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),V(j(n+.016,.09,t+.016,it("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=it("#d9d4cb",{rough:.9}),a=it(As,{rough:.6}),l=new Ie;for(let f=0;f<i;f++){const g=t/2-o*(f+.5);l.add(V(j(n,s*f+s-.03,o,r,{r:0}),0,0,g)),l.add(V(j(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const c=it(_n,{rough:.5}),d=Math.atan2(e,t),h=Math.hypot(e,t),u=V(j(.04,.04,h,c,{r:.015}),n/2-.03,e/2+.9,0);u.rotation.x=d,l.add(u);for(const f of[.1,.5,.9])l.add(V(j(.025,.9,.025,c,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},_l=Object.keys(M0);function f2(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function p2(n){const t=new Ie;for(const e of n){const i=M0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=xs.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const Tc=n=>n==null?[]:Array.isArray(n)?n:[n],Ac=n=>n.split(".")[1]||"",m2=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),g2={s:1,sec:1,min:60,h:3600};function Uf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function v2(n){const t=ke(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,c=Object.keys(i).filter(p=>p.startsWith("automation.")),d=await Promise.all(c.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let h=null;if(d.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,g=p=>Tc(p).map(f).filter(Boolean),_=(p,m)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of d){if(!m)continue;const b=Tc(m.actions??m.action).filter(T=>T&&T.enabled!==!1);for(const T of Tc(m.triggers??m.trigger)){if(!T||T.enabled===!1)continue;const M=T.trigger??T.platform;if(M==="state"&&String(T.to)==="on"||M==="device"&&T.type==="turned_on")for(const L of g(T.entity_id)){const z=b.findIndex(S=>_(S,L));if(z<0)continue;const E=Uf(T.for);let x=null;if(E)x={mode:"for",delay:E};else{const S=b.slice(0,z).filter(k=>k.delay!=null).reduce((k,O)=>k+(Uf(O.delay)??NaN),0);S>0&&(x={mode:"delay",delay:S})}x&&l.set(L,[...l.get(L)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const b=r(m),T=Ac(m),M=(S,k)=>b.find(O=>a(O)===S)||(i[k]?k:null),w={entity:m,autos:l.get(m)||[]},L=M("auto_off_at",`sensor.${T}_auto_off_at`);L&&(w.tplink={at:L,enabled:M("auto_off_enabled",`switch.${T}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${T}_turn_off_in`)});const z=b.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),E=(S,k)=>{let O=0;for(;O<S.length&&S[O]===k[O];)O++;return O},x=z.sort((S,k)=>E(Ac(k),T)-E(Ac(S),T))[0];x&&(w.countdown=x),(w.tplink||w.countdown||w.autos.length)&&e.set(p.id,w)}return e}function _2(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!m2(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),c=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(c)&&c>0?c*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],c=Number(l?.state)*(g2[l?.attributes?.unit_of_measurement]||1);if(c>0){const d=Date.parse(l.last_updated)+c*1e3,h=i.get(n.countdown),u=h&&h.since===s.last_changed?Math.max(h.total,c):c;i.set(n.countdown,{since:s.last_changed,total:u}),d>e&&o.push({ends:d,total:u,how:"Timer"})}}for(const l of n.autos){const c=t[l.automation];if(!c||c.state!=="on")continue;let d=null;if(l.mode==="for")d=Date.parse(s.last_changed)+l.delay*1e3;else if(c.attributes?.current>0){const h=Date.parse(c.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(d=h+l.delay*1e3)}d>e&&o.push({ends:d,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,c)=>l.ends-c.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function b0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function x2(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function Cc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function y2(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await v2(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),c=setInterval(()=>{const d=ke()?.states;if(!d||!s.size)return;const h=new Map;for(const[u,f]of s){const g=_2(f,d,Date.now(),o);g&&h.set(u,g)}e?.(h)},i);return()=>{r=!0,clearInterval(c),clearInterval(l)}}const ka=128,M2=.024;function b2(){const n=document.createElement("canvas");n.width=n.height=ka;const t=n.getContext("2d"),e=new Qi(n);e.colorSpace=pn;const i=new Vr(new qo({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(M2),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=b0(r.left),c=r.left<60,d=`${l}|${Math.round(a*240)}|${c}`;if(d===s)return!1;s=d;const h=ka/2;return t.clearRect(0,0,ka,ka),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=c?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const w0=1200,Wr=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Of={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},mr=[[2200,new Yt("#ff9438")],[3e3,new Yt("#ffbd7a")],[4200,new Yt("#ffe2c2")],[6500,new Yt("#dfe9ff")]];function w2(n,t=new Yt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<mr.length-1;i++){const[s,o]=mr[i],[r,a]=mr[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(mr[mr.length-1][1])}function rl(n,t=new Yt){return n.color?t.set(n.color):w2(n.temp,t)}const cs="#23262e";function Ce(){return new yi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Oo(n,t){const e=new d0(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function fn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Il(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const S2={ceiling(n,t){const e=n.y??t-.14;return{parts:[V(ee(.012,.012,t-e-.05,it(cs),8),0,e+.05,0)],glow:[V(ee(.27,.27,.055,Ce(),40),0,e,0)],lights:[Oo(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new ae(new Wi(.17,32,20),Ce());return i.position.set(0,e,0),{parts:[V(ee(.006,.006,t-e-.15,it(cs),6),0,e+.15,0),V(ee(.04,.05,.05,it(cs,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Oo(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>V(ee(.055,.045,.1,Ce(),20),s,e-.05,0));return{parts:[V(j(.95,.03,.05,it(cs,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Oo(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=ee(.14,.19,.3,Ce(),32);return{parts:[V(ee(.15,.16,.025,it(cs,{rough:.4,metal:.5})),0,0,0),V(ee(.011,.011,1.3,it(cs,{rough:.4,metal:.5}),8),0,.02,0)],glow:[V(t,0,1.28,0)],lights:[fn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[V(ee(.065,.075,.02,it(cs,{rough:.4,metal:.5})),0,t,0),V(ee(.01,.01,.18,it(cs,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[V(ee(.085,.125,.17,Ce(),28),0,t+.18,0)],lights:[fn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(fn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[V(j(e,.022,.022,Ce(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=it("#c9a25a",{rough:.28,metal:.85}),s=Ce(),o=[V(ee(.008,.008,t-e-.12,i,8),0,e+.12,0),V(ee(.07,.03,.06,i,20),0,t-.06,0),V(new ae(new Wi(.075,24,16),i),0,e+.05,0),V(ee(.02,.05,.12,i,16),0,e-.1,0)],r=new ae(new Ti(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(V(r,0,e-.02,0));const a=[],l=6;for(let c=0;c<l;c++){const d=c/l*Math.PI*2,h=Math.cos(d)*.4,u=Math.sin(d)*.4,f=j(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-d,o.push(V(f,0,e+.03,0)),o.push(V(ee(.028,.02,.05,i,14),h,e+.03,u));const g=new ae(new Wi(.038,16,12),s);g.scale.y=1.35,a.push(V(g,h,e+.12,u))}for(let c=0;c<12;c++){const d=(c+.5)/12*Math.PI*2,h=new ae(new ku(.022),s);h.scale.y=1.8,a.push(V(h,Math.cos(d)*.4,e-.09,Math.sin(d)*.4))}return{parts:o,glow:a,lights:[fn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=it("#b8925a",{rough:.35,metal:.75});return{parts:[V(j(.07,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[V(ee(.05,.05,.2,Ce(),24),0,t-.1,.2)],lights:[fn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),fn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(fn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[V(j(e,.045,.04,it("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[V(j(e-.02,.014,.012,Ce(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=it("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[V(j(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let d=0;d<o;d++){const h=-i/2+i/o*(d+.5);r.push(V(ee(.008,.008,.05,s,8),h,e-.085,0)),r.push(V(ee(.035,.04,.12,s,18),h,e-.2,0)),a.push(V(ee(.03,.03,.006,Ce(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),c=[];for(let d=0;d<l;d++){const h=-i/2+i/l*(d+.5),u=Oo((n.intensity??18)/l,e-.22);u.position.x=h,u.target.position.x=h,d>0&&(u.castShadow=!1,u.userData.canShadow=!1),c.push(u)}return{parts:r,glow:a,lights:c,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(fn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[V(j(i,.02,.07,it("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[V(j(i-.02,.008,.05,Ce(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(fn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[V(j(i,.1,.035,it("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),V(j(i,.02,.16,it("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[V(j(i-.04,.012,.012,Ce(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=it("#2b2e33",{rough:.55,metal:.35});return{parts:[V(ee(.05,.06,.5,e,20),0,t,0),V(ee(.075,.075,.025,e,24),0,t+.58,0)],glow:[V(ee(.052,.052,.08,Ce(),20),0,t+.5,0)],lights:[fn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[V(ee(.065,.065,.012,it("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[V(ee(.047,.047,.006,Ce(),24),0,e-.017,0)],lights:[Oo(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=it("#b8925a",{rough:.3,metal:.8}),s=j(.02,.02,.14,i,{r:.006});return{parts:[V(j(.06,.08,.015,i,{r:.006}),0,t-.04,.11),V(s,0,t-.01,.18),V(j(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[V(j(e-.04,.006,.03,Ce(),{r:.002}),0,t-.021,.255)],lights:[fn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[V(j(.12,.07,.015,it("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[V(j(.09,.012,.01,Ce(),{r:.003}),0,t-.026,.118)],lights:[fn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[V(ee(.075,.075,.012,it("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[V(ee(.055,.055,.014,Ce(),24),0,t+.001,0)],lights:[fn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=it("#1f2125",{rough:.5,metal:.4}),i=ee(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[V(j(.06,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.03,.1,e,{r:.006}),0,t+.02,.16),V(j(.17,.02,.17,e,{r:.004}),0,t-.3,.27),V(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>V(j(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[V(j(.13,.22,.13,Ce(),{r:.01}),0,t-.27,.27)],lights:[fn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=it("#1d1f24",{rough:.5}),s=[V(ee(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Ce(),a=[0,.18,.08,.26,.12];return a.forEach((l,c)=>{const d=c/a.length*Math.PI*2,h=c===0?0:.17,u=Math.cos(d)*h,f=Math.sin(d)*h,g=e+.15-l;s.push(V(ee(.004,.004,t-g-.07,i,6),u,g+.07,f)),o.push(V(new ae(new Wi(.075,24,16),r),u,g,f))}),{parts:s,glow:o,lights:[fn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new ae(new Ti(i,.022,12,96),Ce());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(V(ee(.003,.003,t-e,it("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[V(s,0,e,0)],lights:[fn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=it("#2a2c30",{rough:.45,metal:.5}),i=new Ie;i.add(V(j(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(V(j(.2,.13,.01,Ce(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Oo(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[V(j(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=it("#eceef0",{rough:.35}),i=it("#18191d",{rough:.6}),s=new ae(new Ti(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ae(new Ti(.045,.008,8,40),Ce());return{parts:[V(j(.24,.36,.1,e,{r:.03}),0,t-.18,.16),V(j(.19,.3,.004,i,{r:.02}),0,t-.15,.211),V(s,.17,t-.06,.16),V(j(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[V(o,0,t+.02,.215)],lights:[fn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return A2(n);const t=it(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=it("#1b2633",{rough:.08,metal:.4}),i=it("#141518",{rough:.8}),s=it("#b9bdc3",{rough:.3,metal:.85}),o=[V(j(1.86,.5,4.6,t,{r:.16}),0,.2,0),V(j(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),V(j(1.5,.06,2,t,{r:.03}),0,1.11,-.3),V(j(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),V(j(1.66,.12,.04,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),V(j(1.66,.06,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const c of[-1,1]){const d=ee(.34,.34,.24,i,28);d.geometry.translate(0,-.12,0),d.rotation.z=Math.PI/2,o.push(V(d,l*.82,.34,c*1.45));const h=ee(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(V(h,l*.95,.34,c*1.45))}o.push(V(j(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=j(.02,.09,.14,Ce(),{r:.01}),a=j(1.2,.015,.02,Ce(),{r:.006});return{parts:o,glow:[V(r,-.935,.66,-1.5),V(a,0,.74,.7)],lights:[fn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=it(n.color||"#d8cbb8",{rough:.95}),o=ee(.014,.014,e+.2,it("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=c=>{const d=new Ie,h=8,u=e/2/h;for(let f=0;f<h;f++){const g=(f+.5)*u*-c;d.add(V(j(u*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return d.position.x=c*e/2,d.userData.anim=!0,d},a=r(-1),l=r(1);return{parts:[V(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:c=>{const d=1-.82*c;a.scale.x=d,l.scale.x=d},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=it("#e6e4df",{rough:.5}),o=it("#d9d7d1",{rough:.55}),r=.06,a=n.outside===!1?.2:-.2,l=n.outside===!1?.21:-.21,c=Math.max(1,Math.round(i/r)),d=new Ie;d.position.set(0,e-.18,a),d.userData.anim=!0;for(let f=0;f<c;f++)d.add(V(j(t,r-.008,.02,o,{r:.006}),0,-(f+1)*r,0));const h=new Ie;h.add(V(j(t,.035,.03,s,{r:.008}),0,0,0)),h.position.set(0,e-.18-i-.035,a),h.userData.anim=!0;const u=new Ie;return u.add(d,h),{parts:[V(j(t+.08,.18,.22,s,{r:.02}),0,e-.18,l),V(j(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,a),V(j(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,a),u],glow:[],lights:[],cover:f=>{const g=Math.max(1e-4,1-f);d.scale.y=g,h.position.y=e-.18-c*r*g-.035},hit:[t+.2,i+.2,.9,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[V(j(.085,.125,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[V(j(.032,.062,.014,Ce(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=it("#3a3d44",{rough:.6});return{parts:[V(j(.075,.12,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),V(j(.03,.028,.004,e,{r:.003}),0,t+.014,.118),V(j(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[V(j(.012,.012,.006,Ce(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=it("#9aa0a8",{rough:.35,metal:.7}),s=new Ie;for(let o=0;o<4;o++){const r=V(j(.62,.012,.13,it("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ie;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[V(ee(.012,.012,t-e-.12,i,8),0,e+.12,0),V(ee(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[V(new ae(new Wi(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ce()),0,e+.04,0)],lights:n.hasLight===!1?[]:[fn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=it("#1c1e22",{rough:.55}),o=it("#2c3036",{rough:.45,metal:.3}),r=(_,p,m,b,T)=>{const M=new ae(_,p);return M.position.set(m,b,T),M},a=(_,p,m,b=o)=>r(new Ti(_,p,6,48),b,0,e,m),l=r(new An(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=_i;const c=_=>Array.from({length:8},(p,m)=>{const b=r(new An(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=m*Math.PI/8,b}),d=r(new An(.065,.075,.07,28),s,0,e,-.085);d.rotation.x=Math.PI/2;const h=r(new An(.035,.035,.008,24),it("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const u=new Ie;for(let _=0;_<3;_++){const p=new Ie;p.add(V(j(.12,.075,.006,it("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,e,.012);const f=_=>V(j(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),g=_=>{const p=r(new An(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[V(j(.38,.035,.2,s,{r:.016}),0,t,-.01),V(ee(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),l,d,h,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...c(.055),a(i,.008,-.055),a(.11,.003,-.055),...c(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=it(cs,{rough:.5,metal:.3}),e=new Ie;for(let i=0;i<3;i++){const s=new Ie;s.add(V(j(.16,.06,.01,it("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[V(ee(.16,.18,.03,t,24),0,0,0),V(ee(.015,.015,.97,t,8),0,.03,0),V(ee(.07,.07,.12,t,20),0,1,0),V(new ae(new Ti(.2,.008,6,40),t),0,1.05,.09),e],glow:[V(j(.02,.02,.01,Ce()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new yi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Fl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[V(j(e+.03,e*.58,.04,it("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[V(j(.3,.02,.18,it("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),V(j(.06,.03,.03,it("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[V(j(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[fn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[V(j(e,.065,.12,it("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),V(j(e-.04,.045,.004,it("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[V(j(.05,.008,.004,Ce(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=it("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[V(ee(.11,.12,.02,e,20),0,0,0),V(ee(.012,.012,t-.1,e,8),0,.02,0)],V(j(.14,.2,.13,e,{r:.015}),0,t-.1,0),V(ee(.045,.045,.006,it("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),V(ee(.018,.018,.006,it("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[V(j(.012,.012,.004,Ce()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Ff(n,"#9cc8ff")},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5}),t=it("#70747c",{metal:.7,rough:.3});return{parts:[V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[V(j(.06,.02,.006,Ce(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Ff(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[V(j(.07,.05,.025,it("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[V(j(.012,.012,.004,Ce(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=it("#eef0f2",{rough:.45}),t=new ae(new Ll(.5,40),new yi({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[V(ee(.045,.05,.024,n),0,0,0),t],glow:[V(ee(.012,.012,.004,Ce(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=it("#eceef0",{rough:.4}),i=it("#b9bec6",{rough:.6});return{parts:[V(j(.1,.13,.045,e,{r:.012}),0,t-.065,.13),V(j(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[V(j(.016,.016,.006,Ce(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[V(j(.11,.11,.03,it("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),V(j(.075,.045,.003,it("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[V(j(.06,.012,.004,Ce(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=it(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=it("#c8a050",{rough:.28,metal:.9}),r=it(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(m,b,T,M=20)=>{const w=new ae(new An(m,m,b,M),T);return w.rotation.z=Math.PI/2,w},l=a(.03,.9,s);l.position.set(0,t,i);const c=a(.07,.16,o,24);c.position.set(0,t,i);const d=a(.05,.04,o,6);d.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const u=new ae(new An(.018,.018,.07,12),o);u.position.set(0,t+.1,i);const f=new Ie;f.position.set(0,t+.14,i);const g=new ae(new An(.036,.036,.035,20),r),_=j(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=j(.12,.045,.075,it("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(g,_,p),f.userData.anim=!0,{parts:[l,d,h,c,u,f],glow:[V(ee(.014,.014,.006,Ce(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:m=>{f.rotation.y=-(1-m)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=n.outside?-1:1,i=it("#e9ebee",{rough:.45}),s=it("#2b2e35",{rough:.7}),o=Ce();return{parts:[V(j(.34,.38,.12,i,{r:.04}),0,t-.19,e*.17),V(j(.24,.15,.012,s,{r:.012}),0,t-.15,e*.232)],glow:[V(j(.28,.09,.08,o,{r:.03}),0,t+.09,e*.18)],lights:[],hit:[.7,.7,.8,t],strobe:!0}},bike(){const n=it("#2b3038",{rough:.35,metal:.6}),t=it("#15171b",{rough:.8}),e=it("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,z,E=.022,x=n)=>{const S=new q(0,L[0],L[1]),k=new q(0,z[0],z[1]),O=new ae(new An(E,E,S.distanceTo(k),12),x);return O.position.copy(S).add(k).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new q(0,1,0),k.clone().sub(S).normalize()),O},a=L=>{const z=[],E=new ae(new Ti(i,.03,10,48),t),x=new ae(new Ti(i-.035,.011,8,48),e);for(const k of[E,x])k.rotation.y=Math.PI/2,k.position.set(0,s,L),z.push(k);for(let k=0;k<8;k++){const O=new ae(new An(.003,.003,(i-.04)*2,4),e);O.rotation.x=k*Math.PI/8,O.position.set(0,s,L),z.push(O)}const S=new ae(new An(.03,.03,.1,16),e);return S.rotation.z=Math.PI/2,S.position.set(0,s,L),z.push(S),z},l=[.3,-.05],c=[.8,-.2],d=[.9,.4],h=[.7,.46],u=new ae(new An(.075,.075,.07,24),it("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-o);const f=new ae(new An(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);g.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],m=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new ae(new qn(.09,.4,.085),it("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const T=new ae(new qn(.094,.16,.012),Ce());T.rotation.x=_,T.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=V(j(.15,.05,.26,t,{r:.02}),0,.93,-.28),w=new ae(new An(.014,.014,.62,12),t);return w.rotation.z=Math.PI/2,w.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),u,f,g,b,M,w,r(l,h,.03),r(l,c,.024),r(c,d,.022),r(h,d,.03),r(l,[s,-o],.015),r([c[0]-.03,c[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(c,[.93,-.25],.014,e),r(d,[1.02,.34],.016)],glow:[T],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[V(j(t,t,t,it("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[V(j(.03,.03,.006,Ce()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Ff(n,t){const o=it("#eef0f2",{rough:.45}),r=it("#b9bec7",{rough:.25,metal:.8}),a=it("#2a2e36",{rough:.5}),l=new Ie,c=new yi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),d=V(new ae(new Ll(.14,32),c),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=V(j(.025,.1,.01,it("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Ie;g.add(f),g.rotation.z=u*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const h=new ae(new Ti(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[V(j(.6,.85,.6,o,{r:.03}),0,0,0),V(j(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),V(ee(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[d,V(j(.03,.012,.006,Ce(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let gr=null;function E2(){if(gr)return gr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),gr=new Qi(n),gr.userData.shared=!0,gr}const kf=new Yt,Ba={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class T2{constructor(t,e){this.cfg=t,this.id=t.id;const i=S2[t.type](t,e);this.group=new Ie,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=xs.degToRad(t.rot||0),this.model=new Ie,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Vr(new qo({map:E2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Ba[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Ba[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Ba[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Ba[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ae(new qn(s,o,r),new ci),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Yt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=w0,t={...t,value:o,on:o!=null,color:Of[Wr(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,rl(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Of[Wr(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=b2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(kf.set("#5b6b93")),s.color.copy(kf.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function A2(n){const t=it(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=it("#141c26",{rough:.06,metal:.45}),i=it("#121316",{rough:.85}),s=it("#2a2c31",{rough:.6}),o=it("#c3c7cd",{rough:.28,metal:.85}),r=[V(j(1.96,.2,4.7,s,{r:.06}),0,.26,0),V(j(1.94,.62,4.74,t,{r:.12}),0,.42,0),V(j(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),V(j(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),V(j(1.86,.05,1.55,t,{r:.03}),0,1,1.55),V(j(1.86,.08,.05,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),V(j(1.3,.22,.04,i,{r:.03}),0,.6,2.37),V(j(1.8,.07,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const c of[-1,1]){r.push(V(j(.04,.04,2.4,o,{r:.015}),c*.78,1.66,-.32)),r.push(V(j(.1,.08,.22,t,{r:.02}),c*1.02,1.08,.95));for(const d of[-1,1]){const h=ee(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(V(h,c*.86,.4,d*1.5));const u=ee(.27,.27,.02,o,22);u.geometry.translate(0,-.01,0),u.rotation.z=Math.PI/2,r.push(V(u,c*1.01,.4,d*1.5)),r.push(V(j(.06,.12,1.02,s,{r:.03}),c*.99,.78,d*1.5))}}const a=j(.02,.09,.14,Ce(),{r:.01}),l=j(1.4,.015,.02,Ce(),{r:.006});return{parts:r,glow:[V(a,-.985,.9,-1.6),V(l,0,1.04,.85)],lights:[fn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Bf=new Pi,za=new q;class S0 extends Nv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ue(t,3)),this.setAttribute("uv",new Ue(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Vd(e,6,1);return this.setAttribute("instanceStart",new Ki(i,3,0)),this.setAttribute("instanceEnd",new Ki(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Vd(e,6,1);return this.setAttribute("instanceColorStart",new Ki(i,3,0)),this.setAttribute("instanceColorEnd",new Ki(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new yv(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Bf.setFromBufferAttribute(e),this.boundingBox.union(Bf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)za.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(za)),za.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(za));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Wt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ie},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:io.merge([Wt.common,Wt.fog,Wt.line]),vertexShader:`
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
		`};class E0 extends vn{constructor(t){super({type:"LineMaterial",uniforms:io.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Rc=new en,zf=new q,Hf=new q,En=new en,Tn=new en,Hi=new en,Lc=new q,Pc=new Qe,Cn=new Gv,Gf=new q,Ha=new Pi,Ga=new ao,Gi=new en;let Xi,Js;function Vf(n,t,e){return Gi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Gi.multiplyScalar(1/Gi.w),Gi.x=Js/e.width,Gi.y=Js/e.height,Gi.applyMatrix4(n.projectionMatrixInverse),Gi.multiplyScalar(1/Gi.w),Math.abs(Math.max(Gi.x,Gi.y))}function C2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Cn.start.fromBufferAttribute(s,a),Cn.end.fromBufferAttribute(o,a),Cn.applyMatrix4(e);const c=new q,d=new q;Xi.distanceSqToSegment(Cn.start,Cn.end,d,c),d.distanceTo(c)<Js*.5&&t.push({point:d,pointOnLine:c,distance:Xi.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function R2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),h=-t.near;Xi.at(1,Hi),Hi.w=1,Hi.applyMatrix4(t.matrixWorldInverse),Hi.applyMatrix4(i),Hi.multiplyScalar(1/Hi.w),Hi.x*=o.x/2,Hi.y*=o.y/2,Hi.z=0,Lc.copy(Hi),Pc.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,f=d;u<f;u++){if(En.fromBufferAttribute(l,u),Tn.fromBufferAttribute(c,u),En.w=1,Tn.w=1,En.applyMatrix4(Pc),Tn.applyMatrix4(Pc),En.z>h&&Tn.z>h)continue;if(En.z>h){const T=En.z-Tn.z,M=(En.z-h)/T;En.lerp(Tn,M)}else if(Tn.z>h){const T=Tn.z-En.z,M=(Tn.z-h)/T;Tn.lerp(En,M)}En.applyMatrix4(i),Tn.applyMatrix4(i),En.multiplyScalar(1/En.w),Tn.multiplyScalar(1/Tn.w),En.x*=o.x/2,En.y*=o.y/2,Tn.x*=o.x/2,Tn.y*=o.y/2,Cn.start.copy(En),Cn.start.z=0,Cn.end.copy(Tn),Cn.end.z=0;const _=Cn.closestPointToPointParameter(Lc,!0);Cn.at(_,Gf);const p=xs.lerp(En.z,Tn.z,_),m=p>=-1&&p<=1,b=Lc.distanceTo(Gf)<Js*.5;if(m&&b){Cn.start.fromBufferAttribute(l,u),Cn.end.fromBufferAttribute(c,u),Cn.start.applyMatrix4(r),Cn.end.applyMatrix4(r);const T=new q,M=new q;Xi.distanceSqToSegment(Cn.start,Cn.end,M,T),e.push({point:M,pointOnLine:T,distance:Xi.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class $f extends ae{constructor(t=new S0,e=new E0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)zf.fromBufferAttribute(e,r),Hf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+zf.distanceTo(Hf);const o=new Vd(s,2,1);return t.setAttribute("instanceDistanceStart",new Ki(o,1,0)),t.setAttribute("instanceDistanceEnd",new Ki(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Xi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Js=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Ga.copy(a.boundingSphere).applyMatrix4(r);let c;if(i)c=Js*.5;else{const h=Math.max(s.near,Ga.distanceToPoint(Xi.origin));c=Vf(s,h,l.resolution)}if(Ga.radius+=c,Xi.intersectsSphere(Ga)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ha.copy(a.boundingBox).applyMatrix4(r);let d;if(i)d=Js*.5;else{const h=Math.max(s.near,Ha.distanceToPoint(Xi.origin));d=Vf(s,h,l.resolution)}Ha.expandByScalar(d),Xi.intersectsBox(Ha)!==!1&&(i?C2(this,e):R2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Rc),this.material.uniforms.resolution.value.set(Rc.z,Rc.w))}}const Wn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Dc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},L2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},T0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Va=72,P2=2.5,Wf=.02;class D2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=T0[t.wall];const e=new Ie;e.position.z=.1+.105;const i=it("#f3f4f6",{rough:.35});this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=j(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ie,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Qi(this.canvas),this.tex.colorSpace=pn;const s=it("#fbfbfc",{rough:.18}),o=it("#d9dce1",{rough:.5}),r=[];for(let c=0;c<7;c++)r.push(V(j(.84,.004,.008,o,{r:0}),0,.145,-.075+c*.022));this.screen=new ae(new Di(.1,.0375),new ci({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(V(j(.94,.29,.21,i,{r:.05}),0,-.145,0),V(j(.9,.2,.012,s,{r:.006}),0,-.075,.104),V(j(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),V(j(.94,.006,.012,it("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,V(j(.115,.05,.004,it("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),V(this.screen,.3,.005,.1135),V(j(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Il(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new S0;if(l.setPositions(new Float32Array(Va*6)),l.setColors(new Float32Array(Va*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(pl),this.flowCol.setUsage(pl),this.flow=new $f(l,new E0({linewidth:2.4,vertexColors:!0,blending:cl,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Wf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let c=1;c<4;c++){const d=new Ie;d.rotation.y=c*Math.PI/2;const h=new $f(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,d.add(h),this.group.add(d),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Wf-(t.y+this.flow.position.y),this.seeds=Array.from({length:Va},(c,d)=>({phase:d*.618034%1,u:d*.381966%1*2-1,speed:.8+d*.7548%1*.5,wobble:d*2.399%(Math.PI*2)})),this.hit=new ae(new qn(1.2,.6,.6),new ci),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Yt(Wn.cool),this.goalColor=this.color.clone(),this.speed=Dc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=it("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(V(j(.64,.035,.64,s,{r:.012}),0,-.035,0),V(j(.38,.004,.38,o,{r:.004}),0,-.038,0),V(this.screen,.2,-.039,.2),V(j(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=j(.46,.006,.05,r,{r:.004}),c=new Ie;c.rotation.y=a*Math.PI/2,c.add(V(l,0,-.04,.25)),e.add(c)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(V(j(1.2,.02,.16,s,{r:.006}),0,-.02,0),V(j(1.12,.004,.1,r,{r:.002}),0,-.022,0),V(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(V(j(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(V(j(.52,1.76,.3,i,{r:.05}),0,0,0),V(j(.48,1.3,.012,s,{r:.01}),0,.08,.15),V(j(.42,.2,.012,r,{r:.01}),0,1.42,.152),V(this.screen,0,1.2,.158),V(j(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Yt(Wn[t.mode]||Wn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Wn[t.mode]||Wn.cool),this.speed=Dc[t.fan]??Dc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:L2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=xs.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=xs.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,c=(d,h,u,f)=>{const g=P2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+d.wobble+h*5)*.035*h,m=-s*g-.35*h*h,b=Math.max(0,this.floorY-m);u[f]=d.u*(_+b*.5)+p,u[f+1]=m+b,u[f+2]=o*g+b*.6};for(let d=0;d<Va;d++){const h=this.seeds[d],u=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,u-.085);c(h,u,t.array,d*6),c(h,f,t.array,d*6+3);const g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[d*6]=r*g,e.array[d*6+1]=a*g,e.array[d*6+2]=l*g,e.array[d*6+3]=r*g*.1,e.array[d*6+4]=a*g*.1,e.array[d*6+5]=l*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class I2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=T0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Qi(this.canvas),this.tex.colorSpace=pn;const e=new Ie;e.position.z=.11,this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(V(j(.11,.14,.022,it("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),V(new ae(new Di(.084,.105),new ci({map:this.tex,toneMapped:!1})),0,.008,.0125),V(j(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Il(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ae(new qn(.45,.45,.4),new ci),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Yt(Wn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Yt(Wn[t.mode]||Wn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Wn[t.mode]||Wn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const N2=n=>n.type==="thermostat"?new I2(n):new D2(n),xl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],On=.04,U2=1/0,O2=.45,Xf=.6;function qf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const c=l*t;let d=0;for(let h=0;h<=i&&h<t;h++)d+=o[c+h];for(let h=0;h<t;h++)r[c+h]=d/s,h+i+1<t&&(d+=o[c+h+i+1]),h-i>=0&&(d-=o[c+h-i])}for(let l=0;l<t;l++){let c=0;for(let d=0;d<=i&&d<e;d++)c+=r[d*t+l];for(let d=0;d<e;d++)o[d*t+l]=c/s,d+i+1<e&&(c+=r[(d+i+1)*t+l]),d-i>=0&&(c-=r[(d-i)*t+l])}}return o}const Yf=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function F2(n,t,e){const i=new Ie,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,c=Math.max(1,Math.ceil((a-o)/On)),d=Math.max(1,Math.ceil((l-r)/On)),h=n.roomParts.filter(w=>w.level===e.id),u=[...new Set(h.map(w=>w.id))],f=new Int16Array(c*d).fill(-1);for(const w of h){const L=u.indexOf(w.id),z=Math.max(0,Math.floor((w.x-o)/On)),E=Math.min(c,Math.ceil((w.x+w.w-o)/On)),x=Math.max(0,Math.floor((w.z-r)/On)),S=Math.min(d,Math.ceil((w.z+w.d-r)/On));for(let k=x;k<S;k++)f.fill(L,k*c+z,k*c+E)}const g=new Set(t.flatMap(w=>w.members)),_=n.lights.filter(w=>w.level===e.id&&!w.plate&&(g.has(w.id)||!w.dumb&&!w.device));if(!_.length)return{group:i,meshes:s};const p=_.map(w=>u.indexOf(w.room)),m=u.map((w,L)=>_.map((z,E)=>E).filter(z=>p[z]===L)),b=new Int16Array(c*d).fill(-1),T=new Float32Array(c*d).fill(1/0);for(let w=0;w<d;w++){const L=r+(w+.5)*On;for(let z=0;z<c;z++){const E=f[w*c+z];if(E<0)continue;const x=o+(z+.5)*On;let S=1/0,k=-1;for(const O of m[E]){const G=x-_[O].pos[0],H=L-_[O].pos[1],U=G*G+H*H;U<S&&(S=U,k=O)}b[w*c+z]=k,T[w*c+z]=Math.sqrt(S)}}const M=Math.max(1,Math.round(O2/On));return t.forEach((w,L)=>{const z=new Set(_.map((W,J)=>w.members.includes(W.id)?J:-1).filter(W=>W>=0));if(!z.size)return;const E=new Set([...z].map(W=>u.indexOf(_[W].room)));let x=0;const S=[...z];for(let W=0;W<S.length;W++)for(let J=W+1;J<S.length;J++)x=Math.max(x,Math.hypot(_[S[W]].pos[0]-_[S[J]].pos[0],_[S[W]].pos[1]-_[S[J]].pos[1]));const k=Math.max(Xf+.3,Math.min(U2,1.05*x/2)),O=new Float32Array(c*d);for(let W=0;W<c*d;W++)z.has(b[W])&&T[W]<k&&E.has(f[W])&&(O[W]=1);for(const W of z){const[J,Lt]=_[W].pos,qt=Math.ceil(Xf/On),ut=Math.round((J-o)/On),jt=Math.round((Lt-r)/On);for(let he=Math.max(0,jt-qt);he<Math.min(d,jt+qt+1);he++)for(let de=Math.max(0,ut-qt);de<Math.min(c,ut+qt+1);de++)(de-ut)**2+(he-jt)**2<=qt*qt&&E.has(f[he*c+de])&&(O[he*c+de]=1)}const G=new Float32Array(c*d);for(let W=0;W<c*d;W++)E.has(f[W])&&(G[W]=1);const H=qf(O,c,d,M),U=qf(G,c,d,M),B=new Float32Array(c*d);for(let W=0;W<c*d;W++)B[W]=G[W]&&U[W]>.001?H[W]/U[W]:0;const A=document.createElement("canvas");A.width=c,A.height=d;const F=A.getContext("2d"),y=F.createImageData(c,d),D=new Yt(w.color||xl[L%xl.length]),[P,Y,et]=[D.r*255,D.g*255,D.b*255];for(let W=0;W<c*d;W++){const J=B[W],Lt=Yf(.4,.5,J),qt=Lt*(1-Yf(.5,.62,J)),ut=Lt*.32+qt*.68;y.data[W*4]=P,y.data[W*4+1]=Y,y.data[W*4+2]=et,y.data[W*4+3]=Math.round(ut*255)}F.putImageData(y,0,0);const rt=new Qi(A);rt.colorSpace=pn;const St=new ae(new Di(c*On,d*On),new ci({map:rt,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));St.rotation.x=-Math.PI/2,St.position.set(o+c*On/2,.008+(t.length-L)*.002,r+d*On/2),St.renderOrder=2+t.length-L;const Pt=new Uint8Array(c*d);for(let W=0;W<c*d;W++)Pt[W]=B[W]>.45?1:0;St.userData={kind:"zone",id:w.id,level:0,goal:0,mask:Pt,W:c,H:d},i.add(St),s.set(w.id,St)}),{group:i,meshes:s}}const k2=4;function B2(){const n=new yi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new ae(new Ou(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new ae(new Wi(.12,20,14),n);e.position.y=1.08+.12;const i=new Ie;i.add(t,e);const s=new ae(new Bu(.22,.3,40),new ci({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:_i}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ie;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function z2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(c=>c.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,c,d)=>l.find(h=>c>=h.x&&c<=h.x+h.w&&d>=h.z&&d<=h.z+h.d);for(const l of n.lights.filter(c=>c.type==="presence")){const c=B2();t(l.level)?.add(c.g),e.set(l.id,{cfg:l,...c,state:null,level:0,goal:0,clock:0,target:new q,lying:!1})}function a(l,c){const{cfg:d}=l,h=s(d.room);if(c.inBed){const p=i.filter(m=>r(h,m.pos[0],m.pos[1])).sort((m,b)=>Math.hypot(m.pos[0]-d.pos[0],m.pos[1]-d.pos[1])-Math.hypot(b.pos[0]-d.pos[0],b.pos[1]-d.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=xs.degToRad(p.rot||0),!0}l.lying=!1;const u=xs.degToRad(d.rot||0);let f,g;if(Number.isFinite(c.distance)&&c.distance>0)f=d.pos[0]+Math.sin(u)*c.distance,g=d.pos[1]+Math.cos(u)*c.distance;else{const p=h[0];f=p?p.x+p.w/2:d.pos[0],g=p?p.z+p.d/2:d.pos[1]}let _=null;for(const p of h){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),T=Math.hypot(m-f,b-g);(!_||T<_.d)&&(_={d:T,cx:m,cz:b})}return _&&(f=_.cx,g=_.cz),l.target.set(f,0,g),l.yaw=Math.atan2(d.pos[0]-f,d.pos[1]-g),!0}return{figures:e,set(l,c){const d=e.get(l);if(!d)return;d.state=c;const h=!o.has(d.cfg.room)&&!!(c&&(c.present||c.inBed))&&a(d,c);d.goal=h?1:0,h&&d.level<.01&&d.g.position.copy(d.target)},update(l){let c=!1;for(const d of e.values()){const h=1-Math.exp(-l*k2);if(Math.abs(d.goal-d.level)>.003?(d.level+=(d.goal-d.level)*h,c=!0):d.level=d.goal,d.g.visible=d.level>.01,!d.g.visible)continue;d.mat.opacity=.85*d.level,d.ring.material.opacity=(d.lying?0:.55)*d.level;const u=d.target.clone().sub(d.g.position);u.length()>.005&&(d.g.position.addScaledVector(u,1-Math.exp(-l*3)),c=!0),d.g.rotation.y=d.yaw||0,d.person.rotation.x=d.lying?-Math.PI/2:0,d.person.position.set(0,d.lying?.18:0,d.lying?.66:0),d.state?.moving&&!d.lying?(d.clock+=l,d.person.rotation.z=Math.sin(d.clock*3.2)*.06,d.person.position.y=Math.abs(Math.sin(d.clock*3.2))*.03,c=!0):d.person.rotation.z=0}return c}}}const H2=24,G2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,ds=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Yt(t)]);function V2(n,t){for(let e=1;e<ds.length;e++)if(n<=ds[e][0])return t.copy(ds[e-1][1]).lerp(ds[e][1],(n-ds[e-1][0])/(ds[e][0]-ds[e-1][0]));return t.copy(ds[ds.length-1][1])}let Vs=null;function $2(){if(Vs)return Vs;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const c of[-256,0,256]){const d=t.createRadialGradient(s+l,o+c,0,s+l,o+c,r);d.addColorStop(0,`rgba(255,255,255,${a})`),d.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=d,t.fillRect(s+l-r,o+c-r,r*2,r*2)}}return Vs=new Qi(n),Vs.wrapS=Vs.wrapT=kr,Vs.userData.shared=!0,Vs}let vr=null;function W2(){if(vr)return vr;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),vr=new Qi(n),vr.userData.shared=!0,vr}const X2=[.55,1.2,1.85],Kf=()=>{};function q2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Yt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,c=new Ie;c.name=`air:${r.id}`,c.visible=!1;const d=[];for(const b of a)X2.forEach((T,M)=>{const w=$2().clone();w.repeat.set(b.w/2.2,b.d/2.2),w.userData.shared=!1;const L=new ae(new Di(b.w-.1,b.d-.1),new ci({map:w,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));L.rotation.x=-Math.PI/2,L.position.set(b.x+b.w/2,T*(l/2.6),b.z+b.d/2),L.raycast=Kf,L.renderOrder=4,c.add(L),d.push({m:L,tex:w,vx:(M%2?-1:1)*(.012+.006*M),vz:M%2?.008:-.01})});const h=a.reduce((b,T)=>b+T.w*T.d,0),u=Math.min(260,Math.round(h*10)),f=new Float32Array(u*3),g=[];for(let b=0;b<u;b++){const T=a[Math.floor(Math.random()*a.length)],M={x:T.x+.1+Math.random()*(T.w-.2),z:T.z+.1+Math.random()*(T.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};g.push(M),f.set([M.x,M.y,M.z],b*3)}const _=new an;_.setAttribute("position",new zn(f,3).setUsage(pl));const p=new s0({map:W2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m=new _v(_,p);m.raycast=Kf,m.frustumCulled=!1,m.renderOrder=4,c.add(m),t(r.level)?.add(c),i.set(r.id,{g:c,layers:d,motes:m,geo:_,pos:f,seeds:g,N:u,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;V2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=G2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const c=Math.abs(l.shown-l.goal)>.005;if(c&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),c&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const d of l.layers)d.tex.offset.x+=d.vx*r,d.tex.offset.y+=d.vz*r;for(let d=0;d<l.N;d++){const h=l.seeds[d];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[d*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[d*3+1]=h.y,l.pos[d*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const A0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],Y2=n=>A0.some(t=>n[t]),K2=n=>n.userData?.live===!0;function C0(n){return!K2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function Z2(n){return C0(n)?["bake",n.type,...A0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Ic(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(u,f)=>{for(let g=u;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&o.push(u)});const r=new Map,a=[],l=[],c=new Qe;for(const u of o){if(t(u)||e(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const g=u.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),c.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(c);const p=c.determinant()<0,m=_.attributes.position.count,b=[].concat(u.material),T=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const w of T){const L=b[w.materialIndex];if(!L)continue;const z=Math.min(w.count,m-w.start);if(z<=0)continue;const E=`${Z2(L)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(E)||x.set(E,{mat:L,bake:C0(L),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),x.get(E).parts.push({g:_,start:w.start,count:z,color:L.color,vc:L.vertexColors,flip:p}),M=!0}M&&a.push(u)}const d=[],h=[];for(const[u,f]of r)for(const g of f.values()){const _=g.parts.reduce((x,S)=>x+S.count,0),p=Y2(g.mat),m=new Float32Array(_*3),b=new Float32Array(_*3),T=p?new Float32Array(_*2):null,M=g.bake?new Float32Array(_*3):null;let w=0;for(const x of g.parts){const S=x.g.attributes.position,k=x.g.attributes.normal,O=x.g.attributes.uv,G=x.g.attributes.color;for(let H=0;H<x.count;H++){let U=x.start+H;if(x.flip){const A=H%3;A&&(U+=A===1?1:-1)}const B=w+H;if(m[B*3]=S.getX(U),m[B*3+1]=S.getY(U),m[B*3+2]=S.getZ(U),b[B*3]=k.getX(U),b[B*3+1]=k.getY(U),b[B*3+2]=k.getZ(U),T&&(T[B*2]=O?O.getX(U):0,T[B*2+1]=O?O.getY(U):0),M){let A=x.color.r,F=x.color.g,y=x.color.b;x.vc&&G&&(A*=G.getX(U),F*=G.getY(U),y*=G.getZ(U)),M[B*3]=A,M[B*3+1]=F,M[B*3+2]=y}}w+=x.count}const L=new an;L.setAttribute("position",new zn(m,3)),L.setAttribute("normal",new zn(b,3)),T&&L.setAttribute("uv",new zn(T,2)),M&&L.setAttribute("color",new zn(M,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let z=g.mat;g.bake&&(z=g.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const E=new ae(L,z);E.castShadow=g.cast,E.receiveShadow=g.recv,E.renderOrder=g.order,E.layers.mask=g.layers,E.userData.batched=!0,g.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,u.add(E),d.push(E)}for(const u of l)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:d,originals:a,dispose(){for(const u of d)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of h)u.dispose();d.length=0}}}const Nc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,j2=`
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
}`,J2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,Q2=`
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
}`,$a=(n,t,e={})=>new Pn(Math.max(1,n),Math.max(1,t),{type:Hn,minFilter:bn,magFilter:bn,depthBuffer:!1,...e});class tb{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=$a(4,4,{depthBuffer:!0,samples:o}),this.sceneB=$a(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:$a(4,4),b:$a(4,4)})),this.down=new vn({uniforms:{tex:{value:null},texel:{value:new ie},threshold:{value:i},knee:{value:s}},vertexShader:Nc,fragmentShader:j2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new vn({uniforms:{tex:{value:null},dir:{value:new ie}},vertexShader:Nc,fragmentShader:J2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new vn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Nc,fragmentShader:Q2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new kl(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let c=0;c<this.levels.length;c++){const d=this.levels[c],h=c===0?this.scene:this.levels[c-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=c===0?this.threshold:0,this.pass(this.down,d.a),r.tex.value=d.a.texture,r.dir.value.set(1/d.a.width,0),this.pass(this.blur,d.b),r.tex.value=d.b.texture,r.dir.value.set(0,1/d.b.height),this.pass(this.blur,d.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const c=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);c>=1?this.prev=null:l=c*c*(3-2*c)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let qd=null;const Yd={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Zf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function eb(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(Zf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,c=a+Zf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,c)}
		} /* house3d */${n.slice(c)}`}function nb({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(qd)return;qd={lightCull:n,oneTapLampShadows:t};const e=Le;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const c=eb(i,r,a,l);c?(i=c,Yd[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Yd.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const ib=()=>qd,Kd="house3d.quality",sb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function ob(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function rb(){try{const n=localStorage.getItem(Kd);return n==="low"||n==="high"?n:null}catch{return null}}function ab(n){try{n==="low"||n==="high"?localStorage.setItem(Kd,n):localStorage.removeItem(Kd)}catch{}}function lb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&ab(n==="auto"?null:n);const t=ob(),e=rb();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:sb.test(t)||i,source:"auto",gpu:t}}const gs=lb();console.info(`[house3d] quality: ${gs.low?"low":"high"} (${gs.source}; GPU: ${gs.gpu||"unknown"})`);const R0="house3d:layout",$u="house3d.gfx",L0=n=>{try{return localStorage.getItem(n)}catch{return null}},Wu=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function P0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=L0(R0);return t==="split"||t==="stack"?t:null}function cb(n){Wu(R0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const D0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},I0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},db=gs.low?{...D0}:{...I0},Zd={low:{...D0},full:{...I0}};function Xu(){try{return JSON.parse(L0($u)||"{}")||{}}catch{return{}}}const ri=()=>({...db,...Xu()});function jd(n){return Wu($u,JSON.stringify({...Xu(),...n})),ri()}function ub(){return Wu($u,null),ri()}const N0=()=>Object.keys(Xu()).length>0;function yl(){document.documentElement.classList.toggle("lowpower",!!ri().flatUI)}const hb="#0a0e1a",Vn=xs.degToRad,Wa=xs.clamp,fb=6,pb=89,mb=.3,gb=1.2,Xa=1,vb=.35;function U0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:c=null,level:d,background:h=hb,renderer:u=null,graphics:f=null}){const g={...ri(),...f};nb({lightCull:!!g.lightCull,oneTapLampShadows:!!g.fastShaders});const _=ib(),p=u||new zM({canvas:n,antialias:g.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,b=(N,K,ot={})=>n.addEventListener(N,K,{...ot,signal:m.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,g.pixelRatio)),p.toneMapping=Al,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=Ar,p.shadowMap.autoUpdate=!1;const T=new rv;T.background=new Yt(h);const M=new Zn(24,1,.5,120),{minX:w,minZ:L,maxX:z,maxZ:E}=t.bounds,x=new q((w+z)/2,0,(L+E)/2),S=Math.max(z-w,E-L),k=new Map(t.levels.map(N=>[N.id,N]));let O=k.get(d)||t.levels[0];const G=t.camera.azimuth,H=t.camera.elevation,U=[];let B=null,A=3,F=!1;const y=new Map,D=new Map;let P=null;const Y=.15;for(const N of t.levels){const K=new Ie;K.position.y=N.elevation;const ot=u2(t,N),mt=p2(t.furniture.filter(At=>At.level===N.id));K.add(ot.group,mt),T.add(K),y.set(N.id,{group:K,house:ot}),g.batch&&(U.push(Ic(ot.group,{isScope:At=>At.parent===ot.group&&At.isGroup})),U.push(Ic(mt)))}const et=U.flatMap(N=>N.made.filter(K=>K.userData.blocker));for(const N of et)N.visible=!1;const rt=new Map,St=z2(t,N=>y.get(N)?.group),Pt=q2(t,N=>y.get(N)?.group,{low:()=>!!g.batch});let W=0;const J=N=>{N?.isCo2&&Pt.set(N.id,N.co2Value)},Lt=[],qt=[];for(const N of t.lights){const K=new T2(N,k.get(N.level).wallHeight);rt.set(N.id,K),y.get(N.level).group.add(K.group);for(const ot of K.lights)ot.userData.canShadow&&(ot.shadow.autoUpdate=!1,Lt.push(ot.shadow),qt.push(ot))}const ut=[...rt.values()].filter(N=>N.movie);Fl.onReady=()=>Ve(2);const jt={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},he=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),de=()=>g.lampShadows?Math.max(0,Math.min(he,g.lampShadowCap??he)):0,ve=N=>N.lights.some(K=>K.intensity>0);function Pe(N){if(g.shadowMix!==!1)return null;if(B?.castShadow)return"SpotLight";for(const K of N){const ot=K.lights.find(mt=>mt.userData.canShadow);if(ot)return ot.type}return null}const Se=(N,K)=>N.lights.some(ot=>ot.userData.canShadow&&(!K||ot.type===K));let He=null;const on=(N,K)=>N.lights.find(ot=>ot.userData.canShadow&&(!K||ot.type===K))?.type;function sn(N=!1){const K=[...rt.values()].filter($t=>$t.cfg.level===O.id).sort(($t,zt)=>(g.lightBudget?ve(zt)-ve($t):0)||(jt[$t.cfg.type]??9)-(jt[zt.cfg.type]??9)),ot=Pe(K);if(N&&He&&He.level===O.id&&He.only===ot){const $t={...He.counts},zt=new Set,Kt=new Set,Me=Ae=>{const ni=on(Ae,ot);ni&&$t[ni]>0&&!zt.has(Ae)&&(zt.add(Ae),$t[ni]--,Kt.add(Ae.cfg.room))};for(const Ae of K)Kt.has(Ae.cfg.room)||Me(Ae);for(const Ae of K)Me(Ae);for(const Ae of rt.values()){const ni=zt.has(Ae);for(const nr of Ae.lights)nr.userData.canShadow&&(nr.castShadow=ni&&(!ot||nr.type===ot))}return}const mt=[],At=new Set;for(const $t of K){if(mt.length>=de())break;Se($t,ot)&&!At.has($t.cfg.room)&&(mt.push($t),At.add($t.cfg.room))}for(const $t of K){if(mt.length>=de())break;Se($t,ot)&&!mt.includes($t)&&mt.push($t)}for(const $t of rt.values()){const zt=mt.includes($t);for(const Kt of $t.lights)Kt.userData.canShadow&&(Kt.castShadow=zt&&(!ot||Kt.type===ot))}const Zt={PointLight:0,SpotLight:0};for(const $t of mt){const zt=on($t,ot);zt in Zt&&Zt[zt]++}He={level:O.id,only:ot,counts:Zt}}const _e=new Map;for(const N of t.acs){const K=N2(N);_e.set(N.id,K),y.get(N.level).group.add(K.group)}if(g.batch){const N=K=>K.userData?.anim===!0;for(const K of[...rt.values(),..._e.values()])U.push(Ic(K.group,{isScope:N}))}let $e=[];function Q(){for(const[N,{group:K}]of y)K.visible=k.get(N).elevation<=O.elevation;for(const N of[...rt.values(),..._e.values()])N.group.visible=N.cfg.level===O.id;$e=[...[...rt.values()].filter(N=>N.group.visible).map(N=>N.hit),...[..._e.values()].filter(N=>N.group.visible).map(N=>N.hit),...y.get(O.id).house.floors],sn(),$.target.position.set(x.x,O.elevation,x.z),P?.(),A=3}function nn(N){const K=Vn(G),ot=Math.sin(K)*3.2+1.5,mt=Math.cos(K)*3.2-1.5,At=Vn(N-G),Zt=Math.cos(At),$t=Math.sin(At);$.position.set(x.x+ot*Zt+mt*$t,O.elevation+10,x.z+mt*Zt-ot*$t)}const Ee=new Lv(9348863,724503,.42);T.add(Ee);const $=new Yh(11124991,.6);$.castShadow=!1,$.shadow.mapSize.set(2048,2048);const C=$.shadow.camera;C.left=C.bottom=-S*.85,C.right=C.top=S*.85,C.near=1,C.far=30,Q(),$.shadow.bias=-8e-4,$.shadow.normalBias=.04,$.shadow.radius=4,T.add($,$.target);const at=Vn(t.north||0),ht=new q(Math.sin(at),0,-Math.cos(at)),vt=new q(Math.cos(at),0,Math.sin(at)),Ct=new Yh(16771010,0);Ct.castShadow=!0,B=Ct,Ct.shadow.mapSize.setScalar(g.sunDetail),Object.assign(Ct.shadow.camera,{left:-S*.85,bottom:-S*.85,right:S*.85,top:S*.85,near:1,far:40}),Ct.shadow.bias=-8e-4,Ct.shadow.normalBias=.04,Ct.shadow.radius=3,T.add(Ct,Ct.target);const Nt=new Map;for(const N of t.openings){if(N.type!=="window")continue;const K=N.from[1]===N.to[1],ot=Math.abs(K?N.to[0]-N.from[0]:N.to[1]-N.from[1]),mt=[(N.from[0]+N.to[0])/2,(N.from[1]+N.to[1])/2],At=(Zt,$t)=>t.roomParts.find(zt=>zt.level===N.level&&Zt>zt.x&&Zt<zt.x+zt.w&&$t>zt.z&&$t<zt.z+zt.d);for(const Zt of[1,-1]){const $t=K?0:Zt,zt=K?Zt:0,Kt=At(mt[0]-$t*.15,mt[1]-zt*.15);!Kt||At(mt[0]+$t*.15,mt[1]+zt*.15)||(Nt.has(Kt.id)||Nt.set(Kt.id,[]),Nt.get(Kt.id).push({nx:$t,nz:zt,area:ot*Math.max(.3,(N.head??2.1)-(N.sill??.85)),level:N.level,mid:mt,len:ot,sill:N.sill??.85,head:N.head??2.1}))}}const yt=[];for(const[N,K]of Nt){const ot=t.roomParts.filter(Me=>Me.id===N),mt=Math.min(...ot.map(Me=>Me.x)),At=Math.max(...ot.map(Me=>Me.x+Me.w)),Zt=Math.min(...ot.map(Me=>Me.z)),$t=Math.max(...ot.map(Me=>Me.z+Me.d)),zt=k.get(ot[0].level),Kt=new Il(16773596,0,Math.max(At-mt,$t-Zt)*1.3,1.4);Kt.position.set((mt+At)/2,zt.elevation+zt.wallHeight*.75,(Zt+$t)/2),T.add(Kt),yt.push({light:Kt,wins:K,level:zt.id})}const Mt=[];for(const N of Nt.values())for(const K of N){const ot=k.get(K.level),mt=ot.elevation+(K.sill+K.head)/2,At=new d0(14674687,0,7,1.05,1,1.6);At.position.set(K.mid[0]+K.nx*.25,mt,K.mid[1]+K.nz*.25),At.target.position.set(K.mid[0]-K.nx*2.4,ot.elevation,K.mid[1]-K.nz*2.4),At.castShadow=!1,At.visible=g.windowLight,T.add(At,At.target),Mt.push({beam:At,w:K,level:ot.id})}const Ht=(N,K=null)=>{const ot=document.createElement("canvas");ot.width=ot.height=128;const mt=ot.getContext("2d");if(K)mt.fillStyle="rgba(10,14,24,.75)",mt.beginPath(),mt.arc(64,64,46,0,Math.PI*2),mt.fill(),mt.fillStyle=N,mt.font="bold 64px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle",mt.fillText(K,64,68);else{const Zt=mt.createRadialGradient(64,64,0,64,64,64);Zt.addColorStop(0,N),Zt.addColorStop(.25,N),Zt.addColorStop(1,"rgba(255,200,120,0)"),mt.fillStyle=Zt,mt.fillRect(0,0,128,128)}const At=new Qi(ot);return At.colorSpace=pn,At},Qt=new Vr(new qo({map:Ht("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Qt.scale.setScalar(S*.16),Qt.visible=!1,T.add(Qt);const Gt=new Vr(new qo({map:Ht("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Gt.scale.setScalar(.9),T.add(Gt);const It=$M(T,{center:x,span:S,bounds:t.bounds,low:()=>!!g.batch,host:n.parentElement});let Jt=.42,se=0,fe=null;function nt(){const N=new q(x.x,O.elevation,x.z);Gt.position.copy(N).addScaledVector(ht,S*.5+.45).setY(O.elevation+.35);const K=fe?Vn(fe.elevation):-1,ot=Math.max(0,Math.sin(K)),mt=Math.min(1,Math.max(0,fe?fe.elevation/25:0)),At=fe?Vn(fe.azimuth):0,Zt=ht.clone().multiplyScalar(Math.cos(At)).addScaledVector(vt,Math.sin(At)).multiplyScalar(Math.cos(K)).setY(Math.sin(K)).normalize();Ct.position.copy(N).addScaledVector(Zt,18),Ct.target.position.copy(N);const $t=It.overcast;Ct.intensity=(ot>0?.6+2.6*mt:0)*(1-.7*$t);for(const zt of yt){let Kt=0,Me=0;for(const Ae of zt.wins)Kt+=Ae.area,Me+=Ae.area*Math.max(0,Ae.nx*Zt.x+Ae.nz*Zt.z);zt.light.intensity=ot>0&&zt.level===O.id?mt*(.2*Kt+.8*Me*(1-.8*$t)):0,zt.light.color.set("#dfe9ff").lerp(new Yt("#ffe2b8"),Math.min(1,Me/Math.max(Kt,.01)))}Ct.color.set("#ff9a52").lerp(new Yt("#fff3dc"),mt),$.intensity=.6*(1-mt),Jt=.42+.3*mt-.08*$t*mt,Ee.intensity=Jt;for(const{beam:zt,w:Kt,level:Me}of Mt){const Ae=Math.max(0,Kt.nx*Zt.x+Kt.nz*Zt.z)*Math.cos(K);zt.intensity=ot>0&&Me===O.id?mt*Kt.area*(2.2+9*Ae*(1-.85*$t)):0,zt.color.set("#dfeaff").lerp(new Yt("#ffd7a0"),Math.min(1,Ae*1.5))}for(const zt of y.values()){const Kt=zt.house.glass;Kt&&(Kt.emissive.set("#3d5fae").lerp(new Yt("#e6f0ff"),mt),Kt.emissiveIntensity=.5+1.1*mt,Kt.opacity=.22+.25*mt)}Ee.color.set("#8ea6ff").lerp(new Yt("#bcd4ff"),mt).lerp(new Yt("#b9bfca"),.6*$t*mt),Qt.visible=ot>0&&$t<.7,It.place(O,mt),Qt.position.copy(N).addScaledVector(Zt,S*1.15),Qt.material.color.set("#ffb36b").lerp(new Yt("#ffffff"),mt)}nt(),P=nt;let Ft=null,_t=null;function Bt(){if(_t){for(const N of _t.passes)N.dispose?.();_t.dispose(),Ft?.dispose(),_t=null,Ft=null}}function Vt(){_t||(Ft=new Pn(4,4,{type:Hn,samples:4}),_t=new jM(p,Ft),_t.addPass(new JM(T,M)),_t.addPass(new Ko(new ie(4,4),.34,.5,1)),_t.addPass(new t2),_t.setPixelRatio(p.getPixelRatio()),I&&Z&&_t.setSize(I,Z))}let bt=null;const ne=new ie;function te(){bt||(bt=new tb(p,{samples:g.glowSamples??0}),p.getDrawingBufferSize(ne),bt.setSize(ne.x,ne.y))}const We={PointLight:3,SpotLight:2},Fe=4,Dn=8,dn={PointLight:0,SpotLight:0},lo=new Set(Mt.map(N=>N.beam));let Ii=null,Mi=!1,Qn="";const di=N=>{for(let K=N.parent;K;K=K.parent)if(!K.visible)return!1;return!0};function ti(){if(Ii||(Ii=[],T.traverse(N=>{(N.isPointLight||N.isSpotLight)&&Ii.push(N)})),!g.lightBudget){if(Mi){for(const N of Ii)N.visible=lo.has(N)?g.windowLight:!0;Mi=!1}return}if(Mi=!0,g.shadowMix===!1&&B){const N=!!g.sunShadows&&B.intensity>0;B.castShadow!==N&&(B.castShadow=N,p.shadowMap.needsUpdate=!0)}if(g.lampShadows){const N=[...rt.values()].filter(K=>K.cfg.level===O.id&&ve(K)).map(K=>K.cfg.id).join(",")+`|sun:${!!B?.castShadow}`;if(N!==Qn){Qn=N;const K=new Map(qt.map(mt=>[mt,mt.castShadow]));sn(!0);let ot=!1;for(const[mt,At]of K)mt.castShadow!==At&&(mt.shadow.needsUpdate=!0,ot=!0);ot&&(p.shadowMap.needsUpdate=!0)}}for(const N of["PointLight","SpotLight"]){const K=[],ot=[];for(const At of Ii)if(At.type===N){if(lo.has(At)&&!g.windowLight){At.visible=!1;continue}di(At)&&(At.intensity>0||At.castShadow?K:ot).push(At)}K.length>dn[N]&&(dn[N]=Math.min(Dn,Math.max(We[N],Math.ceil(K.length/Fe)*Fe))),dn[N]=Math.max(dn[N],We[N]),K.sort((At,Zt)=>Zt.castShadow-At.castShadow||Zt.intensity-At.intensity);let mt=dn[N];for(const At of K)At.visible=mt>0,mt--;for(const At of ot)At.visible=mt>0,mt--}}let wn=null,Sn=[];const ui={calls:0,tris:0},Ni=p.getContext();let Is=0,bi=0,ts=null;function Ui(){T.traverse(N=>{N.isLight&&N.shadow?.map&&(N.shadow.map.dispose(),N.shadow.map=null,N.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,A=3}function co(N){if(N<Is)return;Is=N+2e3;const K=Ni.getError();for(let ot=0;ot<8&&Ni.getError()!==Ni.NO_ERROR;ot++);if(K!==Ni.INVALID_OPERATION&&K!==Ni.OUT_OF_MEMORY){bi=0;return}bi++,bi===2?(console.warn(`[house3d] GL error ${K} on every frame: freeing and rebuilding the shadow maps`),g.glowLite&&_t&&Bt(),Ui()):bi===4&&g.lampShadows&&(ts=`lamp shadows off for this session (GL error ${K})`,console.warn(`[house3d] ${ts}`),g.lampShadows=!1,Qn="",sn(),Ui())}const Ns=N=>{const K=wn?performance.now():0;wn&&Sn.push(K),wn&&p.info.reset(),tr(N),co(performance.now()),wn&&(wn.push(performance.now()-K),ui.calls=p.info.render.calls,ui.tris=p.info.render.triangles)},tr=N=>{ti();const K=et.length>0&&p.shadowMap.needsUpdate;if(K)for(const ot of et)ot.visible=!0;if(g.glow?g.glowLite?(te(),bt.render(T,M)):(Vt(),_t.render(N)):p.render(T,M),K)for(const ot of et)ot.visible=!1};let uo=0;const Tt={az:G,el:H,dist:30,target:x.clone(),goal:{az:G,el:H,dist:30,target:x.clone()},zoom:1,focus:null,pan:new q,framed:x.clone()},In={az:G,el:H,zoom:1,pan:new q},ys=(N,K)=>K+((N-K)%360+540)%360-180;let I=1,Z=1,pt=0,ct=0,lt=0;const R=new q,X=new q,tt=new q,st=new q;function dt(N,K){const ot=Vn(N),mt=Vn(K);st.set(-Math.sin(ot)*Math.cos(mt),-Math.sin(mt),-Math.cos(ot)*Math.cos(mt)),X.set(Math.cos(ot),0,-Math.sin(ot)),tt.crossVectors(X,st)}function xt(N,K,ot,mt){dt(K,ot);const At=N.getCenter(new q),Zt=Math.max(.3,(Z-pt-ct)/Z),$t=Math.tan(Vn(M.fov/2))*mt*Zt,zt=Math.max(.4,(I-lt)/I),Kt=Math.tan(Vn(M.fov/2))*M.aspect*mt*zt;let Me=0;for(let Ae=0;Ae<8;Ae++){R.set(Ae&1?N.max.x:N.min.x,Ae&2?N.max.y:N.min.y,Ae&4?N.max.z:N.min.z).sub(At);const ni=R.dot(st);Me=Math.max(Me,Math.abs(R.dot(X))/Kt-ni,Math.abs(R.dot(tt))/$t-ni)}return{dist:Me,center:At}}function gt(){const N=Tt.focus;let K,ot=.96;const mt=O.elevation,At=O.wallHeight;if(N?.kind==="room"){const Kt=t.rooms.find(Me=>Me.id===N.id);K=new Pi(new q(Kt.x,mt,Kt.z),new q(Kt.x+Kt.w,mt+At*.75,Kt.z+Kt.d)),ot=.84}else if(N?.kind==="ac"){const Kt=_e.get(N.id),Me=Kt.group.getWorldPosition(new q),Ae=new q(0,0,1).applyQuaternion(Kt.group.quaternion);K=new Pi().setFromCenterAndSize(new q(Me.x+Ae.x*1.3,mt+1.25,Me.z+Ae.z*1.3),new q(3.6,2.6,3.6)),ot=.92}else{const Kt=O.bounds;K=new Pi(new q(Kt.minX,mt,Kt.minZ),new q(Kt.maxX,mt+At*.8,Kt.maxZ))}const{dist:Zt,center:$t}=xt(K,Tt.goal.az,Tt.goal.el,ot);Tt.goal.dist=Zt*Tt.zoom,Tt.framed.copy($t);const zt=O.bounds;Tt.goal.target.copy($t).add(Tt.pan),Tt.goal.target.x=Wa(Tt.goal.target.x,zt.minX-Xa,zt.maxX+Xa),Tt.goal.target.z=Wa(Tt.goal.target.z,zt.minZ-Xa,zt.maxZ+Xa),Tt.pan.subVectors(Tt.goal.target,$t)}function ft(N,K,ot){const mt=Vn(Tt.goal.az),At=2*ot*Math.tan(Vn(M.fov/2))/Z,Zt=-K*At/Math.max(vb,Math.sin(Vn(Tt.goal.el)));return{x:Math.cos(mt)*N*At-Math.sin(mt)*Zt,z:-Math.sin(mt)*N*At-Math.cos(mt)*Zt}}let wt=!1;function Xt(){const N=Math.abs(ys(Tt.goal.az,G)-G)>1||Math.abs(Tt.goal.el-H)>1||Math.abs(Tt.zoom-1)>.01||Tt.pan.lengthSq()>.01;N!==wt&&(wt=N,l(N))}function Ot(){Tt.focus?.kind!=="ac"&&(In.az=Tt.goal.az,In.el=Tt.goal.el),Tt.focus||(In.zoom=Tt.zoom,In.pan.copy(Tt.pan)),Xt()}function kt(N,K=!1){const ot=ue||Xe||performance.now()<Ge,mt=K?1:1-Math.exp(-N*(ot?28:5.5)),At=Tt.goal,Zt=Math.abs(At.az-Tt.az)+Math.abs(At.el-Tt.el)+Math.abs(At.dist-Tt.dist)*2+Tt.target.distanceTo(At.target)*4,$t=Z/(2*Math.tan(Vn(M.fov)/2)),zt=S*.5;uo=(Vn(Math.abs(At.az-Tt.az)+Math.abs(At.el-Tt.el))*mt*zt/Tt.dist+Math.abs(At.dist-Tt.dist)*mt/Tt.dist*(zt/Tt.dist)+Tt.target.distanceTo(At.target)*mt/Tt.dist)*$t,Tt.az+=(At.az-Tt.az)*mt,Tt.el+=(At.el-Tt.el)*mt,Tt.dist+=(At.dist-Tt.dist)*mt,Tt.target.lerp(At.target,mt),dt(Tt.az,Tt.el),M.position.copy(Tt.target).addScaledVector(st,-Tt.dist),M.up.set(0,1,0),M.lookAt(Tt.target);const Kt=S*1.2+8,Me=Tt.dist+Kt,Ae=Math.max(.3,Math.min(Tt.dist-Kt,Tt.dist*.5));(Math.abs(M.far-Me)>Me*.02||Math.abs(M.near-Ae)>Ae*.1)&&(M.far=Me,M.near=Ae,M.updateProjectionMatrix());const ni=Vn(Tt.az);for(const{house:nr}of y.values())nr.view(Math.sin(ni),Math.cos(ni));return nn(Tt.az),Zt>.002}function pe(N){let K=!1;for(const{house:ot}of y.values()){const mt=ot.update(N);mt&&(K=!0),mt==="stopped"&&(F=!0)}return K}function Rt(N={}){let K=0;for(const[ot,mt]of rt)mt.apply(e.state.lights[ot],{...N,delay:N.stagger?.25+K++*.06:0}),J(mt);for(const[ot,mt]of _e)mt.apply(e.state.acs[ot],N);Ve()}const Te=e.on(N=>{N.type!=="tick"&&(N.type==="light"?(rt.get(N.id).apply(e.state.lights[N.id]),J(rt.get(N.id))):N.type==="ac"?_e.get(N.id).apply(e.state.acs[N.id]):Rt(),Ve())}),re=new Bv,Ne=new ie;let be=null,Dt=null;function Ye(N,{zones:K=!1}={}){const ot=n.getBoundingClientRect();Ne.set((N.clientX-ot.left)/ot.width*2-1,-((N.clientY-ot.top)/ot.height)*2+1),re.setFromCamera(Ne,M);const mt=re.intersectObjects($e,!1),At=mt.find(Zt=>Zt.object.userData.kind!=="room");if(At)return At.object.userData;if(K){const Zt=[...D].filter(([zt])=>zt.startsWith(`${O.id}|`)).map(([,zt])=>zt);let $t=null;for(const zt of re.intersectObjects(Zt,!1)){const Kt=zt.object.userData;if(!Kt.mask||!zt.uv)continue;const Me=Math.min(Kt.W-1,Math.floor(zt.uv.x*Kt.W)),Ae=Math.min(Kt.H-1,Math.floor((1-zt.uv.y)*Kt.H));Kt.mask[Me+Ae*Kt.W]&&(!$t||zt.object.renderOrder>$t.renderOrder)&&($t=zt.object)}if($t)return{kind:"group",id:$t.userData.id,x:N.clientX-ot.left,y:N.clientY-ot.top}}return mt.length?mt[0].object.userData:null}const me=36;function De(N){const K=n.getBoundingClientRect(),ot=N.clientX-K.left,mt=N.clientY-K.top;Ne.set(ot/K.width*2-1,-(mt/K.height)*2+1),re.setFromCamera(Ne,M);const At=new Map;for(const Zt of re.intersectObjects($e,!1)){const $t=Zt.object.userData;$t.kind!=="room"&&At.set(`${$t.kind}|${$t.id}`,{kind:$t.kind,id:$t.id,d:0})}for(const Zt of[...rt.values(),..._e.values()]){if(!Zt.group.visible||(Zt.anchor(R).project(M),R.z>1))continue;const $t=Math.hypot((R.x*.5+.5)*I-ot,(-R.y*.5+.5)*Z-mt),zt=Zt.hit.userData,Kt=`${zt.kind}|${zt.id}`;$t<me&&(!At.has(Kt)||At.get(Kt).d>$t)&&At.set(Kt,{kind:zt.kind,id:zt.id,d:$t})}return[...At.values()].sort((Zt,$t)=>Zt.d-$t.d)}function oe(N){return N?.kind==="light"?rt.get(N.id):N?.kind==="ac"?_e.get(N.id):null}function le(N){const K=oe(N);return K?(K.anchor(R).project(M),{x:(R.x*.5+.5)*I,y:(-R.y*.5+.5)*Z}):null}function ye(N,K){for(const[ot,mt]of D)ot.endsWith(`|${N}`)&&(mt.userData.goal=K?1:Y)}function Ut(N){if(be?.kind===N?.kind&&be?.id===N?.id)return;const ot=oe(be);ot&&(ot.hoverGoal=0),be?.kind==="group"&&ye(be.id,!1),be=N&&N.kind!=="room"?N:null;const mt=oe(be);mt&&(mt.hoverGoal=1),be?.kind==="group"&&ye(be.id,!0),n.style.cursor=be?"pointer":Dt?.moved?"grabbing":"grab",i(be?{...be,...le(be)}:null),Ve()}const ce=new Map;let ue=null,Xe=null,Oi=null,Be=0,Ge=0;const hn=()=>{const[N,K=N]=ce.values();return[N,K]},ei=()=>{const[N,K]=hn();return Math.max(1,Math.hypot(N.x-K.x,N.y-K.y))},Yn=(N,K)=>{const ot=n.getBoundingClientRect();return{x:N-ot.left-I/2+lt/2,y:K-ot.top-Z/2-(pt-ct)/2}},hi=()=>{const[N,K]=hn();return Yn((N.x+K.x)/2,(N.y+K.y)/2)},Fi=N=>{const K=ft(N.x,N.y,Tt.goal.dist);return{x:Tt.goal.target.x+K.x,z:Tt.goal.target.z+K.z}};function Us(N,K){const ot=ft(K.x,K.y,Tt.goal.dist);Tt.pan.set(N.x-ot.x-Tt.framed.x,0,N.z-ot.z-Tt.framed.z),gt(),Ot(),Ve()}function fi(N,K,ot){Tt.zoom=Wa(N,mb,gb),gt(),Us(K,ot)}function es(){ue={fingers:Math.min(2,ce.size),spread:ei(),zoom:Tt.zoom,spot:Fi(hi())}}const Bl=()=>fi(ue.zoom*ue.spread/ei(),ue.spot,hi());b("pointerdown",N=>{n.setPointerCapture(N.pointerId),ce.set(N.pointerId,{x:N.clientX,y:N.clientY});const K=N.pointerType==="mouse"&&(N.button===1||N.button===2||N.shiftKey);if(ce.size===2||K){es(),Dt=null,Ut(null),K&&(n.style.cursor="grabbing");return}if(ce.size>2)return;Dt={x:N.clientX,y:N.clientY,az:Tt.goal.az,el:Tt.goal.el,moved:!1};const ot=o?Ye(N,{zones:!0}):null,mt=r?De(N):[];if(ot&&ot.kind!=="room"||mt.length>1){const At=Dt,Zt={x:N.clientX,y:N.clientY};At.hold=setTimeout(()=>{Dt!==At||At.moved||(At.held=!0,mt.length>1?r(mt,Zt,"hold"):(oe(ot)?.bump?.(),o(ot)),Ve())},450)}}),b("pointermove",N=>{if(ce.has(N.pointerId)&&ce.set(N.pointerId,{x:N.clientX,y:N.clientY}),ue){ce.size>=ue.fingers&&Bl();return}if(Dt){const K=N.clientX-Dt.x,ot=N.clientY-Dt.y;!Dt.moved&&Math.hypot(K,ot)>5&&(Dt.moved=!0,clearTimeout(Dt.hold),Ut(null),n.style.cursor="grabbing"),Dt.moved&&(Tt.goal.az=Dt.az-K*.35,Tt.goal.el=Wa(Dt.el+ot*.3,fb,pb),gt(),Ot(),Ve());return}Ut(Ye(N,{zones:!0}))}),b("pointerup",N=>{if(ce.delete(N.pointerId),ue){ce.size?ce.size>=2&&es():(ue=null,n.style.cursor="grab");return}if(!Dt)return;const K=Dt.moved||Dt.held;if(clearTimeout(Dt.hold),Dt=null,n.style.cursor="grab",K)return;if(r){const mt=De(N);if(mt.length>1){r(mt,{x:N.clientX,y:N.clientY},"tap"),Ve();return}}const ot=Ye(N);if(!ot){s(null);return}ot.kind==="light"&&rt.get(ot.id).bump(),s(ot),Ve()}),b("pointercancel",N=>{ce.delete(N.pointerId),ce.size?ue&&ce.size>=2&&es():(ue=null,n.style.cursor="grab"),Dt&&clearTimeout(Dt.hold),Dt=null}),b("contextmenu",N=>N.preventDefault()),b("pointerleave",()=>{Dt||Ut(null)}),b("wheel",N=>{N.preventDefault();const K=N.ctrlKey||N.metaKey,ot=N.deltaMode===1||N.deltaX===0&&N.wheelDeltaY!==0&&N.wheelDeltaY%120===0;N.timeStamp-Be>160&&(Oi=ot?"zoom":"pan"),Be=N.timeStamp,Ge=performance.now()+200;const mt=N.deltaMode===1?16:1;if(K||Oi==="zoom"){const Zt=Yn(N.clientX,N.clientY);fi(Tt.zoom*Math.exp(N.deltaY*mt*(K?.0075:.0015)),Fi(Zt),Zt);return}const At=ft(N.deltaX*mt,N.deltaY*mt,Tt.goal.dist);Tt.pan.x+=At.x,Tt.pan.z+=At.z,gt(),Ot(),Ve()},{passive:!1}),b("gesturestart",N=>{if(ce.size)return;N.preventDefault();const K=Yn(N.clientX,N.clientY);Xe={zoom:Tt.zoom,spot:Fi(K),m:K}}),b("gesturechange",N=>{Xe&&(N.preventDefault(),fi(Xe.zoom/N.scale,Xe.spot,Xe.m))}),b("gestureend",()=>{Xe=null}),n.style.cursor="grab";let Ze=0,pi=0,ki=0,ns=!1,Os=G;function Ve(N=2){ki=Math.max(ki,N),ns&&!Ze&&(pi=performance.now(),Zr=0,Ze=requestAnimationFrame(Hl))}let Kr=0,Zr=0;function nm(N){if(!(g.maxFps>0))return!1;const K=1e3/g.maxFps;return Kr+=Zr?N-Zr:K,Zr=N,Kr<K-1.5?!0:(Kr=Math.min(Kr-K,K),!1)}const zl=.08,im=.5,er=()=>Math.min(window.devicePixelRatio||1,g.pixelRatio),ju=()=>g.motionPixelRatio>0?Math.min(er(),g.motionPixelRatio):er();let jr=zl,ho=0;function Ju(N,K=!1,ot=!1){return!K&&N===ho?!1:(ho=N,p.setPixelRatio(N),p.setSize(I,Z,!1),_t?.setPixelRatio(N),_t?.setSize(I,Z),bt&&(p.getDrawingBufferSize(ne),bt.setSize(ne.x,ne.y,ot)),!0)}function Hl(N){if(Ze=0,nm(N)){ns&&(Ze=requestAnimationFrame(Hl));return}const K=Math.min(.05,(N-pi)/1e3);pi=N;let ot=kt(K);jr=ot&&uo>=im||Dt?0:jr+K;const mt=ut.some(zt=>zt.movie.playing),At=It.animating;At&&(se+=K,se>=1/HM-.004&&(It.update(se)&&(ot=!0),Ee.intensity=Jt+It.flash*1.8,se=0)),Pt.animating&&(W+=K,W>=1/H2-.004&&(Pt.update(W)&&(ot=!0),W=0));const Zt=jr<zl||mt||At&&g.batch?ju():er(),$t=Zt>ho&&ho>0&&g.sharpFade>0&&!!bt&&g.glow&&g.glowLite;Ju(Zt,!1,$t)&&(ot=!0,$t&&bt.startFade(g.sharpFade)),bt?.fading&&(ot=!0),ot=pe(K)||ot;for(const zt of rt.values())ot=zt.update(K)||ot;for(const zt of _e.values())ot=zt.update(K)||ot;ot=St.update(K)||ot;for(const zt of D.values()){const Kt=zt.material.opacity,Me=zt.userData.goal;Math.abs(Kt-Me)>.005?(zt.material.opacity=Kt+(Me-Kt)*(1-Math.exp(-K*8)),ot=!0):Kt!==Me&&(zt.material.opacity=Me,ot=!0)}if(A>0||!ot&&(F||Math.abs(Tt.az-Os)>1)){if(A>0||F)for(const zt of Lt)zt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,A=Math.max(0,A-1),F=!1,Os=Tt.az,ot=!0}(ot||ki>0)&&(Ns(K),sm(N),ki=Math.max(0,ki-1),be&&ot&&i({...be,...le(be)})),ns&&(ot||ki>0||It.animating||Pt.animating||ho!==er()&&!ut.some(zt=>zt.movie.playing))&&(Ze=requestAnimationFrame(Hl))}let Qu=0,th=!c;const Gl=[];function sm(N){if(th)return;const K=N-Qu;if(Qu=N,K>0&&K<1e3&&Gl.push(K),Gl.length<60)return;th=!0;const ot=[...Gl].sort((mt,At)=>mt-At)[30];ot>50&&c(Math.round(1e3/ot))}function Jr(){const N=n.getBoundingClientRect();!N.width||!N.height||(I=N.width,Z=N.height,Ju(jr<zl?ju():er(),!0),M.aspect=I/Z,M.setViewOffset(I,Z,lt/2,-(pt-ct)/2,I,Z),M.updateProjectionMatrix(),gt(),Ve(3))}const Qr={lights:rt,acs:_e,zoneMeshes:D,get camera(){return M},setInsets(N,K,ot=0){pt=N,ct=K,lt=ot,Jr()},resize:Jr,get level(){return O.id},setLevel(N){const K=k.get(N);!K||K===O||(O=K,Q(),Tt.focus&&nh(Tt.focus)!==O.id&&(Tt.focus=null),nn(Tt.az),gt(),Ot(),Ve(4),a(O.id))},focus(N){const K=N&&nh(N);K&&K!==O.id&&Qr.setLevel(K),Tt.focus=N,Tt.zoom=N?1:In.zoom,N?Tt.pan.set(0,0,0):Tt.pan.copy(In.pan),Tt.goal.az=ys(N?.kind==="ac"?eh(_e.get(N.id).cfg):In.az,Tt.goal.az),Tt.goal.el=N?.kind==="ac"?30:In.el,gt(),Xt(),Ve()},setTimers(N){let K=!1;for(const[ot,mt]of rt)K=mt.setTimer(N.get(ot)||null)||K;K&&Ve(2)},setPresence(N,K){St.set(N,K),rt.get(N)?.apply({on:!!(K?.present||K?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),Ve(3)},setGraphics(N){const K=g.batch;if(Object.assign(g,N),g.batch!==K&&It.refresh(),("pixelRatio"in N||"motionPixelRatio"in N)&&Jr(),("glow"in N||"glowLite"in N)&&g.glow&&(g.glowLite?te():Vt()),"glowSamples"in N&&bt&&(bt.dispose(),bt=null),g.glowLite&&_t&&Bt(),"shadowMix"in N&&g.shadowMix!==!1&&(Ct.castShadow=g.sunShadows),"lampShadows"in N||"lampShadowCap"in N||"lightBudget"in N||"shadowMix"in N){Qn="",sn();for(const ot of Lt)ot.needsUpdate=!0}if("sunShadows"in N&&(Ct.castShadow=g.sunShadows),"sunDetail"in N&&(Ct.shadow.mapSize.setScalar(g.sunDetail),Ct.shadow.map?.dispose(),Ct.shadow.map=null),"windowLight"in N)for(const{beam:ot}of Mt)ot.visible=g.windowLight;return A=3,p.shadowMap.needsUpdate=!0,Ve(4),"antialias"in N&&N.antialias!==p.getContextAttributes()?.antialias||"batch"in N&&!!N.batch!=!!K||"fastShaders"in N&&!!N.fastShaders!==_.oneTapLampShadows||"lightCull"in N&&!!N.lightCull!==_.lightCull},get graphics(){return{...g,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(I),Math.round(Z)],fault:ts}},measure(N=3){return new Promise(K=>{const ot=Tt.goal.az;let mt=0;const At=performance.now(),Zt=$t=>{mt++,Tt.goal.az=ot+($t-At)/1e3*40,gt(),Ve(2),$t-At<N*1e3?requestAnimationFrame(Zt):(Tt.goal.az=ot,gt(),Ve(3),K(Math.round(mt/($t-At)*1e4)/10))};requestAnimationFrame(Zt)})},bench(N=4){return new Promise(K=>{const ot=Tt.goal.az;wn=[],Sn=[],p.info.autoReset=!1;const mt=performance.now(),At=($t,zt)=>{const Kt=[...$t].sort((Me,Ae)=>Me-Ae);return Kt.length?Math.round(Kt[Math.min(Kt.length-1,Math.floor(Kt.length*zt))]*10)/10:null},Zt=$t=>{if(Tt.goal.az=ot+($t-mt)/1e3*40,gt(),Ve(2),$t-mt<N*1e3){requestAnimationFrame(Zt);return}const zt=wn,Kt=Sn,Me=Kt.slice(1).map((Ae,ni)=>Ae-Kt[ni]);wn=null,p.info.autoReset=!0,Tt.goal.az=ot,gt(),Ve(3),K({fps:Math.round(Kt.length/(($t-mt)/1e3)*10)/10,frameMed:At(Me,.5),frameP90:At(Me,.9),frameP99:At(Me,.99),maxFps:g.maxFps||0,cpuMed:At(zt,.5),cpuP90:At(zt,.9),calls:ui.calls,tris:ui.tris,programs:p.info.programs?.length,lights:Ii?.filter(Ae=>Ae.visible&&di(Ae)).length??null,fastShaders:{...Yd},renderPixelRatio:ho,graphics:Qr.graphics})};requestAnimationFrame(Zt)})},setBackground(N){T.background?.isColor?T.background.set(N):T.background=new Yt(N),Ve(2)},setWeather(N){It.set(N),nt(),Ve(3)},setSun(N){fe=N&&Number.isFinite(N.azimuth)&&Number.isFinite(N.elevation)?N:null,nt(),A=2,Ve(3)},setGroups(N){for(const K of D.values())K.parent?.remove(K),K.material.map?.dispose(),K.material.dispose(),K.geometry.dispose();D.clear();for(const K of t.levels){const{group:ot,meshes:mt}=F2(t,N,K);y.get(K.id).group.add(ot);for(const[At,Zt]of mt)Zt.userData.goal=Y,Zt.material.opacity=Y,D.set(`${K.id}|${At}`,Zt)}Ve(3)},showGroup(N,K){for(const[ot,mt]of D)ot.endsWith(`|${N}`)&&(mt.userData.goal=K?1:Y);Ve()},highlight(N,K){const ot=rt.get(N);return ot?(ot.cfg.level!==O.id&&Qr.setLevel(ot.cfg.level),ot.highlight(K),Ve(),!0):!1},resetView(){In.az=G,In.el=H,In.zoom=1,In.pan.set(0,0,0),Tt.zoom=1,Tt.pan.set(0,0,0),Tt.goal.az=ys(Tt.focus?.kind==="ac"?eh(_e.get(Tt.focus.id).cfg):G,Tt.goal.az),Tt.goal.el=Tt.focus?.kind==="ac"?30:H,gt(),Xt(),Ve()},intro(){Rt({instant:!0});for(const N of rt.values())N.level=0,N.write();for(const N of _e.values())N.power=0;Rt({stagger:!0}),gt(),Tt.az=Tt.goal.az-16,Tt.el=Tt.goal.el+9,Tt.dist=Tt.goal.dist*1.28,Tt.target.copy(Tt.goal.target),Ve(4)},setRunning(N){ns=N,N?Ve(4):Ze&&(cancelAnimationFrame(Ze),Ze=0)},renderer:p,dispose({keepRenderer:N=!1}={}){Te(),m.abort(),ns=!1,Ze&&cancelAnimationFrame(Ze),Ze=0,It.dispose(),Bt(),Ft?.dispose(),bt?.dispose();for(const mt of U)mt.dispose();if(!N){p.dispose(),p.forceContextLoss();return}const K=new Set,ot=mt=>{mt&&!K.has(mt)&&(K.add(mt),mt.dispose())};T.traverse(mt=>{ot(mt.geometry);for(const At of[].concat(mt.material||[]))if(!e2(At)){for(const Zt of Object.values(At))Zt?.isTexture&&!Zt.userData.shared&&ot(Zt);ot(At)}mt.isLight&&mt.shadow?.map&&mt.shadow.dispose()}),T.environment?.isTexture&&ot(T.environment),T.background?.isTexture&&ot(T.background)},settle(N=6){for(let K=0;K<N;K+=.05){kt(.05),pe(.05);for(const ot of rt.values())ot.update(.05);for(const ot of _e.values())ot.update(.05)}for(const K of Lt)K.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Ns(0)}},eh=N=>G+(_b[N.wall]??0);function nh(N){return N.kind==="room"?t.rooms.find(K=>K.id===N.id)?.level:(N.kind==="ac"?_e:rt).get(N.id)?.cfg.level}return Rt({instant:!0}),Jr(),kt(0,!0),Qr}const _b={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,c]of Object.entries(a))o.style.setProperty(l,c);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Xn=(n,t,e)=>Math.min(e,Math.max(t,n));function Er({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const c=v("div.slider-fill"),d=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},c,d),u=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{u.style.setProperty("--p",String(Xn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const T=h.getBoundingClientRect(),M=T.height,w=Xn((b.clientX-T.left-M/2)/(T.width-M),0,1),L=n+w*(t-n);return Xn(Math.round(L/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),u.classList.add("dragging");const T=p(b);T!==f&&g(T)}),h.addEventListener("pointermove",b=>{if(!u.classList.contains("dragging"))return;const T=p(b);T!==f&&g(T)});const m=()=>u.classList.remove("dragging");return h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m),_(),{el:u,set(b){b!==f&&!u.classList.contains("dragging")&&(f=b,_())}}}function xb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const c=n.getBoundingClientRect(),d=t.getBoundingClientRect(),h=s.offsetWidth,u=s.offsetHeight,f=d.top-c.top<u+16,g=Xn(d.right-c.left-h,10,c.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${d.bottom-c.top+8}px`:`${d.top-c.top-u-8}px`;const _=Xn((d.left+d.width/2-c.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function yb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Uc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Oc=.12;function Mb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(c,d,h)=>{i.classList.remove("empty"),e.style.left=`${c*100}%`,e.style.top=`${d*100}%`,e.style.background=h},r=c=>{const d=c&&yb(c);if(!d){i.classList.add("empty");return}o(d.h/360,Xn((1-d.s)/(1-Oc),0,1),Uc(d.h,d.s,1))},a=c=>{const d=i.getBoundingClientRect(),h=Xn((c.clientX-d.left)/d.width,0,1),u=Xn((c.clientY-d.top)/d.height,0,1),f=Uc(Math.min(359.9,h*360),1-u*(1-Oc),1);o(h,u,f),t(f)};i.addEventListener("pointerdown",c=>{try{i.setPointerCapture(c.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(c)}),i.addEventListener("pointermove",c=>{s&&a(c)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",c=>{const d={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[c.key];if(!d)return;c.preventDefault();const h=Xn((parseFloat(e.style.left)||0)/100+d[0],0,1),u=Xn((parseFloat(e.style.top)||0)/100+d[1],0,1),f=Uc(Math.min(359.9,h*360),1-u*(1-Oc),1);o(h,u,f),t(f)}),r(n),{el:i,set(c){s||r(c)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=O0(s);i.appendChild(o)}),i},wb=(n,t={})=>{const i={...bb,...t};return O0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],ap={wxCloud:ow,wxCloudSun:sw,wxCloudMoon:ew,wxRain:nw,wxDrizzle:jb,wxStorm:tw,wxSnow:iw,wxFog:Jb,wxHail:Qb,wxArrow:Ww,wxGauge:xw,wxWind:CS,pin:Bw,power:tS,sun:op,sofa:gS,film:pw,moon:$w,door:cw,ceiling:Tw,pendant:Pw,spots:Qf,floor:Cw,table:Aw,strip:sp,chandelier:yw,sconce:Lw,track:_S,linear:tp,cove:Kw,mirror:eS,garden:mw,downlight:Kb,pictureLight:_w,stepLight:vw,uplight:SS,lantern:Rw,cluster:Eb,ring:RS,flood:op,utensils:US,pencil:jw,wand:kS,car:Fb,evCharger:fw,curtain:Yw,shutter:Nb,cool:mS,heat:Jf,dry:hw,fan:kc,auto:iS,wind:HS,leaf:Nw,down:Gb,back:Vb,plus:Qw,minus:tp,thermo:TS,sliders:fS,check:Hb,home:ww,settings:lS,ac:jf,folder:gw,plug:ep,dim:wS,bright:bS,tv:DS,bed:Db,palette:qw,sparkles:sp,close:GS,shield:cS,link:Uw,copy:aw,chat:Gw,book:Ub,terminal:ES,rotate:sS,globe:Mw,laptop:Dw,clock:Zb,box:Fc,download:dw,undo:IS,activity:Sb,key:Ew,external:Rb,camera:Ob,stop:MS,homeassistant:Sw,phone:pS,radar:np,ok:Yb,alert:qb,next:$b,unlink:NS,spinner:Fw,bridge:ip,bulb:Qf,list:Ow,trash:LS,fit:rS,redo:nS,map:zw,opening:lw,furniture:Ab,layers:Iw,stairs:Xb,rotateCw:oS,zoomIn:WS,zoomOut:XS,split:yS,duplicate:rw,window:Tb,room:xS,switch:AS,outlet:ep,ceilingFan:kc,speaker:vS,soundbar:Pb,appliance:Fc,washer:rp,dryer:rp,fridge:Fc,maximize:Hw,minimize:Vw,lock:kw,presence:np,bike:Ib,floorFan:kc,zap:$S,chart:Bb,pie:zb,arrowDown:Cb,arrowUp:Lb,router:ip,network:Xw,wifi:zS,wifiOff:BS,cctv:kb,hdd:bw,server:aS,leak:uw,gas:Jf,co2:jf,valve:VS,siren:dS,warning:PS,volume:OS,muted:FS,play:Jw,pause:Zw,skipBack:uS,skipFwd:hS,up:Wb};function Et(n,t=18,e=1.8){const i=wb(ap[n]||ap.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Jd="house3d.theme",oo={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},qu="acs";let Qd=qu;const tu=new Set;function eu(){try{return localStorage.getItem(Jd)}catch{return null}}function F0(){const n=eu();return oo[n]?n:oo[Qd]?Qd:qu}function nu(){return oo[F0()]}function qS(n){return tu.add(n),()=>tu.delete(n)}let lp=!1;function YS(){if(lp)return;lp=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Yu(){const n=F0(),t=oo[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(YS(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of tu)i(t,n);return t}function KS(n){return Qd=oo[n]?n:qu,Yu()}function cp(n){try{n&&oo[n]?localStorage.setItem(Jd,n):localStorage.removeItem(Jd)}catch{}return Yu()}const $s={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},k0=new Set(["on","home","online","connected","true","up"]);function ZS(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=ke()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:k0.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function dp(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function jS(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const c=v("div.nm-title"),d=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",c,d),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>M()},Et("close",18,2.2))),o),n.append(s);let u=0,f=!1;const g=()=>new Map(e.nodes.map(w=>[w.id,w])),_=w=>e.nodes.filter(L=>(L.parent||"internet")===w);function p(){const w=o.clientWidth||s.clientWidth||800,L=w<600,z=L?Math.max(118,Math.floor((w-24-116)/2)):230,E=L?50:52,x=L?58:64,S=L?54:132,k=w/2,O=[],G=A=>{for(const F of _(A))$s[F.type]?.hub&&(O.push(F),G(F.id))};G("internet");const H=[];let U=120;const B=new Map([["internet",{x:L?36:k,y:46,r:26}]]);if(L){const y=w-78-12,D=56;U=108;for(const P of O){const Y=P.type==="isp"?22:26;B.set(P.id,{x:36,y:U+Y,r:Y,side:!0}),U+=Y*2+14;for(const et of _(P.id).filter(rt=>!$s[rt.type]?.hub))H.push({n:et,x:78,y:U,w:y,h:48,side:1}),B.set(et.id,{x:78,y:U+24,card:!0,bus:36}),U+=D;U+=18}return{W:w,H:U+20,cx:36,hubs:O,placed:H,pos:B,phone:L}}for(const A of O){const F=_(A.id).filter(Pt=>!$s[Pt.type]?.hub),y=F.filter((Pt,W)=>W%2===0),D=F.filter((Pt,W)=>W%2===1),Y=Math.max(y.length,D.length,1)*x,et=U+Math.max(Y/2,50),rt=A.type==="isp"?26:34;B.set(A.id,{x:k,y:et,r:rt});const St=(Pt,W)=>Pt.forEach((J,Lt)=>{const qt=et-(Pt.length-1)*x/2+Lt*x-E/2,ut=W<0?k-S-z:k+S;H.push({n:J,x:ut,y:qt,w:z,h:E,side:W}),B.set(J.id,{x:W<0?ut+z:ut,y:qt+E/2,card:!0})});St(y,-1),St(D,1),U=et+Math.max(Y/2,50)+(L?70:74)}return{W:w,H:U+20,cx:k,hubs:O,placed:H,pos:B,phone:L}}function m(){if(!e)return;const w=p(),L=g(),z=new Map(e.nodes.map(y=>[y.id,ZS(y,i)])),E=y=>{let D=L.get(y)?.parent;for(;D&&D!=="internet";){if(z.get(D)?.status==="off")return!1;D=L.get(D)?.parent}return!0},x=y=>{const D=z.get(y);return E(y)?D.status:"lost"},S=e.internet?(()=>{const y=ke()?.states?.[e.internet];return y?k0.has(String(y.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${w.H}px`,l.setAttribute("viewBox",`0 0 ${w.W} ${w.H}`),l.setAttribute("width",w.W),l.setAttribute("height",w.H);const k=[],O=(y,D,P,Y)=>{const et=w.pos.get(y),rt=w.pos.get(D);if(!et||!rt)return;let St;if(rt.card&&rt.bus!=null)St=`M${et.x},${et.y+(et.r||0)} L${et.x},${rt.y-12} Q${et.x},${rt.y} ${et.x+12},${rt.y} L${rt.x},${rt.y}`;else if(rt.card){const Pt=et.x+Math.sign(rt.x-et.x)*(et.r||0),W=(Pt+rt.x)/2;St=`M${Pt},${et.y} C${W},${et.y} ${W},${rt.y} ${rt.x},${rt.y}`}else St=`M${et.x},${et.y+(et.r||0)} L${rt.x},${rt.y-(rt.r||0)}`;k.push(`<path class="nm-wire ${P}" d="${St}"/><path class="nm-flow ${P}" d="${St}"/>`)};for(const y of e.nodes)O(y.parent||"internet",y.id,`${x(y.id)}${(y.parent||"internet")==="internet"&&S==="off"?" off":""}${$s[y.type]?.hub?" trunk":""}`);l.innerHTML=k.join("");for(const y of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))y.remove();const G=w.pos.get("internet");r.append(v(`div.nm-globe.${S}`,{style:{left:`${G.x}px`,top:`${G.y}px`}},Et("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const y of w.hubs){const D=w.pos.get(y.id),P=z.get(y.id),Y=x(y.id);r.append(v(`div.nm-node.${Y}${y.type==="isp"?".isp":""}${D.side?".side":""}`,{style:{left:`${D.x}px`,top:`${D.y}px`,"--r":`${D.r}px`},onclick:()=>b(y)},v("span.nm-hub",Et($s[y.type].icon,y.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",y.name),v("small",Y==="off"?`Down${P.since?` · ${dp(P.since)}`:""}`:Y==="lost"?"Unreachable":y.model||$s[y.type].name))))}for(const y of w.placed){const D=z.get(y.n.id),P=x(y.n.id),Y=P==="off"?`Not answering${D.since?` · ${dp(D.since)}`:""}`:P==="lost"?"Unreachable":P==="unknown"?"No data":[y.n.ip,D.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${P}${y.side<0?".left":".right"}`,{style:{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`},onclick:()=>b(y.n)},v("span.nm-ico",Et(P==="off"&&y.n.type==="ap"?"wifiOff":$s[y.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",y.n.name),v("small",Y)),v("span.nm-dot")))}const H=e.nodes.filter(y=>x(y.id)==="off"),U=e.nodes.filter(y=>x(y.id)==="lost");c.textContent="Network",d.replaceChildren(S==="off"?v("span.bad","No internet"):H.length?v("span.bad",`${H.length} not working · ${H.map(y=>y.name).join(", ")}${U.length?` · ${U.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const B=y=>{const D=y&&ke()?.states?.[y],P=Number(D?.state);return Number.isFinite(P)?Math.round(P):null},A=B(e.download),F=B(e.upload);h.replaceChildren(...A!=null||F!=null?[v("span",Et("arrowDown",14,2.4),`${A??"–"}`),v("span",Et("arrowUp",14,2.4),`${F??"–"}`),v("small","Mbit/s")]:[])}function b(w){w.entity||(i.has(w.id)?i.delete(w.id):i.add(w.id),m())}function T(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),m(),clearInterval(u),u=setInterval(m,3e3))}function M(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(u)}return window.addEventListener("resize",()=>{f&&m()}),window.addEventListener("keydown",w=>{f&&w.key==="Escape"&&M()}),{open:T,close:M,get isOpen(){return f},available:!!e?.nodes?.length}}const B0={t1:.68,t2:.87,t3:1.06,t4:1.74,t5:2.18,t6:2.35,t7:2.89,from:"August 2026"};function _r(n,t=B0){const e=Math.max(0,n);return e<=50?e*t.t1:e<=100?50*t.t1+(e-50)*t.t2:e<=650?Math.min(e,200)*t.t3+Math.max(0,Math.min(e,350)-200)*t.t4+Math.max(0,e-350)*t.t5:e<=1e3?e*t.t6:e*t.t7}const up=[50,100,200,350,650,1e3],Pr={ceiling:18,pendant:12,spots:18,floor:10,table:7,strip:9,chandelier:40,sconce:6,track:24,linear:18,cove:9,mirror:12,garden:8,downlight:7,pictureLight:6,stepLight:2,uplight:8,lantern:8,cluster:20,ring:24,flood:30},JS=new Set(["strip","cove","linear"]),QS={tv:90,soundbar:25,speaker:10,fan:45,floorFan:45,ceilingFan:55,washer:500,dryer:2e3,fridge:60,appliance:300,bike:250,evCharger:7e3},z0=1200;function Bc(n){return Number.isFinite(n.watts)&&n.watts>0?n.watts:n.kind==="ac"||n.ac?z0:Pr[n.type]!=null?JS.has(n.type)?Pr[n.type]*(n.length||1):Pr[n.type]:QS[n.type]??0}const tE=(n,t)=>n==="climate"?t!=="off"&&t!=="unavailable"&&t!=="unknown":n==="media_player"?!["off","standby","unavailable","unknown"].includes(t):t==="on";function eE(n,t){const e=t.a||{};return n==="light"?Number.isFinite(e.brightness)?Math.max(.05,e.brightness/255):1:n==="climate"?e.hvac_action?["cooling","heating","drying"].includes(e.hvac_action)?1:e.hvac_action==="fan"?.08:.05:.65:1}const Vo=["Air conditioning","Lighting","Devices"];async function nE(n,t,e){const i=Math.ceil((e-t)/864e5)||1,s=Array.from({length:Math.max(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())},()=>[0,0,0]),o=new Array(24).fill(0),r=(u,f,g,_)=>{const p=Vo.indexOf(_);for(let m=u;m<f;){const b=new Date(m),T=Math.min(f,new Date(b.getFullYear(),b.getMonth(),b.getDate(),b.getHours()+1).getTime()),M=(T-m)/36e5*g,w=Math.floor((new Date(b.getFullYear(),b.getMonth(),b.getDate())-t)/864e5);s[w]&&(s[w][p]+=M/1e3),o[b.getHours()]+=M/1e3,m=T}},a=ke(),l=[...new Set(n.map(u=>u.entity))],c=l.length?await a.callWS({type:"history/history_during_period",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):{};let d=e.getTime();const h=new Map;for(const u of n){const f=c[u.entity]||[],g=u.entity.split(".")[0];let _=0,p=0,m=null,b={};for(let T=0;T<f.length;T++){const M=f[T];M.a&&(b={...b,...M.a});const w=Math.max(t.getTime(),(M.lu??M.lc)*1e3),L=Math.min(e.getTime(),T+1<f.length?(f[T+1].lu??f[T+1].lc)*1e3:e.getTime());if(T===0&&(d=Math.min(d,w)),L<=w||!tE(g,M.s))continue;const z=(L-w)/36e5,E=u.watts*eE(g,{a:b});_+=z,p+=z*E,r(w,L,E,u.cat),m=L}h.set(u.id,{hours:_,kwh:p/1e3,lastOn:m})}return{usage:h,firstData:new Date(d),daily:s,hourly:o}}async function iE(n,t,e,i){const s=ke(),o=n.filter(h=>h.cat==="Lighting");if(!o.length)return{count:0,kwh:0,byAuto:new Map};let r=[];try{r=await s.callWS({type:"logbook/get_events",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:[...new Set(o.map(h=>h.entity))]})}catch{}const a=new Map;for(const h of r)a.has(h.entity_id)||a.set(h.entity_id,[]),a.get(h.entity_id).push(h);let l=0,c=0;const d=new Map;for(const h of o){const u=(a.get(h.entity)||[]).sort((f,g)=>f.when-g.when);u.forEach((f,g)=>{if(f.state!=="off"||!(f.context_domain==="automation"||f.context_event_type==="automation_triggered"))return;const _=u.slice(g+1).find(M=>M.state==="on"),p=_?_.when*1e3:e.getTime(),b=Math.min(i,Math.max(0,(p-f.when*1e3)/36e5))*h.watts/1e3;l++,c+=b;const T=f.context_name||"An automation";d.set(T,(d.get(T)||0)+b)})}return{count:l,kwh:c,byAuto:d}}const sE="http://www.w3.org/2000/svg",Je=(n,t={},e=[])=>{const i=document.createElementNS(sE,n);for(const[s,o]of Object.entries(t))i.setAttribute(s,o);for(const s of e)i.append(s);return i},Qs=["ac","light","dev"],H0=n=>{if(!(n>0))return 1;const t=n/4,e=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(s=>s*e).find(s=>s>=t)*4},hp=(n,t,e,i,s)=>(s=Math.min(s,e/2,i),`M${n},${t+i}V${t+s}Q${n},${t} ${n+s},${t}H${n+e-s}Q${n+e},${t} ${n+e},${t+s}V${t+i}Z`);function oE(n,{days:t,perDay:e,month:i,start:s,tip:o}){const u=n.slice(0,t.total).map(T=>T.reduce((M,w)=>M+w,0)),f=H0(Math.max(...u,i===0?e:0,.001)),g=t.total,_=676/g,p=Math.max(2,_*.22),m=T=>12+264*(1-T/f),b=Je("svg",{viewBox:"0 0 720 300",class:"en-chart",role:"img","aria-label":"Energy each day"});for(let T=0;T<=4;T++){const M=f*T/4;b.append(Je("line",{x1:36,x2:712,y1:m(M),y2:m(M),class:"en-grid"}));const w=f/4,L=w>=1?0:w>=.1?1:w>=.01?2:3;b.append(Je("text",{x:30,y:m(M)+3,class:"en-axis","text-anchor":"end"},[document.createTextNode(M.toFixed(L))]))}for(let T=0;T<g;T++){const M=36+T*_+p/2,w=_-p,L=new Date(s.getFullYear(),s.getMonth(),T+1),z=i===0&&T>=t.done,E=Je("g",{class:`en-bar${z?" future":""}`});if(z)E.append(Je("path",{d:hp(M,m(e),w,m(0)-m(e),4),class:"en-proj"}));else{let S=0;const k=n[T].map((O,G)=>({v:O,ci:G})).filter(O=>O.v>0);k.forEach((O,G)=>{const H=m(S),U=m(S+O.v),B=G===k.length-1,A=Math.max(0,H-U-(G?2:0));E.append(B?Je("path",{d:hp(M,U,w,A,4),class:`en-fill ${Qs[O.ci]}`}):Je("rect",{x:M,y:U,width:w,height:A,class:`en-fill ${Qs[O.ci]}`})),S+=O.v})}const x=Je("rect",{x:36+T*_,y:12,width:_,height:264,class:"en-hit"});x.addEventListener("pointerenter",S=>o.show(S,z?`<b>${L.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b><span>about ${ai(e)} (projected)</span>`:`<b>${L.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b>${Vo.map((k,O)=>n[T][O]>0?`<span><i class="${Qs[O]}"></i>${k} ${ai(n[T][O])}</span>`:"").join("")}<span class="t">Total ${ai(u[T])}</span>`)),x.addEventListener("pointermove",S=>o.move(S)),x.addEventListener("pointerleave",()=>o.hide()),E.append(x),b.append(E),(T===0||(T+1)%5===0)&&b.append(Je("text",{x:36+T*_+_/2,y:293,class:"en-axis","text-anchor":"middle"},[document.createTextNode(String(T+1))]))}return i===0&&t.done<g&&b.append(Je("text",{x:712,y:m(e)-5,class:"en-axis en-projlabel","text-anchor":"end"},[document.createTextNode("projected")])),b}function rE(n,t){const r=2*Math.PI*62,a=Je("svg",{viewBox:"0 0 160 160",class:"en-donut",role:"img","aria-label":"Share by kind"});a.append(Je("circle",{cx:80,cy:80,r:62,class:"en-donut-track","stroke-width":20}));let l=0;for(const c of n){const d=c.kwh/(t||1)*r,h=n.length>1?Math.min(3,d/2):0;a.append(Je("circle",{cx:80,cy:80,r:62,class:`en-donut-seg ${Qs[Vo.indexOf(c.c)]}`,"stroke-width":20,"stroke-dasharray":`${Math.max(0,d-h)} ${r}`,"stroke-dashoffset":String(-l),transform:"rotate(-90 80 80)"})),l+=d}return a.append(Je("text",{x:80,y:78,class:"en-donut-big","text-anchor":"middle"},[document.createTextNode(ai(t).replace(" kWh",""))])),a.append(Je("text",{x:80,y:96,class:"en-axis","text-anchor":"middle"},[document.createTextNode("kWh")])),a}function aE(n,t,e){const c=n.map(T=>T/Math.max(1,t)),d=H0(Math.max(...c,.001)),h=T=>8+344*T/23,u=T=>14+114*(1-T/d),f=c.map((T,M)=>`${M?"L":"M"}${h(M).toFixed(1)},${u(T).toFixed(1)}`).join(""),g=Je("svg",{viewBox:"0 0 360 150",class:"en-chart en-hours",role:"img","aria-label":"Average use by hour of the day"});g.append(Je("line",{x1:8,x2:352,y1:u(0),y2:u(0),class:"en-grid"})),g.append(Je("path",{d:`${f}L${h(23)},${u(0)}L${h(0)},${u(0)}Z`,class:"en-area"})),g.append(Je("path",{d:f,class:"en-line"}));for(const T of[0,6,12,18,23])g.append(Je("text",{x:h(T),y:144,class:"en-axis","text-anchor":T===0?"start":T===23?"end":"middle"},[document.createTextNode(T===23?"24":String(T).padStart(2,"0"))]));const _=c.indexOf(Math.max(...c));g.append(Je("circle",{cx:h(_),cy:u(c[_]),r:4,class:"en-peak"})),g.append(Je("text",{x:Math.min(350,Math.max(38,h(_))),y:u(c[_])-7,class:"en-axis en-peaklabel","text-anchor":"middle"},[document.createTextNode(`peak ${String(_).padStart(2,"0")}:00`)]));const p=Je("line",{y1:14,y2:128,class:"en-cross",visibility:"hidden"}),m=Je("circle",{r:4,class:"en-peak",visibility:"hidden"});g.append(p,m);const b=Je("rect",{x:0,y:0,width:360,height:150,class:"en-hit"});return b.addEventListener("pointermove",T=>{const M=g.getBoundingClientRect(),w=Math.max(0,Math.min(23,Math.round(((T.clientX-M.left)/M.width*360-8)/(344/23))));p.setAttribute("x1",h(w)),p.setAttribute("x2",h(w)),p.setAttribute("visibility","visible"),m.setAttribute("cx",h(w)),m.setAttribute("cy",u(c[w])),m.setAttribute("visibility","visible"),e.show(T,`<b>${String(w).padStart(2,"0")}:00–${String((w+1)%24).padStart(2,"0")}:00</b><span>${ai(c[w])} on an average day</span>`)}),b.addEventListener("pointerleave",()=>{e.hide(),p.setAttribute("visibility","hidden"),m.setAttribute("visibility","hidden")}),g.append(b),g}function lE(n){const s=2*Math.PI*34;return Je("svg",{viewBox:"0 0 84 84",class:"en-ring"},[Je("circle",{cx:42,cy:42,r:34,class:"en-ring-track"}),Je("circle",{cx:42,cy:42,r:34,class:"en-ring-fill","stroke-dasharray":`${Math.min(100,n)/100*s} ${s}`,transform:"rotate(-90 42 42)"}),Je("text",{x:42,y:48,class:"en-ring-txt","text-anchor":"middle"},[document.createTextNode(`${Math.round(n)}%`)])])}const Ws=n=>`${n>=100?Math.round(n).toLocaleString("en-US"):n.toFixed(n>=10?0:1)} EGP`,ai=n=>`${n>=100?Math.round(n):n.toFixed(n>=10?1:2)} kWh`,zc=n=>n>=10?`${Math.round(n)} h`:n>=1?`${n.toFixed(1)} h`:`${Math.round(n*60)} min`;function cE(n,t){const e=v("div.netmap.energy.hidden",{role:"dialog","aria-label":"Energy"}),i=v("div.nm-scroll.en-body"),s=v("div.nm-sum"),o=v("div.en-tabs");e.append(v("div.nm-head",v("div",v("div.nm-title","Energy"),s),o,v("button.round.nm-close",{"aria-label":"Close energy",onclick:()=>f()},Et("close",18,2.2))),i),n.append(e);const r=v("div.en-tip",{hidden:!0});e.append(r);const a={show(g,_){r.innerHTML=_,r.hidden=!1,this.move(g)},move(g){const _=e.getBoundingClientRect(),p=g.clientX-_.left,m=g.clientY-_.top,b=r.offsetWidth;r.style.left=`${Math.min(_.width-b-8,Math.max(8,p+14))}px`,r.style.top=`${Math.max(8,m-r.offsetHeight-12)}px`},hide(){r.hidden=!0}};let l=!1,c=0;function d(){const g=ke(),_=[],p=new Set;new Map(t.lights.map(m=>[m.id,m]));for(const m of t.lights){const b=m.link?.service==="homeassistant"&&m.link.id;if(!b||!g?.states?.[b])continue;let T=Bc(m);if(m.plate&&(T=t.lights.filter(w=>w.poweredBy===m.id).reduce((w,L)=>w+Bc(L),0)||(Number.isFinite(m.watts)?m.watts:0)),!T||["leak","gas","co2","valve","siren","presence","curtain","shutter"].includes(m.type))continue;p.add(b);const M=Pr[m.type]!=null||m.plate&&t.lights.some(w=>w.poweredBy===m.id&&Pr[w.type]!=null);_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:T,cat:M?"Lighting":"Devices",energy:m.energy||null,plan:!0})}for(const m of t.acs){const b=m.link?.id;!b||!g?.states?.[b]||p.has(b)||(p.add(b),_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:Bc({...m,ac:!0}),cat:"Air conditioning",energy:m.energy||null,plan:!0}))}if(t.energyAll!==!1)for(const[m,b]of Object.entries(g?.states||{})){if(p.has(m))continue;const T=m.split(".")[0];T!=="light"&&T!=="climate"||Array.isArray(b.attributes?.entity_id)||_.push({id:m,name:b.attributes?.friendly_name||m,room:null,entity:m,watts:T==="climate"?z0:10,cat:T==="climate"?"Air conditioning":"Lighting",plan:!1})}return _}async function h(){const g=new Date,_=new Date(g.getFullYear(),g.getMonth()-c,1),p=c?new Date(g.getFullYear(),g.getMonth(),1):g,m=_.toLocaleString("en-US",{month:"long",year:"numeric"});o.replaceChildren(v(`button.pill${c===0?".on":""}`,{onclick:()=>{c=0,h()}},"This month"),v(`button.pill${c===1?".on":""}`,{onclick:()=>{c=1,h()}},"Last month")),s.textContent=`${m} · working it out…`,i.replaceChildren(v("div.en-loading","Reading Home Assistant’s history…"));const b=d();if(!b.length){s.textContent=m,i.replaceChildren(v("div.en-empty","No lamps or ACs linked to Home Assistant yet."));return}let T,M,w,L,z;try{({usage:T,firstData:M,daily:L,hourly:z}=await nE(b,_,p)),w=await iE(b,_,p,t.energySaveCap||2)}catch(ut){i.replaceChildren(v("div.en-empty",`Could not read the history: ${ut.message||ut}`));return}if(!l)return;const E=b.map(ut=>({...ut,...T.get(ut.id)})).filter(ut=>ut.hours>.01).sort((ut,jt)=>jt.kwh-ut.kwh),x=E.reduce((ut,jt)=>ut+jt.kwh,0),S=Math.max(1/24,(p-Math.max(_.getTime(),M.getTime()))/864e5),k=new Date(_.getFullYear(),_.getMonth()+1,0).getDate(),O=(p-_)/864e5,G=M.getTime()-_.getTime()>864e5,H=c===0?x/S*k:x,U=_r(H),B=["Air conditioning","Lighting","Devices"].map(ut=>({c:ut,kwh:E.filter(jt=>jt.cat===ut).reduce((jt,he)=>jt+he.kwh,0)})).filter(ut=>ut.kwh>0),A=B.find(ut=>ut.c==="Lighting")?.kwh||0;s.textContent=`${m}${G?` · history from ${M.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}`;const F=v("div.en-big",v("div.en-stat",v("small",c===0?"Used so far":"Used"),v("b",ai(x)),v("span",`${E.length} devices measured`)),c===0?v("div.en-stat",v("small","By the end of the month"),v("b",ai(H)),v("span",`at today’s pace · ${ai(x/S)} a day`)):null,v("div.en-stat.money",v("small",c===0?"Bill for this (estimate)":"Cost (estimate)"),v("b",Ws(U)),v("span",`home tariff, ${B0.from}`))),y=c===0?Math.min(k,Math.floor((p-_)/864e5)+1):k,D=v("div.en-legend",...B.map(ut=>v("span",v(`i.${Qs[Vo.indexOf(ut.c)]}`),v("b",ut.c),v("small",`${Math.round(ut.kwh/(x||1)*100)}% · ${ai(ut.kwh)}`)))),P=v("div.en-charts",v("div.en-card.en-daily",v("div.en-card-head",Et("chart",18,2.2),v("b","Each day"),v("small","kWh")),v("div.en-legend.inline",...B.map(ut=>v("span",v(`i.${Qs[Vo.indexOf(ut.c)]}`),ut.c))),oE(L,{days:{total:k,done:y-1},perDay:x/S,month:c,start:_,tip:a})),v("div.en-card.en-split",v("div.en-card-head",Et("pie",18,2.2),v("b","Where it goes")),v("div.en-split-body",rE(B,x),D)),v("div.en-card.en-hourcard",v("div.en-card-head",Et("clock",18,2.2),v("b","Through the day"),v("small","average day")),aE(z,S,a))),Y=v("div.en-card.en-save",v("div.en-card-head",Et("leaf",18,2.2),v("b","Saved by automations")),w.count?[v("div.en-save-row",lE(w.kwh/(A+w.kwh||1)*100),v("div.en-save-big",v("b",ai(w.kwh)),v("span",`${Ws(_r(H+w.kwh*(c===0?k/S:1))-U)} saved · ${Math.round(w.kwh/(A+w.kwh||1)*100)}% of the lighting`))),v("p",`Motion sensors and timers turned lamps off ${w.count} times. Counted as if each lamp would otherwise have stayed on until it was next used, at most ${t.energySaveCap||2} h.`),v("div.en-autos",...[...w.byAuto.entries()].sort((ut,jt)=>jt[1]-ut[1]).slice(0,4).map(([ut,jt])=>v("div",v("span",ut),v("b",ai(jt)))))]:v("p","No lamp was switched off by an automation in this period. Motion sensors in corridors, bathrooms and stairs, or an auto-off timer, are where lamps are most often left on.")),et=[],rt=E[0];rt&&x>0&&et.push(`${rt.name} used the most: ${Math.round(rt.kwh/x*100)}% (${ai(rt.kwh)}, ${zc(rt.hours)}).`);const St=E.filter(ut=>ut.cat==="Air conditioning");St.length&&et.push(`ACs are ${Math.round(St.reduce((ut,jt)=>ut+jt.kwh,0)/(x||1)*100)}% of the total. A degree warmer when cooling, and switching them off with the windows or when nobody is in, cut this the most.`);const Pt=E.filter(ut=>ut.cat==="Lighting"&&ut.hours/Math.max(1,S)>8).slice(0,3);Pt.length&&et.push(`On more than 8 hours a day: ${Pt.map(ut=>`${ut.name} (${zc(ut.hours/Math.max(1,S))}/day)`).join(", ")}. A motion sensor or an auto-off timer would catch these.`);const W=up.find(ut=>H<ut&&H>ut*.85)??up.find(ut=>H>ut&&H<ut*1.12);if(c===0&&W){const ut=Math.min(H,W-1);et.push(H>W?`On course for ${Math.round(H)} kWh, just over the ${W} kWh line: ${Math.ceil(H-W+1)} kWh less this month would bring the bill to about ${Ws(_r(W-1))} instead of ${Ws(U)}.`:`On course for ${Math.round(H)} kWh, close to the ${W} kWh line: crossing it would raise the bill from about ${Ws(_r(ut))} to ${Ws(_r(W+1))}.`)}G&&et.push(`Home Assistant keeps only ${Math.max(1,Math.round(O-(M-_)/864e5))} days of history here, so the month is worked out from them. Keeping 35 days (recorder → purge_keep_days) gives whole months.`);const J=(ut,jt,...he)=>v("div.en-card",v("div.en-card-head",Et(jt,18,2.2),v("b",ut)),...he),Lt=E[0]?.kwh||1,qt=v("div.en-list",...E.slice(0,40).map(ut=>v(`div.en-row.${ut.cat.split(" ")[0].toLowerCase()}`,v("span.en-name",v("b",ut.name),v("small",`${ut.cat}${ut.plan?"":" · not on the plan"} · ${ut.watts} W`),v("span.en-meter",v(`i.${Qs[Vo.indexOf(ut.cat)]}`,{style:{width:`${Math.max(1.5,ut.kwh/Lt*100)}%`}}))),v("span.en-h",zc(ut.hours)),v("span.en-k",ai(ut.kwh)),v("span.en-c",Ws(ut.kwh*(U/(H||1)))))));i.replaceChildren(v("div.en-wrap",F,P,v("div.en-grid",Y,J("What would help","sparkles",v("ul.en-tips",...et.map(ut=>v("li",ut))))),J("Each device","list",v("div.en-row.en-headrow",v("span.en-name","Device"),v("span.en-h","On"),v("span.en-k","Energy"),v("span.en-c","Cost")),qt),v("p.en-note","Worked out from how long each device was on in Home Assistant and its power (set it per device in the editor; LED lamps and 1.5 HP ACs are assumed otherwise). The cost is the home tariff for this energy alone, not the whole meter.")))}function u(){l=!0,e.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),h()}function f(){l=!1,e.classList.add("hidden"),document.documentElement.classList.remove("netmap-open")}return window.addEventListener("keydown",g=>{l&&g.key==="Escape"&&f()}),{open:u,close:f}}let oi=null,$o=null;function dE(n=.22){if(!$o)try{oi||=new(window.AudioContext||window.webkitAudioContext),oi.state==="suspended"&&oi.resume();const t=oi.createGain();t.gain.value=0,t.gain.linearRampToValueAtTime(n,oi.currentTime+.25);const e=oi.createBiquadFilter();e.type="lowpass",e.frequency.value=2400,e.connect(t),t.connect(oi.destination);const i=oi.createOscillator();i.type="triangle",i.frequency.value=.62;const s=oi.createGain();s.gain.value=400,i.connect(s);const o=[["sawtooth",0],["square",6]].map(([r,a])=>{const l=oi.createOscillator();l.type=r,l.frequency.value=1050,l.detune.value=a,s.connect(l.frequency);const c=oi.createGain();return c.gain.value=r==="square"?.35:.5,l.connect(c),c.connect(e),l.start(),l});i.start(),$o={out:t,lfo:i,voices:o}}catch{$o=null}}function uE(){if(!$o||!oi)return;const{out:n,lfo:t,voices:e}=$o;$o=null;const i=oi.currentTime;n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(n.gain.value,i),n.gain.linearRampToValueAtTime(0,i+.2),setTimeout(()=>{try{t.stop(),e.forEach(s=>s.stop()),n.disconnect()}catch{}},300)}const iu="house3d:kiosk",su="house3d-kiosk",hE=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,fE=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function G0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function fp(n,t){if(!n||n.getElementById(su))return!!n;const e=document.createElement("style");return e.id=su,e.textContent=t,n.appendChild(e),!0}function pp(n){n?.getElementById(su)?.remove()}const Ku=()=>{try{return localStorage.getItem(iu)==="1"}catch{return!1}};function V0(){const{main:n,root:t}=G0(),e=fp(n,hE),i=fp(t,fE);return e&&i}function $0(){const{main:n,root:t}=G0();pp(n),pp(t)}function pE(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function mE(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function gE(){const n=!Ku();try{n?localStorage.setItem(iu,"1"):localStorage.removeItem(iu)}catch{}return n?(pE(),{on:n,ok:V0()}):($0(),mE(),{on:n,ok:!0})}function vE(){if(Ku()){let n=0;const t=setInterval(()=>{(V0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",$0)}const cn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),Hc="house3d_auto_",_E=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Gc=n=>String(Math.abs(n)).padStart(2,"0"),Xr=n=>JSON.parse(JSON.stringify(n??null)),tn=n=>n==null?[]:Array.isArray(n)?n:[n],us=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Li=null,qa=null;function ou(){return Li?Promise.resolve(Li):qa||(qa=(async()=>{const n=ke(),t=_=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(b=>{m||(m=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),c=_=>l[`component.${_}.title`]||us(_),d={...o,...r,...a},h=(_,p,m)=>{const[b,T]=p.split(".");return d[`component.${b}.${_}.${T}.${m}`]},u=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("triggers",_,"name")||us(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:m=>h("triggers",_,`fields.${m}.name`)||us(m)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("conditions",_,"name")||us(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:m=>h("conditions",_,`fields.${m}.name`)||us(m)})),g=[];for(const[_,p]of Object.entries(n.services))for(const[m,b]of Object.entries(p)){const T=`${_}.${m}`;g.push({key:T,kind:"service",group:c(_),name:h("services",T,"name")||b.name||us(m),desc:h("services",T,"description")||b.description||"",def:b,field:M=>h("services",T,`fields.${M}.name`)||b.fields?.[M]?.name||us(M)})}return Li={triggers:u,conditions:f,actions:g,domainName:c},Li})(),qa)}function Zu(){const n=ke(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const Ml=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function W0(n){const t=tn(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||tn(i.domain).includes(e.domain))&&(!i.device_class||tn(i.device_class).includes(e.dc))):()=>!0}function Yr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Zu().filter(i);let r=e?tn(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),c=v("div.au-chips"),d=()=>{cn(c,...(e?r:r?[r]:[]).map(u=>v("span.au-chip",Ml(o.find(f=>f.id===u))||u,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==u):null,d(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const u=a.value.trim().toLowerCase(),f=(u?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(u)):o).slice(0,u?10:6);cn(l,...f.map(g=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,g.id])]:g.id,a.value="",cn(l),d(),t(r)}},v("b",g.name),v("small",g.area||g.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>cn(l),150)),d(),v("div.au-picker",c,a,l)}const kn=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>cn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},vs=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Ks=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function bl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const xE=n=>`${n<0?"-":""}${Gc(Math.floor(Math.abs(n)/3600))}:${Gc(Math.floor(Math.abs(n)%3600/60))}:${Gc(Math.abs(n)%60)}`;function Dr(n,t,{signed:e=!1}={}){const i=bl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(xE((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?kn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,vs(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),vs(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),vs(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function qr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function wl(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",vs(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return kn([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Ks(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Dr(t(),e,{signed:o.mode==="offset"});case"select":{const r=tn(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,us(a)]);if(o.multiple){const a=()=>tn(t()),l=v("div.disp-seg"),c=()=>cn(l,...r.map(([d,h])=>v(`button.pill${a().includes(d)?".on":""}`,{onclick:()=>{const u=a();e(u.includes(d)?u.filter(f=>f!==d):[...u,d]),c()}},h)));return c(),l}return r.length<=8?kn(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?kn([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):kn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Yr(t(),e,{multi:!!o.multiple,filter:W0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=tn(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const c=l.target.value;e([1,3,5].map(d=>parseInt(c.slice(d,d+2),16)))}})}case"color_temp":return v("div.au-line",vs(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=tn(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",kn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),vs(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?kn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return qr(t(),e)}}function yE(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),wl(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,c]of Object.entries(a.fields))s.push([l,c]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=Xr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Et("sliders",13),`More options (${s.length})`);for(const[l,c]of s)r.append(o(l,c));i.append(a,r)}return i}const X0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],q0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Y0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],ME={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function bE(n,t){const e=n==="trigger"?Li.triggers:n==="condition"?Li.conditions:Li.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?X0:n==="condition"?q0:Y0).map(p=>({...p,group:i,kind:"classic"})),...e],r=ME[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const c=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),d=v("div.au-groups"),h=v("div.au-cat");let u=null;const f=p=>{u.remove(),t(p)},g=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=c.value.trim().toLowerCase();cn(d,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,c.value="",_()}},b)));const m=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;cn(h,m.length?m.map(g):v("div.au-note","Nothing found"))};c.addEventListener("input",_),u=v("div.au-overlay",{onclick:p=>{p.target===u&&u.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>u.remove()},Et("close",15))),c,d,h)),_(),document.body.append(u),c.focus()}function wE(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=Xr(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function SE(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Li.actions.find(c=>c.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:Y0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Li.triggers:Li.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&tn(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?X0:q0).find(o=>o.key===e)?.name||us(e),sub:"Classic",classic:e}}const Ya=new WeakSet,EE=n=>{const t=tn(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=ke()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function Ai(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=SE(n,o),l=o.enabled===!1,c=Ya.has(o),d=EE(o),h=()=>{c?Ya.delete(o):Ya.add(o),s()};return v(`div.au-step${l?".off":""}${c?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:c?"Open":"Fold",onclick:h},Et(c?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${d?" · "+d:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},Et("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Et(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,Xr(o)),s()}},Et("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Et("close",13)))),c?null:K0(n,o,a))};function s(){cn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await ou(),bE(n,o=>{t.forEach(a=>Ya.add(a));const r=wE(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Et("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function TE(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Yr(tn(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:W0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const Sl=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function K0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?TE(t,e.it.def.target):null,yE(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),wl({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),kn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Yr(tn(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Ks(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),Ks(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Dr(t.for,i=>{bl(i)?t.for=i:delete t.for})));case"numeric_state":return Z0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Ks(tn(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return kn([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),Ks(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return qr(t,i=>Sl(t,i),4)}if(n==="condition"||e.block==="condition")return AE(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),Dr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),Ai("trigger",t.wait_for_trigger=tn(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Dr(t.timeout,i=>{bl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),kn([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),Ai("condition",t.if=tn(t.if)),v("div.au-sub","Then"),Ai("action",t.then=tn(t.then)),v("div.au-sub","Else (optional)"),Ai("action",t.else=tn(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>cn(o,s()==="count"?v("div.au-line",v("span","Times"),vs(i.count,a=>{i.count=a||1},{min:1,width:70})):Ai("condition",i[s()]=tn(i[s()])));return r(),v("div.au-fields",kn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),Ai("action",i.sequence=tn(i.sequence)))}case"parallel":return Ai("action",t.parallel=tn(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Ks(t.stop,i=>{t.stop=i}));default:return qr(t,i=>Sl(t,i),4)}}function Z0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Yr(tn(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),vs(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),vs(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function AE(n){const t=n.condition;if(t==="state"&&tn(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Yr(tn(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),kn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Dr(n.for,i=>{bl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return Z0(n);if(t==="time"){const i=()=>tn(n.weekday),s=v("div.disp-seg"),o=()=>cn(s,..._E.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(c=>c!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),wl({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),wl({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return Ai("condition",n.conditions=tn(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),Ks(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),kn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),kn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Li.conditions.find(i=>i.key===t);return e?K0("condition",n,{it:e}):qr(n,i=>Sl(n,i),4)}function CE(){const n=Zu(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(ke()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${Ml(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ml(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const j0=()=>Object.keys(ke()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function RE(n){const t=ke(),e=j0();if(!e)throw new Error("no-ai");const i=Zu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ml(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function LE(n,t){const e=ke();if(!e?.callApi||!e.user?.is_admin){cn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}ou();function i(){cn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Hc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Hc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),c=v("button.pill.primary",{onclick:()=>h()},Et("sparkles",14),"Make it"),d=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!j0()){cn(d,Et("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}c.disabled=!0,cn(d,Et("spinner",14),v("span","Thinking…"));try{const g=await RE(f);cn(d),t.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){cn(d,Et("alert",14),v("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{c.disabled=!1}}const u=(f,g)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Et("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},Et("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Et("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},Et("pencil",15)):null,g?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},Et("trash",15)):null)};cn(n,v("div.au-ai",l,v("div.au-ai-row",c,v("button.pill",{onclick:()=>s(null,null)},Et("plus",14),"Build step by step"))),d,v("div.field-label",v("span","Ideas")),v("div.au-ideas",CE().map(f=>v("button.au-idea-btn",{onclick:()=>s(Xr(f.cfg),null)},Et("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>u(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>u(f,!1))):null)}async function s(o,r){cn(n,v("div.au-note",Et("spinner",14)," Loading Home Assistant’s triggers and actions…")),await ou();const a=o?Xr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=tn(a.triggers??a.trigger),delete a.trigger,a.conditions=tn(a.conditions??a.condition),delete a.condition,a.actions=tn(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),c=v("div.au-editor");let d=!1;const h=()=>{if(d){cn(c,qr(a,T=>Sl(a,T),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),g=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=T=>T.scrollIntoView({block:"start",behavior:"smooth"}),m=v("div.au-jump"),b=()=>cn(m,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(g)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),c.addEventListener("au-changed",b),cn(c,m,f,Ai("trigger",a.triggers),g,Ai("condition",a.conditions),_,Ai("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),kn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,T=>{a.mode=T}))};async function u(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(g){t.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${f[g].error}`);return}const _=r||`${Hc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}cn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),kn([[!1,"Simple"],[!0,"JSON"]],()=>d,f=>{d=f,h()})),c,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:u},Et("check",15),"Save"))),cn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:u},Et("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&c.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Vc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),PE=["sun","moon","bed","sofa","film","utensils","door","sparkles"],ru=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],DE=[-60,-30,-15,0,15,30,60],IE=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function J0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":ru.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function NE(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Bn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function UE(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function mp(n,t,{remove:e=!1}={}){const i=ke();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=NE(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=UE(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${J0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function gp(){return structuredClone(await Dp()||await mu())}function OE(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const c=v("div.disp-seg.rt-tabs"),d=()=>c.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([T,M])=>v(`button.pill${l===T?".on":""}`,{onclick:()=>{l=T,d(),h()}},M))),h=()=>l==="autos"?LE(s,{toast:e.toast,headSlot:r}):p(),u=[a,c,s],f=n.lights.filter(T=>!T.dumb&&!(T.plate&&!Bn(T))),g=new Map(n.rooms.map(T=>[T.id,T.name])),_=new Map;for(const T of f)_.has(T.room)||_.set(T.room,[]),_.get(T.room).push(T);function p(){r.replaceChildren();const T=n.scenes;Vc(s,v("button.pill.primary.rt-new",{onclick:()=>{m(null)}},Et("plus",15),"New scene"),T.length?v("div.rt-list",T.map(M=>v("div.rt-row",v("span.rt-ic",Et(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?J0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},Et("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},Et("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},Et("trash",15))))):null,v("div.sheet-note",Et("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(T){const M=T?structuredClone({...T,routine:T.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},w=M.routine.when;w.days||=ru.map(([F])=>F),w.at||="22:30",w.offset??=0;const L=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:F=>{M.name=F.target.value}}),z=v("div.disp-seg"),E=()=>z.replaceChildren(...PE.map(F=>v(`button.pill.rt-icon${M.icon===F?".on":""}`,{onclick:()=>{M.icon=F,E()}},Et(F,16)))),x=v("div.rt-devices"),S=()=>x.replaceChildren(...[..._].map(([F,y])=>v("div.rt-room",v("div.rt-room-head",v("b",g.get(F)||F),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!1};S()}},"All off"),v("button.pill",{onclick:()=>{for(const D of y)delete M.lights[D.id];S()}},"Not in scene")),y.map(D=>{const P=M.lights[D.id],Y=P?P.on?"on":"off":"skip",et=St=>{St==="skip"?delete M.lights[D.id]:St==="off"?M.lights[D.id]={on:!1}:M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:P?.brightness??1}:{}},S()},rt=Y==="on"&&D.capabilities.includes("brightness")?Er({min:5,max:100,step:1,value:Math.round((P.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:St=>{M.lights[D.id].brightness=St/100}}).el:null;return v(`div.rt-dev${Y!=="skip"?".picked":""}`,{"data-id":D.id},v("div.rt-dev-top",v("span.rt-dev-ic",Et(D.type,15)),v("span.rt-dev-name",D.name,Bn(D)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([St,Pt])=>v(`button.pill${Y===St?".on":""}`,{onclick:()=>et(St)},Pt)))),rt)})))),k=v("div.disp-seg"),O=v("div.rt-when"),G=()=>{k.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([y,D])=>v(`button.pill${w.kind===y?".on":""}`,{onclick:()=>{w.kind=y,G()}},D)));const F=v("div.disp-seg",ru.map(([y,D])=>v(`button.pill${w.days.includes(y)?".on":""}`,{onclick:()=>{w.days=w.days.includes(y)?w.days.filter(P=>P!==y):[...w.days,y],w.days.length||(w.days=[y]),G()}},D)));Vc(O,w.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:w.at,oninput:y=>{w.at=y.target.value||"22:30"}}):null,w.kind==="sunset"||w.kind==="sunrise"?v("div.disp-seg",DE.map(y=>v(`button.pill${w.offset===y?".on":""}`,{onclick:()=>{w.offset=y,G()}},y===0?"On time":`${y>0?"+":"−"}${Math.abs(y)} min`))):null,w.kind!=="none"?v("div.field-label",v("span","Days")):null,w.kind!=="none"?F:null)},H=new Set(f.map(F=>F.id)),U=t.on(F=>{if(!x.isConnected){U();return}if(F.type!=="light"||!H.has(F.id))return;const y=f.find(Y=>Y.id===F.id),D=t.state.lights[F.id];M.lights[F.id]=D.on?{on:!0,...y.capabilities.includes("brightness")&&D.brightness!=null?{brightness:D.brightness}:{}}:{on:!1},S();const P=x.querySelector(`[data-id="${CSS.escape(F.id)}"]`);P&&(P.scrollIntoView({block:"nearest",behavior:"smooth"}),P.classList.add("flash"),setTimeout(()=>P.classList.remove("flash"),900))}),B=v("button.pill.primary",{onclick:()=>A()},Et("check",15),"Save");async function A(){if(!M.name.trim()){e.toast("Give the scene a name"),L.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}B.disabled=!0;try{const F=await gp();F.scenes||=[],M.name=M.name.trim(),M.id||=`${IE(M.name)}_${Math.random().toString(36).slice(2,6)}`;const y={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...w}}};w.kind==="none"&&(y.routine.when={kind:"none"});const D=F.scenes.findIndex(Y=>Y.id===M.id);D>=0?F.scenes[D]={...F.scenes[D],...y}:F.scenes.push(y);const P=await mp(y,t);await Qc(F),e.toast(P.skipped?"Saved in House 3D (Home Assistant automations need an admin)":P.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${P.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(F){B.disabled=!1,e.toast(`Could not save: ${F?.message||F}`)}}Vc(s,v("div.field-label",v("span","Name")),L,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",Et("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const F of f){const y=t.state.lights[F.id];y?.on&&(M.lights[F.id]={on:!0,...F.capabilities.includes("brightness")&&y.brightness!=null?{brightness:y.brightness}:{}})}S(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const F of f)M.lights[F.id]={on:!1};S()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),x,v("div.field-label",v("span","When")),k,O,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),B)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>A()},Et("check",15),"Save")),E(),S(),G(),L.focus()}async function b(T){if(confirm(`Delete “${T.name}”? Its Home Assistant scene and automation go too.`))try{const M=await gp();M.scenes=(M.scenes||[]).filter(w=>w.id!==T.id),await mp(T,t,{remove:!0}),await Qc(M),e.toast(`${T.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return d(),h(),{nodes:u,update(){}}}const au={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},qs=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,lu=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,$c={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},FE={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},kE={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},vp=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],BE="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",_p="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",zE="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",xr=new Yt("#17274f"),HE=["curtain","shutter","car","evCharger","bike"],GE=n=>!n.device&&!n.plate&&!HE.includes(n.type),Ys=new Yt,Wc=n=>`#${n.getHexString()}`;function Ka(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=qs(n,t);return e!=null?`${lu(e)} · ${au[Wr(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function VE(n,t){const e=Xn((n-t.min)/(t.max-t.min),0,1);return Ys.set("#1c4fc0").lerp(new Yt("#8a3d12"),e).clone()}function $E(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){xr.set(nu().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const c=new Map(t.rooms.map(R=>[R.id,R.name])),d=t.lights.filter(R=>!R.plate&&!R.dumb&&!R.device);let h=new Map,u=new Map;const f=[];function g(R,X){const tt=R.members.filter(st=>e.lightCfg.get(st)?.critical);if(!tt.length){m.toggle(R,X);return}for(const st of R.members)tt.includes(st)||e.setLight(st,{on:X});Q(`${R.name}: left ${tt.map(st=>e.lightCfg.get(st).name).join(", ")} as it is (critical)`)}let _=0;const p=R=>(R?.link?.id||"").startsWith("media_player.");let m=null,b=new Map;const T=new Map(t.rooms.map(R=>[R.id,R.level])),M=t.levels.length>1,w=v("canvas",{tabindex:-1}),L=v("div.tooltip"),z=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Bt},Et("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},Et("settings",17)),S=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(S,"scan")},Et("camera",17)),k=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(k,"kiosk")},Et(Ku()?"minimize":"maximize",17));let O=null,G=null;const H=v("button.round",{title:"Energy","aria-label":"Energy",onclick:()=>{G?.open()}},Et("zap",17)),U=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{O?.open()}},Et("network",17)),B=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>ti({kind:"routines",tab:"autos"})},Et("wand",17)),A={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},F=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function y(R){const[X,tt]=A[R]||A.auto;F.title=tt,F.dataset.mode=R,F.replaceChildren(Et(X,17))}y("auto");const D=v("div.alarms",{hidden:!0,role:"alert"});let P="";const Y=R=>c.get(R.room)||"";function et(R,X){const tt=t.lights.filter(dt=>dt.type==="valve"&&dt.medium==="gas"==(X==="gas")),st=tt.filter(dt=>dt.room===R.room);return st.length?st:tt}let rt=!1;function St(){const R=t.lights.some(X=>X.type==="siren"&&r.lights[X.id]?.on);R||(rt=!1),R&&!rt?dE():uE()}function Pt(){St();const R=[];for(const st of t.lights){if(!st.safety||st.type==="valve")continue;const dt=r.lights[st.id];dt?.on&&(st.type==="co2"&&(qs(st,dt)??0)<w0||R.push(st))}const X=R.map(st=>st.id).join("|")+"#"+t.lights.filter(st=>st.type==="valve").map(st=>r.lights[st.id].on?1:0).join("")+"#"+R.map(st=>Math.round(qs(st,r.lights[st.id])||0)).join(",");if(X===P)return;R.some(st=>!P.split("#")[0].split("|").includes(st.id)),P=X,D.hidden=!R.length,document.documentElement.classList.toggle("alarming",R.length>0);const tt=(st,dt)=>{const xt=et(st,dt);if(!xt.length)return v("span.al-note",`No ${dt} valve on the plan`);const gt=xt.filter(ft=>r.lights[ft.id].on);return gt.length?v("button.al-act",{onclick:()=>{for(const ft of gt)e.setLight(ft.id,{on:!1}),l?.highlight(ft.id,4)}},Et("valve",15,2.2),`Close ${dt} valve`):v("span.al-done",Et("ok",14,2.4),`${dt==="gas"?"Gas":"Water"} valve closed`)};D.replaceChildren(...R.map(st=>{const dt=r.lights[st.id],xt=Bn(st)?"":" (test)",[gt,ft,wt]=st.type==="leak"?["leak",`Water leak · ${Y(st)}${xt}`,tt(st,"water")]:st.type==="gas"?["gas",`Gas leak · ${Y(st)}${xt}`,tt(st,"gas")]:st.type==="co2"?["co2",`CO₂ ${lu(qs(st,dt))} · ${au[Wr(qs(st,dt))]} air · ${Y(st)}${xt}`,v("span.al-note","Open a window")]:["siren",`${st.name} sounding${xt}`,v("span.al-acts",v("button.al-act.ghost",{title:"Silence it on this device only",onclick:()=>{rt=!rt,St(),P="",Pt()}},Et(rt?"volume":"muted",15,2.2),rt?"Sound here":"Mute here"),v("button.al-act",{onclick:()=>{e.setLight(st.id,{on:!1})}},"Stop"))];return v(`div.al-item.al-${st.type}`,v("button.al-what",{onclick:()=>{se(st.room),l?.highlight(st.id,5)}},v("span.al-icon",Et(gt,17,2.2)),v("b",ft)),wt)}))}const W=v("div.weather",{hidden:!0}),J={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},Lt={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},qt=["N","NE","E","SE","S","SW","W","NW"],ut=(R,X=0)=>Number.isFinite(Number(R))?Number(R).toFixed(X):null;function jt(R){if(!R||t.showWeather===!1){W.hidden=!0;return}W.hidden=!1;const X=ut(R.temperature),tt=ut(R.windSpeed),st=Number.isFinite(Number(R.windBearing))?qt[Math.round(Number(R.windBearing)/45)%8]:"",dt=Et("wxArrow",12,2.2);st&&(dt.style.transform=`rotate(${(Number(R.windBearing)+180)%360}deg)`);const xt=(t.city||R.city||"").trim(),gt=[xt?v("span.wx-city",{title:"City"},Et("pin",13),xt):null,v("span.wx-now",Et(J[R.condition]||"wxCloud",17),v("b",X!=null?`${X}°`:"–"),v("span.wx-cond",Lt[R.condition]||R.condition)),tt!=null?v("span.wx-item",{title:"Wind"},Et("wind",14),`${tt} ${R.windUnit}`,st?v("span.wx-dir",dt,st):null):null,ut(R.humidity)!=null?v("span.wx-item",{title:"Humidity"},Et("dry",14),`${ut(R.humidity)}%`):null].filter(Boolean);W.replaceChildren(...gt),W.classList.toggle("stale",!!R.stale),W.title=R.stale?`Weather service not answering. Last reading ${new Date(R.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:R.name?`Weather: ${R.name}`:"Weather"}const he=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(he,"layout")},Et("split",17)),de=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(de,"agent")},Et("sparkles",13,2.2),v("span","AI")),ve=v("div.scenes"),Pe=v("div.groups");Pe.style.display="none";const Se=v("div.rooms"),He=v("span.title"),on=v("div.grid"),sn=v("section.panel",ve,Pe,Se,v("div.list-head",He,v("button.pill",{onclick:()=>_t(!0)},"All on"),v("button.pill",{onclick:()=>_t(!1)},"All off")),v("div.devices",on));t.hideRoomList&&sn.classList.add("no-list");const _e=v("section.sheet.hidden");_e.inert=!0;const $e=v("div.panel-toast");function Q(R,X=null){$e.replaceChildren(...X?[v("span.toast-ai",Et("sparkles",13,2.2),X),v("span",R)]:[R]),$e.classList.toggle("ai",!!X),$e.classList.add("show"),clearTimeout($e.timer),$e.timer=setTimeout(()=>$e.classList.remove("show"),3200)}const nn=v("div.confirm.hidden"),Ee=v("div.ring.hidden"),$=new Map,C=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(R=>{const X=v("span.count.zero","0"),tt=v("button.floor",{"aria-label":R.name,onclick:()=>{fe(R.id)}},v("span",R.name),X);return $.set(R.id,{b:tt,count:X}),tt})),at=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Et("fit",15,2)),ht=v("div.card-clip",v("div.stage",w,C,at),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Gt()},Et("home",17)),v("div",v("div.home-name",t.name),z)),de,k,he,S,F,H,U,B,x,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),W,D,L,sn,_e,$e,nn,Ee),vt=v("div.card.booting",v("div.notch"),ht);n.replaceChildren(vt),O=t.network?jS(ht,t):null,G=cE(ht,t);const Ct=new Map;for(const R of t.scenes){const X=v("button.scene",{onclick:()=>{e.applyScene(R.id)}},Et(R.icon,19),R.name);Ct.set(R.id,X),ve.append(X)}ve.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{ti({kind:"routines"})}},Et("plus",19),"New"));const Nt="house3d:room",yt=120*1e3,Mt=()=>{try{return localStorage.getItem(Nt)||null}catch{return null}},Ht=R=>{try{R?localStorage.setItem(Nt,R):localStorage.removeItem(Nt)}catch{}};let Qt=Date.now();for(const R of["pointerdown","keydown","wheel"])n.addEventListener(R,()=>{Qt=Date.now()},{capture:!0,passive:!0});function Gt(){a.sheet&&wn(),a.room!=="all"&&se("all"),l?.resetView()}function It(){const R=Mt();R&&Jt.has(R)&&a.room!==R&&se(R)}setInterval(()=>{!a.sheet&&Mt()&&Date.now()-Qt>yt&&It()},15e3);const Jt=new Map;for(const R of[{id:"all",name:"All"},...t.rooms.filter(X=>!X.hidden&&X.active!==!1)]){const X=v("span.count.zero","0"),tt=v("button.room",{onclick:()=>{se(R.id)}},R.name,X);Jt.set(R.id,{b:tt,count:X}),Se.append(tt)}function se(R){R!=="all"&&!Jt.has(R)||(a.room===R&&(R="all"),a.room=R,Qn(),lt(),Jt.get(R).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(R==="all"?null:{kind:"room",id:R}))}function fe(R){a.room!=="all"&&T.get(a.room)!==R&&(a.room="all",Qn()),l?.setLevel(R),nt(R)}function nt(R){a.level!==R&&(a.level=R,M&&a.room==="all"&&Qn(),lt())}function Ft(R){return a.room==="all"||R.room===a.room}function _t(R){if(a.room==="all"){e.setAllLights(R);return}for(const X of d)X.room===a.room&&!X.critical&&e.setLight(X.id,{on:R})}function Bt(){if(d.some(X=>r.lights[X.id].on)||Object.values(r.acs).some(X=>X.on)){e.setAllLights(!1);for(const X of Object.keys(r.acs))e.acCfg.get(X).critical||e.setAC(X,{on:!1})}else e.setAllLights(!0)}const Vt=new Map;function bt(R){const X=R.capabilities.includes("brightness"),tt=()=>R.capabilities.length>0||p(R)||h.has(R.id),st=v("div.tile-sub"),dt=Kn?null:v("button.tile-more",{"aria-label":`${R.name} settings`,onclick:wt=>{wt.stopPropagation(),ti({kind:"light",id:R.id})}},Et("sliders",15)),xt=v(`div.tile${X?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":R.name},v("div.bubble",Et(R.plate||R.device||R.capabilities.length?R.type:"plug",19)),v("div.tile-text",v("div.tile-name",R.name),st),R.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,dt,v("div.tile-level"));let gt=null;xt.addEventListener("pointerdown",wt=>{if(wt.target.closest(".tile-more")||wt.button!==0)return;xt.setPointerCapture(wt.pointerId);const Xt=r.lights[R.id];gt={x:wt.clientX,y:wt.clientY,start:Xt.on?Xt.brightness:0,moved:!1,step:null},xt.classList.add("pressed"),Kn&&tt()&&(gt.hold=setTimeout(()=>{!gt||gt.moved||(gt=null,xt.classList.remove("pressed"),ti({kind:"light",id:R.id}))},420))}),xt.addEventListener("pointermove",wt=>{if(!gt)return;const Xt=wt.clientX-gt.x;if(Math.hypot(Xt,wt.clientY-gt.y)>8&&clearTimeout(gt.hold),!gt.moved&&X&&Math.abs(Xt)>6&&Math.abs(Xt)>Math.abs(wt.clientY-gt.y)&&(gt.moved=!0,xt.classList.add("dragging")),gt.moved){const Ot=Xn(gt.start+Xt/xt.clientWidth,0,1),kt=Math.round(Ot*20);kt!==gt.step&&(gt.step,gt.step=kt),e.setLight(R.id,Ot<.04?{on:!1}:{on:!0,brightness:Ot})}});const ft=wt=>{if(!gt)return;const Xt=!gt.moved&&wt.type==="pointerup";clearTimeout(gt.hold),gt=null,xt.classList.remove("pressed","dragging"),Xt&&dn(R.id)};return xt.addEventListener("pointerup",ft),xt.addEventListener("pointercancel",ft),xt.addEventListener("keydown",wt=>{(wt.key===" "||wt.key==="Enter")&&(wt.preventDefault(),dn(R.id))}),{el:xt,cfg:R,kind:"light",update(){const wt=r.lights[R.id];xt.classList.toggle("on",wt.on),xt.style.setProperty("--c",Wc(rl(wt,Ys))),xt.style.setProperty("--level",wt.on?String(wt.brightness):"0");const Xt=u.get(R.id),Ot=Xt?`${Ka(R,wt)} · off in ${b0(Xt.left)}`:Ka(R,wt);st.textContent=a.room==="all"&&!Kn?`${Ot} · ${c.get(R.room)}`:Ot,xt.classList.toggle("timing",!!Xt),dt&&(dt.hidden=!tt())}}}function ne(R){const X=v("div.tile-sub"),tt=v("div.value"),st=v("div.bubble"),dt=ft=>wt=>{wt.stopPropagation();const Xt=r.acs[R.id];e.setAC(R.id,{on:!0,target:Xt.target+ft})},xt=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":R.name,onclick:()=>ti({kind:"ac",id:R.id})},st,v("div.tile-text",v("div.tile-name",R.name),X),R.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:dt(-1)},Et("minus",15,2.2)),tt,v("button",{"aria-label":"Warmer",onclick:dt(1)},Et("plus",15,2.2))),v("button.mini-power",{"aria-label":`${R.name} power`,onclick:ft=>{ft.stopPropagation();const wt=!r.acs[R.id].on;Mi(R,wt,()=>{e.setAC(R.id,{on:wt})})}},Et("power",16,2.2)));xt.addEventListener("keydown",ft=>{ft.key==="Enter"&&ti({kind:"ac",id:R.id})});let gt=null;return{el:xt,cfg:R,kind:"ac",update(){const ft=r.acs[R.id];xt.classList.toggle("on",ft.on),xt.classList.toggle("idle",ft.on&&ft.idle),xt.style.setProperty("--c",Wn[ft.mode]),gt!==ft.mode&&(st.replaceChildren(Et(R.type==="thermostat"?"thermo":ft.mode,19)),gt=ft.mode),tt.textContent=`${ft.target}°`,X.textContent=`${ft.on?ft.idle?"Idle":$c[ft.mode]:"Off"} · Room ${ft.roomTemp.toFixed(Kn?0:1)}°`}}}for(const R of t.acs)Vt.set(R.id,ne(R));const te=new Set(t.lights.filter(R=>Bn(R)).map(R=>R.id)),We=new Set(t.lights.filter(R=>R.plate).map(R=>R.id)),Fe=R=>R.plate?te.has(R.id):R.dumb?te.has(R.poweredBy)&&We.has(R.poweredBy):!0;for(const R of t.lights)Fe(R)&&Vt.set(R.id,bt(R));function Dn(R){if(l?.highlight(R.id,3),Bn(R)){Q(`${R.name}: ${Ka(R,r.lights[R.id])}`);return}e.toggleLight(R.id);const X=r.lights[R.id];R.type==="co2"?Q(`Test: CO₂ ${lu(qs(R,X))} · ${au[Wr(qs(R,X))]} air (not linked to a sensor yet)`):Q(X.on?`Test: ${R.name} alarm (not linked to a sensor yet)`:`Test over: ${R.name}`)}function dn(R){const X=e.lightCfg.get(R);if(Ip.includes(X.type)){Dn(X);return}Mi(X,!r.lights[R].on,()=>{l?.lights.get(R)?.bump(),e.toggleLight(R)})}const lo=R=>["tv","soundbar"].includes(R?.type)||(R?.link?.id||"").startsWith("media_player."),Ii=(R,X)=>R?.confirm===!0||lo(R)&&R?.confirm!==!1||!X&&R?.confirmOff===!0||["valve","siren"].includes(R?.type);function Mi(R,X,tt){if(!Ii(R,X)){tt();return}const st=()=>{nn.classList.add("hidden"),nn.replaceChildren()},[dt,xt]=R.type==="valve"?[`${X?"Open":"Close"} ${R.name}?`,X?"Open":"Close"]:R.type==="siren"?[X?`Sound ${R.name}?`:`Stop ${R.name}?`,X?"Sound siren":"Stop"]:[`Turn ${R.name} ${X?"on":"off"}?`,X?"Turn on":"Turn off"];nn.replaceChildren(v("div.confirm-box",v("div.confirm-title",dt),v("div.confirm-actions",v("button.pill",{onclick:st},"Cancel"),v(`button.pill.primary${R.type==="siren"&&X?".danger":""}`,{onclick:()=>{st(),tt()}},xt)))),nn.classList.remove("hidden"),nn.onclick=gt=>{gt.target===nn&&st()}}function Qn(){const R=[];let X=0;const tt=dt=>{dt.el.style.setProperty("--i",X++),R.push(dt.el)},st=[...t.levels].sort((dt,xt)=>(xt.id===a.level)-(dt.id===a.level));for(const dt of st){const xt=R.length;for(const gt of t.rooms){if(gt.level!==dt.id||a.room!=="all"&&gt.id!==a.room)continue;const ft=[...Vt.values()].filter(wt=>wt.cfg.room===gt.id);ft.length&&(a.room==="all"&&R.push(v("div.group-label",gt.name)),ft.filter(wt=>wt.kind==="ac").forEach(tt),ft.filter(wt=>wt.kind==="light").forEach(tt))}M&&a.room==="all"&&R.length>xt&&R.splice(xt,0,v("div.level-label",dt.name))}R.length?Kn&&t.lights.some(dt=>dt.capabilities.length&&Ft(dt))&&R.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):R.push(v("div.group-label","No devices in this room yet")),on.replaceChildren(...R),on.parentElement.scrollTop=0}let di=null;function ti(R){a.sheet=R,R.kind==="group"&&m?.show(b.get(R.id),!0),di=R.kind==="routines"?OE(t,e,{sheetHead:Sn,toast:Q,close:wn},{tab:R.tab||"scenes"}):R.kind==="display"?Is():R.kind==="ac"?Ni(R.id):R.kind==="group"?In(R.id):p(e.lightCfg.get(R.id))?Tt(R.id):I(R.id),clearInterval(_),di.live&&(_=setInterval(()=>di?.update(),1e3)),_e.replaceChildren(...di.nodes),sn.classList.add("hidden"),_e.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),sn.inert=!0,_e.inert=!1,vt.classList.add("detail"),Z(),R.kind!=="display"&&R.kind!=="routines"&&i(R.kind==="ac"?R:{kind:"room",id:e.lightCfg.get(R.kind==="group"?b.get(R.id).members[0]:R.id).room}),lt()}function wn(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&m?.show(b.get(a.sheet.id),!1),a.sheet=null,di=null,_e.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),sn.classList.remove("hidden"),sn.inert=!1,_e.inert=!0,vt.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),lt(),!0):!1}function Sn(R,X,tt){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:wn},Et("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",R),X),tt)}function ui(R){const X=v("span.num"),tt=v("div.big",X,v("small",R));let st=null;return{el:tt,set(dt,xt){tt.classList.toggle("off",xt),dt!==st&&(st!==null&&(X.classList.remove("tick-up","tick-down"),X.offsetWidth,X.classList.add(dt>st?"tick-up":"tick-down")),X.textContent=dt,st=dt)}}}function Ni(R){const X=e.acCfg.get(R),tt=()=>r.acs[R],st=Dt=>e.setAC(R,Dt),dt=e.acCfg.get(R),xt=v("div.sheet-sub"),gt=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Dt=!tt().on;Mi(dt,Dt,()=>{st({on:Dt})})}},Et("power",21,2.2)),ft=ui("°C"),wt=v("button.toggle-chip",{onclick:()=>{st({eco:!tt().eco})}},Et("leaf",17),"Eco Mode",v("span.switch")),Xt=Er({min:X.min,max:X.max,value:tt().target,gradient:BE,labels:[`${X.min}°`,`${X.max}°`],onInput:Dt=>st({on:!0,target:Dt})}),Ot=()=>e.acFeatures(R),kt=(Dt,Ye,me,De,oe)=>{const le=v("div.option-value");let ye=v("span");const Ut=v("button.option",{onclick:()=>{Ut.classList.add("open"),xb(ht,Ut,De().map(ue=>({label:me[ue],selected:tt()[Dt]===ue,icon:tt()[Dt]===ue?Et("check",16,2.4):null,action:()=>{st(Dt==="mode"?{on:!0,mode:ue}:{[Dt]:ue})}})),{onClose:()=>Ut.classList.remove("open")})}},ye,v("span.corner",Et("down",15,2.2)),v("div.option-label",Ye),le);let ce=null;return{el:Ut,update(){le.textContent=me[tt()[Dt]];const ue=oe||tt().mode;if(ce!==ue){const Xe=Et(ue,24,1.6);ye.replaceWith(Xe),ye=Xe,ce=ue}}}},pe=kt("mode","Mode",$c,()=>Ot().modes,null),Rt=kt("fan",Kn?"Fan":"Fan speed",FE,()=>Ot().fans,"fan"),Te=kt("swing","Airflow",kE,()=>$m,"wind"),re=v("div.option-value"),Ne=v("button.option",{onclick:()=>{st({sleep:!tt().sleep})}},Et("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),re),be=v("div.options",pe.el,Rt.el,Ne,Te.el);return{nodes:[Sn(X.name,xt,gt),v("div.readout",ft.el,wt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{st({on:!0,target:tt().target-1})}},Et("minus",18,2.2)),Xt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{st({on:!0,target:tt().target+1})}},Et("plus",18,2.2))),be],update(){const Dt=tt(),Ye=Ot(),me=[[pe.el,Ye.modes.length>0],[Rt.el,Ye.fans.length>0],[Ne,Ye.sleep],[Te.el,Ye.swing]];for(const[De,oe]of me)De.hidden=!oe;wt.hidden=!Ye.eco,be.style.gridTemplateColumns=`repeat(${me.filter(([,De])=>De).length||1}, 1fr)`,gt.classList.toggle("on",Dt.on),xt.replaceChildren(Et("thermo",14),"Room ",v("b",`${Dt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Dt.on?Wn[Dt.mode]:"rgba(255,255,255,.25)",boxShadow:Dt.on&&!Dt.idle?`0 0 8px ${Wn[Dt.mode]}`:"none"}})),ft.set(Dt.target,!Dt.on),Xt.set(Dt.target),wt.classList.toggle("on",Dt.eco),pe.update(),Rt.update(),Te.update(),Ne.classList.toggle("active",Dt.sleep),re.textContent=Dt.sleep?"On":"Off"}}}function Is(){const R=v("div.sheet-sub"),X=()=>l?l.graphics:ri();let tt=null;const st=Ut=>{jd(Ut),yl(),l?.setGraphics(Ut)&&Q("This one takes effect after a refresh (button below)"),ye.update()},dt=(Ut,ce,ue)=>{const Xe=v("div.disp-seg");return{el:Xe,draw:()=>Xe.replaceChildren(...Ut.map(([Be,Ge])=>v(`button.pill${ce()===Be?".on":""}`,{onclick:()=>{ue(Be)}},Ge)))}},xt=(()=>{const Ut=v("button.disp-toggle",{onclick:()=>{st({maxFps:(X().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Ut,draw:()=>Ut.classList.toggle("on",(X().maxFps||0)>0)}})(),gt=(Ut,ce,ue)=>{const Xe=v("button.disp-toggle",{onclick:()=>{st({[Ut]:!X()[Ut]})}},v("span.disp-knob"),v("span",v("b",ce),ue?v("small",ue):null));return{el:Xe,draw:()=>Xe.classList.toggle("on",!!X()[Ut])}},ft=(()=>{const Ut=v("div.theme-row");return{el:Ut,draw:()=>Ut.replaceChildren(v(`button.theme-pick.theme-home${eu()?"":".on"}`,{onclick:()=>{cp(null),ye.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(oo).map(([ue,Xe])=>v(`button.theme-pick${eu()===ue?".on":""}`,{onclick:()=>{cp(ue),ye.update()}},v("span.theme-sw",...Xe.swatch.map(Oi=>v("i",{style:{background:Oi}}))),v("span",Xe.name))))}})(),wt=dt([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],P0,Ut=>{cb(Ut),ye.update()}),Xt=dt([[null,"Whole home"],...[...Jt.keys()].filter(Ut=>Ut!=="all").map(Ut=>[Ut,c.get(Ut)])],Mt,Ut=>{Ht(Ut),Ut&&It(),ye.update()}),Ot=dt([["low","Low power"],["full","Full"],["device","Device default"]],()=>N0()?Object.entries(Zd).find(([,Ut])=>Object.entries(Ut).every(([ce,ue])=>ri()[ce]===ue))?.[0]||null:"device",Ut=>{const ce=Ut==="device"?ub():jd(Zd[Ut]);yl(),l?.setGraphics({...ce})&&Q("This one takes effect after a refresh (button below)"),ye.update()}),kt=dt([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ri().pixelRatio,Ut=>st({pixelRatio:Ut})),pe=dt([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ri().motionPixelRatio>0?ri().motionPixelRatio:null,Ut=>st({motionPixelRatio:Ut})),Rt=dt([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ri().sharpFade??0,Ut=>st({sharpFade:Ut})),Te=dt([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ri().sunDetail,Ut=>st({sunDetail:Ut})),re=dt([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ri().lampShadowCap,Ut=>st({lampShadowCap:Ut})),Ne=dt([[0,"Off"],[4,"4×"]],()=>ri().glowSamples,Ut=>st({glowSamples:Ut})),be=[xt,gt("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),gt("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),gt("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),gt("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),gt("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Dt=[gt("glow","Glow","bloom around lit lamps"),gt("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),gt("sunShadows","Sun shadows"),gt("windowLight","Window light","soft daylight beams"),gt("antialias","Smooth edges","MSAA; after a refresh"),gt("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Ye=v("span.disp-fps","—"),me=v("p.timer-note.disp-note.disp-fault"),De=v("button.pill",{onclick:async()=>{l&&(De.disabled=!0,Ye.textContent="measuring for 4 s…",tt=l.bench?await l.bench(4):{fps:await l.measure(3)},De.disabled=!1,ye.update())}},Et("activity",14),"Benchmark"),oe=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Et("rotate",14),"Refresh dashboard (load updates)"),ye={nodes:[Sn("Display",R,null),v("div.field-label",v("span","Theme")),ft.el,v("div.field-label",v("span","Layout")),wt.el,v("div.field-label",v("span","Room on this device")),Xt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Ot.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),kt.el,v("div.field-label",v("span","Resolution while moving")),pe.el,v("div.field-label",v("span","Sharpen after moving")),Rt.el,v("div.disp-toggles",Dt.map(Ut=>Ut.el)),v("div.field-label",v("span","Sun shadow detail")),Te.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",be.map(Ut=>Ut.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),re.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),Ne.el,v("div.disp-row",De,Ye),me,oe,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Ut=X();ft.draw(),wt.draw(),Xt.draw(),Ot.draw(),kt.draw(),pe.draw(),Rt.draw(),Te.draw(),re.draw(),Ne.draw();for(const Xe of[...Dt,...be])Xe.draw();R.replaceChildren(`${gs.gpu||"GPU unknown"} · started ${gs.low?"low power":"full"} (${gs.source})`),me.hidden=!Ut.fault,me.textContent=Ut.fault?`Graphics fallback: ${Ut.fault}. Refresh to try again.`:"";const ce=Ut.size?`${Ut.size[0]}×${Ut.size[1]}`:"",ue=tt;Ye.textContent=ue==null?`drawing ${ce} at ${Ut.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ue.fps} fps`,ue.frameP90!=null?`p90 ${ue.frameP90} ms`:null,ue.calls!=null?`${ue.calls} draws`:null,ue.cpuMed!=null?`CPU ${ue.cpuMed} ms`:null,ue.renderPixelRatio?`while moving at ${ue.renderPixelRatio}× (${ce})`:`${ce} at ${Ut.drawnPixelRatio}×`,ue.fastShaders?`fast shaders ${Object.values(ue.fastShaders).filter(Boolean).length}/${Object.keys(ue.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return ye}const bi={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},ts=R=>R?.tvColour?{...R.tvColour}:{...bi},Ui=R=>R?.tvColour?t.lights.find(X=>X.id===R.tvColour.light&&X.follow):t.lights.find(X=>X.follow),co=()=>t.lights.filter(R=>(R.capabilities||[]).includes("color")&&R.link?.service==="homeassistant"&&String(R.link.id||"").startsWith("light.")),Ns=R=>!!ln(`script.lamp_step_${String(R).split(".")[1]}`)||/KAJPLATS/i.test(rh(R));function tr(R){let X=!1;for(const tt of t.lights){if(tt.type!=="tv")continue;const st=Ui(tt),dt=ln(ts(tt).target)?.state;if(!(!st||!dt)){if(dt===R.link?.id)return st.follow;st.id===R.id&&(X=!0)}}return X?null:R.follow||null}function uo(R){const X=ts(R);if(!ln(X.interval)&&!ln(X.band))return null;const tt=Ui(R),st=(oe,le)=>Ms("input_number","set_value",{value:le},oe).catch(ye=>Q(ye.message||String(ye))),dt=oe=>t.lights.find(le=>le.link?.id===oe)?.name||ln(oe)?.attributes?.friendly_name||oe,xt=()=>ln(X.target)?ln(X.target).state:null,gt=v("b"),ft=tt?v("button.disp-toggle",{onclick:oe=>{oe.currentTarget.classList.toggle("on"),Ms("input_boolean","toggle",{},tt.follow).catch(le=>Q(le.message||String(le)))}},v("span.disp-knob"),v("span",gt,v("small","takes the colour of the top of the screen"))):null,wt=async oe=>{const le=ln(X.target)?.attributes?.options||[];try{le.includes(oe)||await Ms("input_select","set_options",{options:[...le,oe]},X.target),await Ms("input_select","select_option",{option:oe},X.target)}catch(ye){Q(ye.message||String(ye))}},Xt=v("div.field-label",v("span","Light that follows")),Ot=v("div.tv-target");let kt=null;const pe=()=>{const oe=xt();Xt.style.display=Ot.style.display=oe==null?"none":"";const le=co(),ye=JSON.stringify([oe,le.map(ce=>[ce.id,ce.name])]);if(oe==null||ye===kt)return;kt=ye;const Ut=le.filter((ce,ue)=>le.findIndex(Xe=>Xe.link.id===ce.link.id)===ue).map(ce=>[ce.link.id,ce.name]);if(Ut.some(([ce])=>ce===oe)||Ut.push([oe,dt(oe)]),Ut.length<=4)Ot.replaceChildren(v("div.disp-seg",...Ut.map(([ce,ue])=>v(`button.pill${ce===oe?".on":""}`,{onclick:()=>{wt(ce)}},ue))));else{const ce=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>wt(ce.value)},...Ut.map(([ue,Xe])=>v("option",{value:ue},Xe)));ce.value=oe,Ot.replaceChildren(ce)}},Rt=(oe,le)=>{const ye=v("div.disp-seg");let Ut=null;return{row:ye,draw:()=>{const ue=Number(ln(oe)?.state);ue!==Ut&&(Ut=ue,ye.replaceChildren(...le.map(([Xe,Oi])=>v(`button.pill${ue===Xe?".on":""}`,{onclick:()=>{st(oe,Xe)}},Oi))))}}},Te=Rt(X.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),re=Rt(X.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),Ne=Rt(X.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),be=v("div.field-label",v("span","Fade")),Dt=v("p.timer-note","This lamp can’t fade; steps only."),Ye=v("span"),me=v("span");return{el:v("div.tv-colour",ft,Xt,Ot,v("div.field-label",v("span","Colour sampled every"),Ye),Te.row,v("div.field-label",v("span","Top band of the picture"),me),re.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ft?.classList.toggle("on",ln(tt.follow)?.state==="on");const oe=xt();ft&&(gt.textContent=`${oe?dt(oe):tt.name} follows the picture`),pe();const le=!!(oe&&ln(X.fade)),ye=le&&!Ns(oe);be.style.display=Ne.row.style.display=ye?"":"none",Dt.style.display=le&&!ye?"":"none",le&&!ye&&(Dt.textContent=/KAJPLATS/i.test(rh(oe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ye&&Ne.draw(),Te.draw(),re.draw();const Ut=Number(ln(X.interval)?.state),ce=Number(ln(X.band)?.state);Ye.textContent=Number.isFinite(Ut)?Ut===0?"as fast as it can":`${Ut} s + sampling`:"—",me.textContent=Number.isFinite(ce)?`top ${ce} %`:"—"}}}function Tt(R){const X=e.lightCfg.get(R),tt=X.link.id,st=()=>ln(tt),dt=(Be,Ge)=>ea(tt,Be,Ge).catch(hn=>Q(`${X.name}: ${hn.message||hn.code||hn}`)),xt=v("div.sheet-sub"),gt=v("button.round.power",{"aria-label":"Power",onclick:()=>dn(R)},Et("power",21,2.2)),ft=ui("%"),wt=[Sn(X.name,xt,gt),v("div.readout",ft.el)];let Xt=0;const Ot=Er({min:0,max:100,value:Math.round((st()?.attributes?.volume_level??0)*100),gradient:_p,detent:5,onInput:Be=>{Xt=Date.now(),ft.set(Be,!1),clearTimeout(Ot.t),Ot.t=setTimeout(()=>dt("volume_set",{volume_level:Be/100}),150)}}),kt=v("button.round",{"aria-label":"Mute",onclick:()=>{dt("volume_mute",{is_volume_muted:!st()?.attributes?.is_volume_muted})}},Et("speaker",18)),pe=v("div.slider-row",kt,Ot.el,v("button.round",{"aria-label":"Louder",onclick:()=>{dt("volume_up")}},Et("plus",18))),Rt=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>dt("media_previous_track")},Et("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{dt("media_play_pause")}},Et("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>dt("media_next_track")},Et("skipFwd",18,2.2))),Te=Rt.children[1],re=v("select.media-select",{onchange:()=>dt("select_source",{source:re.value})}),Ne=v("select.media-select",{onchange:()=>dt("select_sound_mode",{sound_mode:Ne.value})}),be=v("label.media-field",v("span","Input"),re),Dt=v("label.media-field",v("span","Sound mode"),Ne),Ye=v("div.sheet-note");let me=null,De=null,oe=null,le=null,ye=null,Ut=null;if(X.remote||X.volumeScript){const Be=qe=>Ms("remote","send_command",{command:qe},X.remote).catch(Ze=>Q(`Remote: ${Ze.message||Ze.code||Ze}`)),Ge=qe=>(X.volumeScript?Ms("script",X.volumeScript.replace(/^script\./,""),{steps:qe}):ea(tt,qe>0?"volume_up":"volume_down")).catch(Ze=>Q(`Volume: ${Ze.message||Ze.code||Ze}`)),hn=(qe,Ze,pi,ki="")=>{let ns=0;const Os=()=>{clearInterval(ns),ns=0};return v(`button.round${ki}`,{"aria-label":qe,onpointerdown:Ve=>{Ve.preventDefault(),pi(),Os(),ns=setInterval(pi,260)},onpointerup:Os,onpointerleave:Os,onpointercancel:Os,oncontextmenu:Ve=>Ve.preventDefault()},Ze)},ei=(qe,Ze,pi,ki="")=>v(`button.round${ki}`,{"aria-label":qe,onclick:()=>{pi()}},Ze);De=X.volumeScript?t.lights.find(qe=>qe.type==="soundbar"&&qe.room===X.room&&qe.link?.service==="homeassistant"&&qe.link.id.startsWith("media_player."))?.link.id||null:tt;const Yn=De;oe=v("div.vol-track",v("i.vol-fill")),le=v("span.vol-pct",""),ye=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Yn&&ea(Yn,"volume_mute",{is_volume_muted:!ln(Yn)?.attributes?.is_volume_muted}).catch(qe=>Q(`Mute: ${qe.message||qe.code||qe}`))}},Et("volume",20,2));let hi=null;const Fi=qe=>{const Ze=oe.getBoundingClientRect();return Xn(1-(qe.clientY-Ze.top)/Ze.height,0,1)},Us=qe=>{Xt=Date.now(),oe.style.setProperty("--v",String(qe)),le.textContent=`${Math.round(qe*100)}%`};oe.addEventListener("pointerdown",qe=>{!Yn||ln(Yn)?.attributes?.volume_level==null||(qe.preventDefault(),oe.setPointerCapture(qe.pointerId),hi=!0,Us(Fi(qe)))}),oe.addEventListener("pointermove",qe=>{hi&&Us(Fi(qe))});const fi=qe=>{if(!hi)return;hi=null;const Ze=Fi(qe);Us(Ze),ea(Yn,"volume_set",{volume_level:Math.round(Ze*100)/100}).catch(pi=>Q(`Volume: ${pi.message||pi.code||pi}`))};oe.addEventListener("pointerup",fi),oe.addEventListener("pointercancel",()=>{hi=null});const es=X.remote?v("div.dpad-ring",hn("Up",Et("up",26,2.4),()=>Be("DPAD_UP"),".arrow.up"),hn("Left",Et("back",26,2.4),()=>Be("DPAD_LEFT"),".arrow.left"),hn("Right",Et("next",26,2.4),()=>Be("DPAD_RIGHT"),".arrow.right"),hn("Down",Et("down",26,2.4),()=>Be("DPAD_DOWN"),".arrow.down"),ei("OK",v("span","OK"),()=>Be("DPAD_CENTER"),".ok")):null;Ut=X.remote?ei("Play or pause",Et("play",20,2.2),()=>Be("MEDIA_PLAY_PAUSE")):null;const Bl=X.remote?v("div.remote-keys",ei("Back",Et("undo",20,2.2),()=>Be("BACK")),ei("Home",Et("home",20,2),()=>Be("HOME")),Ut):null;me=v("div.remote-body",v("div.remote-main",es,Bl),v("div.vol-pill",ye,hn("Volume up",Et("plus",20,2.4),()=>Ge(1),".vol-key"),oe,hn("Volume down",Et("minus",20,2.4),()=>Ge(-1),".vol-key"),le))}const ce=X.type==="tv"?uo(X):null,ue=v("div.field-label",v("span","Volume")),Xe=v("div.field-label",v("span","Playback"));wt.push(...me?[v("div.field-label",v("span","Remote")),me]:[],ue,pe,Xe,Rt,...ce?[v("div.field-label",v("span","Backlight from the picture")),ce.el]:[],be,Dt,Ye);const Oi=(Be,Ge,hn)=>{const ei=JSON.stringify(Ge);Be.dataset.key!==ei&&(Be.dataset.key=ei,Be.replaceChildren(...Ge.map(Yn=>v("option",{value:Yn},Yn)))),hn!=null&&document.activeElement!==Be&&(Be.value=hn)};return{nodes:wt,live:!0,update(){const Be=st(),Ge=Be?.attributes||{},hn=r.lights[R].on;gt.classList.toggle("on",hn);const ei=[Ge.app_name,Ge.media_title].filter(Boolean).join(" · ");xt.replaceChildren(c.get(X.room)," · ",v("b",Be?Be.state==="unavailable"?"Offline":Be.state[0].toUpperCase()+Be.state.slice(1):"Not found"),ei?` · ${ei}`:"");const hi=Ge.volume_level!=null&&!X.volumeScript&&!me;pe.style.display=ue.style.display=hi?"":"none",hi&&Date.now()-Xt>2500&&(Ot.set(Math.round(Ge.volume_level*100)),ft.set(Math.round(Ge.volume_level*100),!hn||Ge.is_volume_muted)),hi||ft.set(hn?100:0,!hn),wt[1].style.display=me?"none":"",kt.classList.toggle("on",!!Ge.is_volume_muted);const Fi=Be?.state==="playing";Te.replaceChildren(Et(Fi?"pause":"play",20,2.2)),Ut?.replaceChildren(Et(Fi?"pause":"play",20,2.2));const Us=["playing","paused","buffering"].includes(Be?.state)||!!Ge.media_title;if(Xe.style.display=Rt.style.display=Us?"":"none",oe){const fi=De?ln(De)?.attributes||{}:{},es=fi.volume_level!=null;oe.classList.toggle("unknown",!es),es&&Date.now()-Xt>2500&&(oe.style.setProperty("--v",String(fi.volume_level)),le.textContent=fi.is_volume_muted?"muted":`${Math.round(fi.volume_level*100)}%`),es||(le.textContent=""),ye.replaceChildren(Et(fi.is_volume_muted?"muted":"volume",20,2)),ye.classList.toggle("on",!!fi.is_volume_muted)}be.style.display=Array.isArray(Ge.source_list)&&Ge.source_list.length?"":"none",Array.isArray(Ge.source_list)&&Oi(re,Ge.source_list,Ge.source),Dt.style.display=Array.isArray(Ge.sound_mode_list)&&Ge.sound_mode_list.length?"":"none",Array.isArray(Ge.sound_mode_list)&&Oi(Ne,Ge.sound_mode_list,Ge.sound_mode),Ye.textContent=Be?`${tt}${Ge.source?` · input ${Ge.source}`:""}`:`${tt} is not in Home Assistant right now`,ce?.update()}}}function In(R){const X=b.get(R),tt=X.members.filter(xt=>r.lights[xt]),st=[...new Set(tt.flatMap(xt=>e.lightCfg.get(xt).capabilities))],dt=()=>r.lights[tt.find(xt=>r.lights[xt].on)||tt[0]];return I(tt[0],{name:X.name,caps:st,s:dt,set:xt=>{for(const gt of tt)e.setLight(gt,xt)},toggle:()=>{const xt=!tt.some(gt=>r.lights[gt].on);g(X,xt)},sub:()=>{const xt=tt.filter(gt=>r.lights[gt].on).length;return[`Group · ${tt.length} lamps`," · ",v("b",xt?`${xt} on`:"Off")]}})}function ys(R){const X=h.get(R);if(!X)return null;const tt=v("span.timer-text"),st=v("i"),dt=(Ot,kt,pe,Rt)=>Ms(Ot,kt,pe,Rt).catch(Te=>Q(Te.message||String(Te))),xt=[v("div.timer-line",Et("clock",15,2.2),tt),v("div.timer-bar",st)];let gt=null,ft=null;const wt=X.tplink;if(wt?.enabled||wt?.minutes){const Ot=[];if(wt.enabled&&(gt=v("button.disp-toggle.timer-auto",{onclick:()=>{dt("switch","toggle",{},wt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),Ot.push(gt)),wt.minutes){ft=v("span.timer-mins");const kt=pe=>()=>{const Rt=ln(wt.minutes),Te=Rt?.attributes||{},re=Math.min(Te.max??1440,Math.max(Te.min??1,(Number(Rt?.state)||0)+pe));dt("number","set_value",{value:re},wt.minutes)};Ot.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:kt(-15)},Et("minus",16,2.4)),ft,v("button.round",{"aria-label":"15 minutes more",onclick:kt(15)},Et("plus",16,2.4))))}xt.push(...Ot)}if(X.countdown){const Ot=()=>ln(X.countdown),kt=()=>({s:1,sec:1,min:60,h:3600})[Ot()?.attributes?.unit_of_measurement]||1,pe=Rt=>()=>{dt("number","set_value",{value:Math.round(Rt/kt())},X.countdown)};xt.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:pe(1800)},"30 min"),v("button.pill",{onclick:pe(3600)},"1 h"),v("button.pill",{onclick:pe(2*3600)},"2 h"),v("button.pill",{onclick:pe(0)},"Cancel")))}for(const Ot of X.autos)xt.push(v("p.timer-note",`“${Ot.name}” switches it off ${Cc(Ot.delay)} after it comes on.`));const Xt=v("div.timer-box",...xt);return{el:Xt,update(){const Ot=u.get(R);if(Xt.classList.toggle("running",!!Ot),Ot)tt.replaceChildren("Turns off in ",v("b",x2(Ot.left)),v("span.timer-how",` · ${Ot.how}`)),st.style.width=`${Math.max(0,Math.min(100,Ot.left/Ot.total*100))}%`;else{const kt=wt?.enabled?ln(wt.enabled)?.state==="on":!!wt,pe=Number(ln(wt?.minutes)?.state);tt.replaceChildren(wt&&kt&&pe>0?`Auto-off ${Cc(pe*60)} after it comes on`:X.autos.length?"Switched off by an automation after a while":wt&&!kt?"Auto-off is off":"No timer running"),st.style.width="0%"}if(gt?.classList.toggle("on",ln(wt.enabled)?.state==="on"),ft){const kt=Number(ln(wt.minutes)?.state);ft.textContent=Number.isFinite(kt)?`after ${Cc(kt*60)}`:"—"}}}}function I(R,X=null){const tt=X?{...e.lightCfg.get(R),name:X.name,capabilities:X.caps}:e.lightCfg.get(R),st=X?X.s:()=>r.lights[R],dt=X?X.set:Dt=>e.setLight(R,Dt),xt=tt.capabilities,gt=v("div.sheet-sub"),ft=v("button.round.power",{"aria-label":"Power",onclick:()=>X?X.toggle():dn(R)},Et("power",21,2.2)),wt=ui("%"),Xt=[Sn(tt.name,gt,ft),v("div.readout",wt.el)],Ot={};xt.includes("brightness")&&(Ot.brightness=Er({min:5,max:100,value:Math.round(st().brightness*100),gradient:_p,detent:5,onInput:Dt=>dt({on:!0,brightness:Dt/100})}),Xt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{dt({on:!0,brightness:st().brightness-.1})}},Et("dim",18)),Ot.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{dt({on:!0,brightness:st().brightness+.1})}},Et("bright",18)))));let kt=null;xt.includes("temp")&&(kt=v("span"),Ot.temp=Er({min:2200,max:6500,step:100,value:st().temp,gradient:zE,compact:!0,detent:500,onInput:Dt=>dt({on:!0,temp:Dt})}),Xt.push(v("div.field-label",v("span","Colour temperature"),kt),v("div.slider-row",Ot.temp.el)));let pe=null;const Rt=X?null:tr(tt);Rt&&(pe=v("button.disp-toggle.follow",{onclick:()=>{pe.classList.toggle("on"),Ms("input_boolean","toggle",{},Rt).catch(Dt=>Q(Dt.message||String(Dt)))}},v("span.disp-knob"),v("span",v("b",tt.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Xt.push(pe));const Te=X?null:ys(R);Te&&Xt.push(Te.el);let re=[],Ne=null,be=null;return xt.includes("color")?(be=v("span"),Ne=Mb({value:st().color,onInput:Dt=>dt({on:!0,color:Dt})}),re=vp.map(Dt=>v("button.swatch",{"aria-label":`Colour ${Dt}`,vars:{"--sw":Dt},onclick:()=>{dt({on:!0,color:Dt})}})),Xt.push(v("div.field-label",v("span","Colour"),be),Ne.el,v("div.swatches",re))):Xt.push(v("div.sheet-note",Et(tt.type,20),`${c.get(tt.room)} · drag across a light tile to dim it, or ${Kn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Xt,live:!!pe,update(){const Dt=st();ft.classList.toggle("on",Dt.on),pe&&pe.classList.toggle("on",ln(Rt)?.state==="on"),Te?.update(),X?gt.replaceChildren(...X.sub()):gt.replaceChildren(c.get(tt.room)," · ",v("b",Dt.on?"On":"Off")),wt.set(xt.includes("brightness")?Math.round(Dt.brightness*100):Dt.on?100:0,!Dt.on),Ot.brightness?.set(Math.round(Dt.brightness*100)),Ot.temp?.set(Dt.temp),kt&&(kt.textContent=Dt.color?"—":`${Dt.temp} K`),re.forEach((Ye,me)=>Ye.classList.toggle("selected",Dt.color?.toLowerCase()===vp[me])),Ne?.set(Dt.color),be&&(be.textContent=Dt.color?Dt.color.toUpperCase():"White")}}}function Z(){L.classList.remove("show")}function pt(R){if(!R){Z();return}let X,tt,st,dt;if(R.kind==="light"){const xt=e.lightCfg.get(R.id),gt=r.lights[R.id];X=xt.name,tt=Ka(xt,gt),st=gt.on,dt=Wc(rl(gt,Ys))}else if(R.kind==="group"){const xt=b.get(R.id);if(!xt){Z();return}const gt=xt.members.filter(ft=>r.lights[ft]?.on).length;X=xt.name,tt=`${gt}/${xt.members.length} on · hold for controls`,st=gt>0,dt=xt.color||"#7fb0ff"}else{const xt=e.acCfg.get(R.id),gt=r.acs[R.id];X=xt.name,tt=gt.on?`${gt.idle?"Idle":$c[gt.mode]} ${gt.target}°`:"Off",st=gt.on&&!gt.idle,dt=Wn[gt.mode]}L.replaceChildren(v("i.dot"),X,v("span",tt)),L.classList.toggle("on",st),L.style.setProperty("--dot",dt),L.style.left=`${Xn(R.x,70,vt.clientWidth-70)}px`,L.style.top=`${Math.max(64,R.y)}px`,L.classList.add("show")}function ct(){if(a.sheet?.kind==="ac"){const tt=r.acs[a.sheet.id];return tt.on?tt.mode==="cool"||tt.mode==="heat"||tt.mode==="auto"?VE(tt.target,e.acCfg.get(a.sheet.id)):new Yt(Wn[tt.mode]).multiplyScalar(.38):xr.clone().multiplyScalar(.8)}const R=new Yt(0,0,0);let X=0;for(const tt of t.lights){const st=r.lights[tt.id];if(!st.on||!GE(tt))continue;const dt=tt.capabilities.includes("brightness")?st.brightness:1;rl(st,Ys),R.r+=Ys.r*dt,R.g+=Ys.g*dt,R.b+=Ys.b*dt,X+=dt}return X?(R.multiplyScalar(.42/X),xr.clone().lerp(R,Xn(X/3.5,.25,.8))):xr.clone()}function lt(){Pt();const R=d.map(ft=>r.lights[ft.id]),X=R.filter(ft=>ft.on).length,tt=Object.values(r.acs).filter(ft=>ft.on),st=X>0||tt.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:st?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",X?`${X} of ${R.length}`:"No")),v("span.hs-label",`lights on${tt.length?` · AC ${tt[0].target}°`:""}`)),E.classList.toggle("on",st);for(const[ft,wt]of Ct)wt.classList.toggle("active",e.sceneActive(ft));for(const[ft,{b:wt,count:Xt}]of Jt){wt.classList.toggle("active",a.room===ft);const Ot=d.filter(kt=>(ft==="all"||kt.room===ft)&&r.lights[kt.id].on).length;Xt.textContent=Ot,Xt.classList.toggle("zero",Ot===0||ft==="all")}for(const[ft,{b:wt,count:Xt}]of $){wt.classList.toggle("active",a.level===ft),wt.setAttribute("aria-pressed",String(a.level===ft));const Ot=d.filter(kt=>kt.level===ft&&r.lights[kt.id].on).length;Xt.textContent=Ot,Xt.classList.toggle("zero",Ot===0)}const dt=d.filter(Ft),xt=dt.filter(ft=>r.lights[ft.id].on).length;He.replaceChildren(v("b",a.room==="all"?"Whole home":c.get(a.room)),` · ${xt} of ${dt.length} on`);for(const ft of Vt.values())ft.update();for(const ft of f)ft();di?.update();const gt=Wc(ct());vt.style.setProperty("--mood",gt)}return e.on(()=>lt()),window.addEventListener("keydown",R=>{R.key==="Escape"&&!wn()&&s(null,"escape")}),Qn(),lt(),{canvas:w,card:vt,attach(R){l=R,vt.classList.remove("booting"),nt(R.level),It()},setTimerSources(R){h=R;for(const X of R.keys())Vt.get(X)?.update()},setTimers(R){const X=new Set([...u.keys(),...R.keys()]);u=R;for(const tt of X)Vt.get(tt)?.update();a.sheet?.kind==="light"&&(X.has(a.sheet.id)||h.has(a.sheet.id))&&di?.update()},levelShown:nt,viewMoved(R){at.classList.toggle("show",R)},showTooltip:pt,openSheet:ti,closeSheet:wn,selectRoom:se,toggleLight:dn,get room(){return a.room},setNotch(R){vt.style.setProperty("--notch-x",`${R}px`)},setAgentLive(R){de.hidden=!R},relayout(){vt.classList.remove("relayout"),vt.offsetWidth,vt.classList.add("relayout"),clearTimeout(vt.relayoutTimer),vt.relayoutTimer=setTimeout(()=>vt.classList.remove("relayout"),600)},setGroups(R,X){f.length=0,m=X,b=new Map(R.map(tt=>[tt.id,tt])),Pe.replaceChildren(...R.map(tt=>{const st=v("span.group-dot",{style:{background:tt.color}}),dt=v("span.group-n");let xt=0,gt=!1;const ft=v("button.group",{title:`${tt.name}: ${tt.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(gt){gt=!1;return}const wt=!tt.members.some(Xt=>r.lights[Xt]?.on);g(tt,wt),X.show(tt,!0),setTimeout(()=>X.show(tt,!1),1600)},onpointerdown:()=>{gt=!1,xt=setTimeout(()=>{gt=!0,ti({kind:"group",id:tt.id})},450)},onpointerup:()=>clearTimeout(xt),onpointercancel:()=>clearTimeout(xt),onpointerenter:()=>X.show(tt,!0),onpointerleave:()=>{clearTimeout(xt),a.sheet?.id!==tt.id&&X.show(tt,!1)},oncontextmenu:wt=>wt.preventDefault()},st,v("span.group-name",tt.name),dt);return f.push(()=>{const wt=tt.members.filter(Xt=>r.lights[Xt]?.on).length;ft.classList.toggle("on",wt>0),dt.textContent=`${wt}/${tt.members.length}`}),ft})),Pe.style.display=R.length?"":"none",lt()},confirmPower:Mi,setKioskIcon(R){k.replaceChildren(Et(R?"minimize":"maximize",17))},choose(R,X,tt,{onHover:st=()=>{}}={}){const dt=vt.getBoundingClientRect(),xt=X.x-dt.left,gt=X.y-dt.top,ft=R.length,wt=ft<=2?62:ft<=4?74:88,Xt=()=>{Ee.classList.add("hidden"),Ee.replaceChildren(),st(null)},Ot=R.slice(0,8).map((kt,pe)=>{const Rt=kt.kind==="ac"?e.acCfg.get(kt.id):e.lightCfg.get(kt.id),Te=-Math.PI/2+pe*2*Math.PI/Math.min(ft,8),re=kt.kind==="ac"?r.acs[kt.id]?.on:r.lights[kt.id]?.on,Ne=(Rt?.name||kt.id).length>16?`${(Rt?.name||kt.id).slice(0,15)}…`:Rt?.name||kt.id;return v(`button.ring-item${re?".on":""}`,{style:{left:`${xt+Math.cos(Te)*wt}px`,top:`${gt+Math.sin(Te)*wt}px`},onclick:be=>{be.stopPropagation(),Xt(),tt(kt)},onpointerenter:()=>st(kt),onpointerleave:()=>st(null)},v("span.ring-icon",Et(kt.kind==="ac"?Rt?.type==="thermostat"?"thermo":"ac":Rt?.type||"bulb",17)),v("span.ring-name",Ne))});Ee.replaceChildren(v("div.ring-dot",{style:{left:`${xt}px`,top:`${gt}px`}}),...Ot),Ee.classList.remove("hidden"),Ee.onpointerdown=kt=>{kt.target===Ee&&Xt()}},toast:Q,setSunMode:y,setWeather:jt,safetyTap:Dn,themeChanged(){xr.set(nu().mood),lt()},anchorMenu:ht}}const cu=["sun","sofa","film","moon","door","bed","tv","sparkles"],du=["north","south","east","west"],WE=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],xp=["id","name","room","type","pos","y","rot","length","capabilities","color"],yp=["id","name","room","wall","pos","y","min","max"];class Q0 extends Error{}const xe=n=>{throw new Q0(n)},hs=n=>typeof n=="number"&&Number.isFinite(n),El=n=>Array.isArray(n)&&n.length===2&&n.every(hs),$i=n=>Math.round(n*100)/100,Ir=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function XE(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Or.some(s=>i[s])){for(const s of Or)delete i[s];i.linked=!0}return t}function qE(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,Ir(s,Or)]));for(const s of n[e]||[]){delete s.linked;for(const o of Or)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function al(n,t){(!n||typeof n!="object")&&xe(`${t}: a furniture item must be an object`),_l.includes(n.type)||xe(`${t}: unknown furniture type "${n.type}". Use one of: ${_l.join(", ")}`),El(n.pos)||xe(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=Ir(n,WE);e.pos=e.pos.map($i),e.rot!=null&&(hs(e.rot)||xe(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(hs(e[i])&&e[i]>.1&&e[i]<12)&&xe(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(El(e.size)&&e.size.every(i=>i>.1&&i<15))&&xe(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&xe(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&xe(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Nr(n,[t,e],i){const s=pu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const uu=(n,t)=>t?.level??pu(n)[0].id,Xc=(n,t,e)=>uu(n,t)===uu(n,e);function Xs(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&xe(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function Mp(n,t){return Array.isArray(n)&&n.length===4&&n.every(hs)&&n[2]>.3&&n[3]>.3||xe(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map($i)}function YE(n,t){(!Array.isArray(t)||!t.length)&&xe('"operations" must be a non-empty list');const e=structuredClone(n);for(const d of["rooms","openings","furniture","lights","acs","scenes"])e[d]=e[d]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],c=(d,h)=>((!Number.isInteger(d.index)||d.index<0||d.index>=i)&&xe(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(d.index)&&xe(`${h}: furniture #${d.index} is already removed in this edit`),d.index);return t.forEach((d,h)=>{const u=`Operation ${h+1} (${d?.op})`;switch((!d||typeof d!="object")&&xe(`Operation ${h+1} must be an object`),d.op){case"set_home":{d.name!=null&&(e.name=String(d.name).slice(0,60)),d.outdoorTemp!=null&&(hs(d.outdoorTemp)||xe(`${u}: outdoorTemp must be a number`),e.outdoorTemp=d.outdoorTemp),d.wallHeight!=null&&(hs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||xe(`${u}: wallHeight must be 1.8–6 m`),e.wallHeight=d.wallHeight),d.camera!=null&&(e.camera={...e.camera,...Ir(d.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&xe(`${u}: "id" must be a short word like "office"`),e.rooms.some(g=>g.id===d.id)&&xe(`${u}: a room "${d.id}" already exists`),d.floor!=null&&!br.includes(d.floor)&&xe(`${u}: "floor" must be one of ${br.join(", ")}`);const f={id:d.id,name:String(d.name||d.id),rect:Mp(d.rect,u),floor:d.floor||"oak"};d.level!=null&&(f.level=String(d.level)),e.rooms.push(f),l.push(`added room ${d.name||d.id}`);break}case"add_floor":case"update_floor":{const f=d.op==="add_floor";if((typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&xe(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let g=e.levels.find(_=>_.id===d.id);f&&g&&xe(`${u}: a floor "${d.id}" already exists`),!f&&!g&&xe(`${u}: there is no floor "${d.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(g={id:d.id,name:String(d.name||d.id)},d.below?e.levels.unshift(g):e.levels.push(g)),d.name!=null&&(g.name=String(d.name).slice(0,40)),d.wallHeight!=null&&(hs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||xe(`${u}: wallHeight must be 1.8–6 m`),g.wallHeight=d.wallHeight),l.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=e.rooms[Xs(e.rooms,d.id,"room")];if(d.name!=null&&(f.name=String(d.name)),d.rect!=null){const g=Mp(d.rect,u),[_,p]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(d.moveContents!==!1&&(_||p)){const m=b=>Nr({rooms:[f]},b);for(const b of e.furniture)Xc(e,b,f)&&m(b.pos)&&(b.pos=[$i(b.pos[0]+_),$i(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[$i(b.pos[0]+_),$i(b.pos[1]+p)])}f.rect=g}d.floor!=null&&(br.includes(d.floor)||xe(`${u}: "floor" must be one of ${br.join(", ")}`),f.floor=d.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Xs(e.rooms,d.id,"room");[...e.lights,...e.acs].filter(p=>p.room===d.id).some(Bn)&&xe(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,m)=>{m<i&&Xc(e,p,_)&&Nr({rooms:[_]},p.pos)&&o.add(m)}),e.lights=e.lights.filter(p=>p.room!==d.id),e.acs=e.acs.filter(p=>p.room!==d.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Xs(e.rooms,d.room,"room")];Array.isArray(d.items)||xe(`${u}: "items" must be a list of furniture`),e.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Xc(e,g,f)&&Nr({rooms:[f]},g.pos)?.id===f.id&&o.add(_)}),d.items.forEach((g,_)=>a.push(al(f.level&&!g?.level?{...g,level:f.level}:g,`${u}, item ${_+1}`))),l.push(`refurnished ${f.name} (${d.items.length} pieces)`);break}case"add_furniture":{const f=d.items||[d.item];f.forEach((g,_)=>a.push(al(g,`${u}, item ${_+1}`))),l.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=c(d,u);e.furniture[f]=al({...e.furniture[f],...d.set||{}},u),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=c(d,u);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=d.type||"door";["door","window","open"].includes(f)||xe(`${u}: "type" must be door, window or open`),(!El(d.from)||!El(d.to))&&xe(`${u}: "from" and "to" must be [x, z] points on a wall`),d.from[0]!==d.to[0]&&d.from[1]!==d.to[1]&&xe(`${u}: an opening must be horizontal or vertical`);const g={type:f,from:d.from.map($i),to:d.to.map($i)};d.level!=null&&(g.level=String(d.level)),f==="window"&&(hs(d.sill)&&(g.sill=d.sill),hs(d.head)&&(g.head=d.head)),e.openings.push(g),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(d.index)||d.index<0||d.index>=s)&&xe(`${u}: "index" must be 0–${s-1}`),r.add(d.index),l.push(`removed ${e.openings[d.index].type} #${d.index}`);break}case"add_light":case"add_ac":{const f=d.op==="add_light",g=f?e.lights:e.acs,_=Ir(d,f?xp:yp);(typeof _.id!="string"||!_.id)&&xe(`${u}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&xe(`${u}: id "${_.id}" is taken`),f&&!nd.includes(_.type)&&xe(`${u}: "type" must be one of ${nd.join(", ")}`),!f&&!du.includes(_.wall)&&xe(`${u}: "wall" must be one of ${du.join(", ")}`),g.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=d.op==="update_light",g=f?e.lights:e.acs,_=Xs(g,d.id,f?"light":"AC"),p=Ir(d.set,(f?xp:yp).filter(m=>m!=="id"));(Or.some(m=>d.set?.[m])||d.set?.linked!=null)&&xe(`${u}: links to real devices are made in the editor, not here`),Object.assign(g[_],p),l.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=d.op==="remove_light",g=f?e.lights:e.acs,_=Xs(g,d.id,f?"light":"AC");Bn(g[_])&&xe(`${u}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(_,1);for(const m of e.scenes)delete m[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=d.op==="add_scene",g=f?d:{...e.scenes[Xs(e.scenes,d.id,"scene")],...d.set||{}};f&&e.scenes.some(p=>p.id===d.id)&&xe(`${u}: a scene "${d.id}" already exists`),(typeof g.id!="string"||!g.id)&&xe(`${u}: "id" is required`),g.icon!=null&&!cu.includes(g.icon)&&xe(`${u}: "icon" must be one of ${cu.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&xe(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&xe(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(m=>m.id===p)&&xe(`${u}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===d.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Xs(e.scenes,d.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:xe(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((d,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((d,h)=>!r.has(h)),{plan:e,changes:l,warnings:tm(e)}}function tm(n){try{gu(structuredClone(n))}catch(e){xe(e.message)}const t=[];n.furniture.forEach((e,i)=>{_l.includes(e.type)||xe(`Furniture #${i} has unknown type "${e.type}"`),Nr(n,e.pos,uu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Nr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function KE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&xe('"plan" must be a floor plan object with a "rooms" list');const e=qE(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>al(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Bn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&xe(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:tm(e)}}const ZE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function qc(){return _l.map(n=>{const[t,e]=f2({type:n});return{type:n,footprint:[$i(t),$i(e)],about:ZE[n]||n}})}const yr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Mr={warm:2700,neutral:4e3,cool:6500},Za=(n,t,e)=>Math.min(e,Math.max(t,n)),bp=n=>`${Math.round(n*100)}%`;class hu extends Error{}const Fn=n=>{throw new hu(n)};function jE({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(A=>[A.id,A.name]));function a(A){const F=A.capabilities;return F.length?[F.includes("brightness")&&"dims",F.includes("temp")&&"white temperature",F.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(A,F=o.lights[A.id]){if(!F.on)return"off";const y=["on"];return A.capabilities.includes("brightness")&&y.push(bp(F.brightness)),F.color&&A.capabilities.includes("color")?y.push(`colour ${F.color}`):A.capabilities.includes("temp")&&y.push(`${F.temp} K`),y.join(", ")}function c(A,F=o.acs[A.id]){const y=`room ${F.roomTemp.toFixed(1)}°C`;return F.on?`on, ${F.mode}, target ${F.target}°C, fan ${F.fan} (${y})`:`off (${y})`}const d=A=>({id:A.id,name:A.name,room:A.room,type:A.type,abilities:A.capabilities,real:Bn(A),...o.lights[A.id],brightness:Math.round(o.lights[A.id].brightness*100)}),h=A=>({id:A.id,name:A.name,room:A.room,real:Bn(A),min:A.min,max:A.max,modes:n.acFeatures(A.id).modes,fans:n.acFeatures(A.id).fans,on:o.acs[A.id].on,target:o.acs[A.id].target,mode:o.acs[A.id].mode,fan:o.acs[A.id].fan,roomTemp:o.acs[A.id].roomTemp});function u(){const A=t.lights.filter(P=>o.lights[P.id].on).length,F=t.acs.filter(P=>o.acs[P.id].on).length,y=t.scenes.find(P=>P.id===o.scene),D=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${A} on), ${t.acs.length} air conditioners (${F} running).${y?` Active scene: ${y.name}.`:""}`];for(const P of t.rooms){const Y=t.lights.filter(rt=>rt.room===P.id),et=t.acs.filter(rt=>rt.room===P.id);if(!Y.length&&!et.length){D.push("",`${P.name} [${P.id}] — no devices`);continue}D.push("",`${P.name} [${P.id}]`);for(const rt of Y)D.push(`  • ${rt.name} [${rt.id}] — light (${rt.type}; ${a(rt)}): ${l(rt)}`);for(const rt of et)D.push(`  • ${rt.name} [${rt.id}] — air conditioner (${rt.min}–${rt.max}°C): ${c(rt)}`)}return t.scenes.length&&D.push("",`Scenes: ${t.scenes.map(P=>`${P.name} [${P.id}]`).join(", ")}`),D.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(A=>({id:A.id,name:A.name,lights:t.lights.filter(F=>F.room===A.id).map(d),acs:t.acs.filter(F=>F.room===A.id).map(h)})),scenes:t.scenes.map(A=>({id:A.id,name:A.name}))}}const g=A=>String(A).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(A,F,y){A==null&&Fn(`Say which ${y} to change: ids, room ids, names, or "all".`);const D=Array.isArray(A)?A:[A];D.length||Fn(`The list of ${y} is empty.`);const P=new Set;for(const Y of D){const et=g(Y);if(et==="all"||et==="*"||et==="everything"){for(const J of F)P.add(J);continue}const rt=F.find(J=>J.id===Y);if(rt){P.add(rt);continue}const St=t.rooms.find(J=>J.id===Y||g(J.name)===et);if(St){const J=F.filter(Lt=>Lt.room===St.id);J.length||Fn(`${St.name} has no ${y}.`);for(const Lt of J)P.add(Lt);continue}const Pt=F.filter(J=>g(J.name)===et||g(`${r.get(J.room)} ${J.name}`)===et);if(Pt.length===1){P.add(Pt[0]);continue}const W=F.filter(J=>g(`${r.get(J.room)} ${J.name} ${J.id}`).includes(et));if((Pt.length>1||W.length>1)&&Fn(`"${Y}" matches several ${y}: ${(Pt.length>1?Pt:W).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),W.length===1){P.add(W[0]);continue}Fn(`No ${y.replace(/s$/,"")} matches "${Y}". Known: ${F.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...P]}function p(A){const F=g(A);if(yr[F])return yr[F];const y=String(A).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(y)?y.toLowerCase():(Fn(`Colour "${A}" is not understood. Use #rrggbb or one of ${Object.keys(yr).join(", ")}.`),null)}function m(A){const F=_(A.lights??A.targets??A.target,t.lights,"lights"),y=[],D=[];for(const P of F){const Y=P.capabilities,et={};if(A.on!=null&&(et.on=!!A.on),A.brightness!=null){const rt=Number(A.brightness);Number.isFinite(rt)||Fn('"brightness" is a percentage, 1–100.'),Y.includes("brightness")?(et.brightness=Za(rt>1||rt===0?rt/100:rt,.05,1),et.on??=!0):y.push(`${P.name} cannot dim.`)}A.white!=null&&A.color_temperature==null&&(A.color_temperature=Mr[g(A.white)]??Fn('"white" is warm, neutral or cool.')),A.color_temperature!=null&&(Y.includes("temp")?(et.temp=Za(Number(A.color_temperature),2200,6500),et.color=null,et.on??=!0):y.push(`${P.name} has no adjustable white.`)),A.color!=null&&(Y.includes("color")?(et.color=p(A.color),et.on??=!0):y.push(`${P.name} cannot change colour.`)),A.toggle&&(et.on=!o.lights[P.id].on),Object.keys(et).length&&(n.setLight(P.id,et),D.push(P))}return!D.length&&!y.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:D,notes:y}}function b(A){const F=_(A.acs??A.targets??A.target,t.acs,"air conditioners"),y=[],D=[];for(const P of F){const Y=n.acFeatures(P.id),et={};if(A.temperature!=null){const rt=Math.round(Number(A.temperature));Number.isFinite(rt)||Fn('"temperature" is in °C.'),(rt<P.min||rt>P.max)&&y.push(`${P.name} goes from ${P.min} to ${P.max}°C; set to ${Za(rt,P.min,P.max)}.`),et.target=Za(rt,P.min,P.max)}A.mode!=null&&(Y.modes.includes(A.mode)||Fn(`${P.name} modes: ${Y.modes.join(", ")}.`),et.mode=A.mode),A.fan!=null&&(Y.fans.includes(A.fan)||Fn(`${P.name} fan speeds: ${Y.fans.join(", ")}.`),et.fan=A.fan),A.on!=null?et.on=!!A.on:Object.keys(et).length&&(et.on=!0),Object.keys(et).length&&(n.setAC(P.id,et),D.push(P))}return D.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:D,notes:y}}function T(A){const F=g(A.scene??""),y=t.scenes.find(D=>D.id===A.scene||g(D.name)===F);return y||Fn(`No scene "${A.scene}". Scenes: ${t.scenes.map(D=>`${D.name} [${D.id}]`).join(", ")||"none"}.`),n.applyScene(y.id),y}function M(A,F,y){return[...A.map(P=>y==="light"?`${r.get(P.room)} · ${P.name}: ${l(P)}`:`${r.get(P.room)} · ${P.name}: ${c(P)}`),...F].join(`
`)}function w(A,F){const y=A.map(Y=>Y.name),D=y.length>3?`${y.length} ${F==="light"?"lights":"ACs"}`:y.join(", ");if(F==="light"){const Y=A.filter(Pt=>o.lights[Pt.id].on).length,et=Y===A.length?"On":Y===0?"Off":"Set",rt=o.lights[A[0].id],St=A.length===1&&rt.on&&A[0].capabilities.includes("brightness")?` · ${bp(rt.brightness)}`:"";return`${et}: ${D}${St}`}const P=o.acs[A[0].id];return P.on?`${D} → ${P.target}° ${P.mode}`:`Off: ${D}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:qc().map(A=>A.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Mr)},color:{type:"string",description:`#rrggbb or ${Object.keys(yr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:F,notes:y}=m(A);return{text:M(F,y,"light")||y.join(`
`),summary:F.length?w(F,"light"):y[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Up},fan:{type:"string",enum:Op}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:F,notes:y}=b(A);return{text:M(F,y,"ac"),summary:w(F,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const F=T(A),y=t.lights.filter(D=>o.lights[D.id].on);return{text:`Scene "${F.name}" is on. Lights on now: ${y.map(D=>`${D.name} (${l(D)})`).join(", ")||"none"}.`,summary:`Scene · ${F.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const A=XE(e),F=(A.furniture||[]).map((y,D)=>({index:D,...y}));return{text:`${wp}

Furniture catalogue (type — default [width, depth] in m — notes):
`+qc().map(y=>`  ${y.type} — [${y.footprint.join(", ")}] — ${y.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...A,furniture:F},null,1)}`,data:{plan:{...A,furniture:F},catalogue:qc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:br,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${nd.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:du},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:cu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(A){const{plan:F,changes:y,warnings:D}=YE(e,A.operations);return{text:`Saved: ${y.join("; ")}. The 3D model on the user's screen is updating now.`+(D.length?`
Check: ${D.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:A.note||JE(y.join(", ")),savePlan:F}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(A){const F=typeof A.plan=="string"?JSON.parse(A.plan):A.plan;for(const P of F?.furniture||[])delete P.index;const{plan:y,warnings:D}=KE(e,F);return{text:"Saved. The 3D model on the user's screen is updating now."+(D.length?`
Check: ${D.join("; ")}.`:""),summary:A.note||"Replaced the floor plan",savePlan:y}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(A){A.room&&!t.rooms.some(P=>P.id===A.room)&&Fn(`No room "${A.room}".`);const F=await i?.(A.room||null);F||Fn("The 3D view cannot draw right now.");const[y,D]=F.split(",");return{image:{data:D,mimeType:y.slice(5).split(";")[0]},text:`The 3D model${A.room?` of ${r.get(A.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(A,F)=>A.group==="read"||A.group==="control"&&F?.control!==!1||A.group==="edit"&&F?.edit!==!1;function S(A){return E.filter(F=>x(F,A)).map(({name:F,title:y,description:D,inputSchema:P,annotations:Y})=>({name:F,title:y,description:D,inputSchema:P,annotations:Y}))}async function k(A,F,y,D){const P=E.find(Y=>Y.name===A);if(!P)return O(`Unknown tool "${A}". Tools: ${S(y).map(Y=>Y.name).join(", ")}.`,`Unknown tool ${A}`);if(!x(P,y))return O(`The owner of this home has not allowed ${P.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${P.title}`);try{const Y=await P.run(F||{});P.group==="control"&&s?.({client:D,summary:Y.summary});const et=[];Y.image&&et.push({type:"image",...Y.image}),et.push({type:"text",text:Y.text});const rt={content:et,isError:!1,summary:Y.summary,quiet:Y.quiet||!1};return Y.data&&(rt.structuredContent=Y.data),Y.savePlan&&(rt.savePlan=Y.savePlan),Y.undo&&(rt.undo=!0),rt}catch(Y){return!(Y instanceof hu)&&!(Y instanceof Q0)&&!(Y instanceof SyntaxError)&&console.error(Y),O(Y.message,`${P.title} failed: ${Y.message.length>80?`${Y.message.slice(0,78)}…`:Y.message}`)}}function O(A,F){return{content:[{type:"text",text:`Error: ${A}`}],isError:!0,summary:F}}function G(A,F,y,D){const[P,Y,et,rt]=A,St=(W,J)=>({text:`${W}

${H(F)}`,summary:J,ok:!0}),Pt=(W,J=400)=>({text:`Not done: ${W}

The guide with every link: ${F}`,status:J,ok:!1,summary:`Link refused: ${W}`});try{if(P==="state"||!P)return{text:`${u()}

${H(F)}`,summary:"Looked at the home",ok:!0};if(y?.control===!1)return Pt("the owner has not allowed controlling devices through this link.",403);let W;if(P==="light"){const J={lights:[Y]};if(et==="on"||et==="off")J.on=et==="on";else if(et==="toggle")J.toggle=!0;else if(et==="brightness")J.brightness=Number(rt);else if(Mr[et])J.color_temperature=Mr[et];else if(et==="kelvin")J.color_temperature=Number(rt);else if(et==="color")J.color=rt;else return Pt(`unknown light action "${et}".`);return W=m(J),s?.({client:D,summary:w(W.changed,"light")}),St(`Done.
${M(W.changed,W.notes,"light")}`,w(W.changed,"light"))}if(P==="ac"){const J={acs:[Y]};if(et==="on"||et==="off")J.on=et==="on";else if(et==="temp")J.temperature=Number(rt);else if(et==="mode")J.mode=rt;else if(et==="fan")J.fan=rt;else return Pt(`unknown AC action "${et}".`);return W=b(J),s?.({client:D,summary:w(W.changed,"ac")}),St(`Done.
${M(W.changed,W.notes,"ac")}`,w(W.changed,"ac"))}if(P==="scene"){const J=T({scene:Y});return s?.({client:D,summary:`Scene · ${J.name}`}),St(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(P==="room"||P==="all"){const J=P==="room"?Y:"all",[Lt,qt]=P==="room"?[et,rt]:[Y,et];if(P==="all"&&Lt==="off"){n.setAllLights(!1);for(const ut of t.acs)n.setAC(ut.id,{on:!1});return s?.({client:D,summary:"Everything off"}),St("Done. Every light and air conditioner is off.","Everything off")}if(Lt==="lights"&&(qt==="on"||qt==="off")){W=m({lights:[J],on:qt==="on"});const ut=`${qt==="on"?"On":"Off"}: ${J==="all"?"all lights":`${r.get(J)||J} lights`}`;return s?.({client:D,summary:ut}),St(`Done.
${M(W.changed,W.notes,"light")}`,ut)}if(Lt==="acs"&&(qt==="on"||qt==="off")){W=b({acs:[J],on:qt==="on"});const ut=`${qt==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${r.get(J)||J} ACs`}`;return s?.({client:D,summary:ut}),St(`Done.
${M(W.changed,W.notes,"ac")}`,ut)}}return Pt(`"${A.join("/")}" is not an action link.`,404)}catch(W){return W instanceof hu||console.error(W),Pt(W.message)}}const H=A=>`The home now:
${u()}

All actions: ${A}`;function U(A){const F=[A?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",A?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${F.length?` and ${F.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(A?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function B(A,F){const y=F?.control!==!1,D=F?.edit!==!1,P=[];if(P.push(`# House Control — ${t.name}`,""),P.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),P.push("## Rules",""),P.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),P.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),P.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),P.push("- Air conditioners may be infrared: the state below is what was last sent to them."),y||P.push("- The owner made this link read-only for devices: you can look, but not switch anything."),P.push(""),P.push("## How to act",""),P.push("Use the first of these that you can:",""),P.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${A}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(F).map(Y=>Y.name).join(", ")}.`),P.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${A}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${A}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${A}/api/tools\`; OpenAPI: \`${A}/openapi.json\`.`),P.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${A}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),P.push(""),P.push("## The home right now","","```",u(),"```",""),P.push(`Fresh state at any time: ${A}/do/state`,""),y){P.push("## Action links",""),P.push("### Everything"),P.push(`- All lights on: ${A}/do/all/lights/on`),P.push(`- All lights off: ${A}/do/all/lights/off`),t.acs.length&&P.push(`- Every air conditioner off: ${A}/do/all/acs/off`),P.push(`- Everything off (lights and air conditioners): ${A}/do/all/off`);for(const Y of t.scenes)P.push(`- Scene "${Y.name}": ${A}/do/scene/${encodeURIComponent(Y.id)}`);for(const Y of t.rooms){const et=t.lights.filter(St=>St.room===Y.id),rt=t.acs.filter(St=>St.room===Y.id);if(!(!et.length&&!rt.length)){P.push("",`### ${Y.name}`),et.length>1&&P.push(`- All ${Y.name} lights: on ${A}/do/room/${Y.id}/lights/on · off ${A}/do/room/${Y.id}/lights/off`);for(const St of et){const Pt=`${A}/do/light/${encodeURIComponent(St.id)}`,W=[`on ${Pt}/on`,`off ${Pt}/off`];if(St.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])W.push(`${J}% ${Pt}/brightness/${J}`);if(St.capabilities.includes("temp"))for(const J of Object.keys(Mr))W.push(`${J} white ${Pt}/${J}`);if(St.capabilities.includes("color"))for(const J of Object.keys(yr))W.push(`${J} ${Pt}/color/${J}`);P.push(`- ${St.name} [${l(St)}]: ${W.join(" · ")}`)}for(const St of rt){const Pt=`${A}/do/ac/${encodeURIComponent(St.id)}`,W=n.acFeatures(St.id),J=[];for(let Lt=Math.max(St.min,17);Lt<=Math.min(St.max,28);Lt++)J.push(`${Lt}° ${Pt}/temp/${Lt}`);P.push(`- ${St.name} [${c(St)}]: on ${Pt}/on · off ${Pt}/off`),P.push(`  - temperature (switches it on): ${J.join(" · ")}`),P.push(`  - mode: ${W.modes.map(Lt=>`${Lt} ${Pt}/mode/${Lt}`).join(" · ")}`),P.push(`  - fan: ${W.fans.map(Lt=>`${Lt} ${Pt}/fan/${Lt}`).join(" · ")}`)}}}P.push("")}if(D){P.push("## Changing the home itself (the 3D model)",""),P.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),P.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${A}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),P.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),P.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),P.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const Y=t.rooms[0]?.id||"living";P.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${Y}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),P.push(wp,"")}return P.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),P.join(`
`)}return{async handle(A){const{op:F,permissions:y,base:D,client:P}=A;switch(F){case"tools":return{tools:S(y)};case"call":return k(A.tool,A.arguments,y,P);case"guide":return{text:B(D,y)};case"instructions":return{text:U(y)};case"link":return G(A.path||[],D,y,P);default:return{error:`Unknown request ${F}`}}}}}const JE=n=>n.charAt(0).toUpperCase()+n.slice(1),wp=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,QE=720,Sp=360,Ep=480,tT=600;function eT(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Ep,Math.max(Sp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=QE&&n>t*.8){const s=Math.min(Ep,Math.max(Sp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=tT&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const nT=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function iT(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const sT=900;let Yc=0,Tp=0;function oT(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Ap(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Cp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Kc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function rT(){const n=oT();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Ap(n)){Cp(n,t),Yc=i+sT,Kc(e);return}if(i<Yc){Kc(e);return}t!=="pointermove"&&i-Tp>1e3&&(Tp=i,Cp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Yc||Ap(n))&&Kc(e)},{capture:!0,passive:!1})}}Yu();yl();const Zc=[62,50],zo=document.getElementById("app");Kn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Kn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function jc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function aT(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function lT(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Ur(n,t){console.error(t),zo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function cT(){let n,t;try{t=await mu(),n=gu(structuredClone(t))}catch(y){Ur("Could not open this home",y);return}KS(n.theme);const e=qm(n);_m(n);const i=[...n.lights,...n.acs].some(Bn);if(!e.restored&&!i){const y=n.scenes.find(D=>D.id==="cozy")||n.scenes[1]||n.scenes[0];y&&e.applyScene(y.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=$E(zo,n,e,{onFocus:y=>s?.focus(y),onSunMode:()=>f(),onMenu:(y,D)=>{if(D!=="escape"){if(D!=="agent")if(D==="scan")aT("scan",o.room!=="all"?o.room:null);else if(D==="kiosk"){const{on:P,ok:Y}=gE();o.setKioskIcon(P),o.toast(Y?P?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else D==="layout"?o.openSheet({kind:"display"}):lT()}}});try{let y=function(P){if(P.kind==="ac"||P.kind==="group"){o.openSheet({kind:P.kind,id:P.id});return}const Y=e.lightCfg.get(P.id);if(Y.dumb||Y.plate&&!Bn(Y)){D(P);return}o.openSheet({kind:"light",id:P.id})},D=function(P){if(P)if(P.kind==="light"){const Y=e.lightCfg.get(P.id);if(["leak","gas","co2"].includes(Y.type)){o.safetyTap(Y);return}if(["valve","siren"].includes(Y.type)){o.confirmPower(Y,!e.state.lights[Y.id]?.on,()=>{e.toggleLight(Y.id)});return}if(!n.explainSwitches&&(Y.dumb||Y.plate&&!Bn(Y))){const et=Y.dumb&&Y.poweredBy?e.lightCfg.get(Y.poweredBy):null,rt=et?et.id:P.id;o.confirmPower(e.lightCfg.get(rt),!e.state.lights[rt]?.on,()=>{e.toggleLight(rt);for(const St of n.lights)St.poweredBy===rt&&s.highlight(St.id,2)});return}if(Y.dumb){const et=Y.poweredBy&&e.lightCfg.get(Y.poweredBy);et&&s.highlight(et.id),o.toast(et?`${Y.name} is powered by ${et.name}${Bn(et)?"":" (a plain switch)"}`:`${Y.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(Y.plate&&!Bn(Y)){s.highlight(Y.id,2);const et=n.lights.filter(rt=>rt.poweredBy===Y.id).map(rt=>rt.name);o.toast(`${Y.name} is a plain switch${et.length?` for ${et.join(", ")}`:""}`);for(const rt of n.lights)rt.poweredBy===Y.id&&s.highlight(rt.id,2);return}o.confirmPower(Y,!e.state.lights[P.id].on,()=>{e.toggleLight(P.id);for(const et of n.lights)et.poweredBy===P.id&&s.highlight(et.id,2)})}else P.kind==="ac"?o.openSheet(P):P.kind==="room"&&o.selectRoom(P.id)};s=U0(o.canvas,n,e,{background:nu().bg,level:dT(n),onLevel(P){o.levelShown(P);try{localStorage.setItem(em(n),P)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:P=>{if(gs.low||gs.source==="pinned"||N0())return;const Y=jd(Zd.low);s?.setGraphics({...Y}),yl(),o.toast(`Switched to Low power for smooth motion on this device (${P} fps). Display settings change it back.`)},onPick:P=>D(P),onAmbiguous:(P,Y,et)=>o.choose(P,Y,rt=>et==="hold"?y(rt):D(rt),{onHover:rt=>{rt?.kind==="light"&&s.highlight(rt.id,1.2)}}),onHold:P=>y(P)})}catch(y){Ur("3D view failed to start",y);return}o.attach(s),vE(),Am(n,(y,D)=>s.setPresence(y,D));let r=new Map;y2(n,{sources(y){o.setTimerSources(y);const D=new Map;for(const[P,Y]of y)D.set(Y.entity,[...D.get(Y.entity)||[],P]);r=new Map;for(const P of D.values()){const Y=P.filter(et=>!n.lights.find(rt=>rt.id===et)?.plate);for(const et of Y.length?Y:P)r.set(et,!0)}},tick(y){o.setTimers(y),s.setTimers(new Map([...y].filter(([D])=>r.has(D))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",c={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let d="auto";try{const y=localStorage.getItem(l);(y==="day"||y==="night")&&(d=y)}catch{}let h=null;function u(){a||(s.setSun(d==="auto"?h:c[d]),o.setSunMode(d))}function f(){d={auto:"day",day:"night",night:"auto"}[d];try{d==="auto"?localStorage.removeItem(l):localStorage.setItem(l,d)}catch{}u()}if(qS(y=>{s?.setBackground?.(y.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&Tm(y=>{o.setWeather(y),n.weatherFx!==!1&&s.setWeather(y&&!y.stale?y:null)},{entity:n.weather||null}),a){const[y,D]=a.split(",").map(Number);s.setSun({azimuth:y,elevation:D})}else Em(y=>{h=y,d==="auto"&&s.setSun(y)}),u();const g=wm(n).map((y,D)=>({...y,color:xl[D%xl.length]}));g.length&&(s.setGroups(g),o.setGroups(g,{toggle:(y,D)=>Sm(y.id,D).catch(P=>o.toast(`${y.name}: ${P.message||P}`)),show:(y,D)=>s.showGroup(y.id,D)}));const _=document.documentElement,[p,m,b,T]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(T?{x:p,y:m,width:b,height:T}:null),w=null,L=innerWidth>=600;function z(){if(!Kn)return;const y=eT(innerWidth,innerHeight,M,P0()),D=innerWidth>=600;if(w&&D&&!L&&s.intro(),L=D,nT(w,y))return;const P=w&&w.kind!==y.kind;w=y,_.classList.toggle("split",y.kind==="split"),_.classList.toggle("table",y.kind==="table");for(const[Y,et]of[["--split-start",y.start],["--split-end",y.end]])et==null?_.style.removeProperty(Y):_.style.setProperty(Y,`${Math.round(et)}px`);P&&(o.relayout(),G())}mi.setFold=y=>{M=y||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const E=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const S=n.scenesDock;_.dataset.dock=S;let k=0;function O(){let y=0;try{const D=window.frameElement;if(D){const P=window.parent.visualViewport?.height||window.parent.innerHeight;y=Math.max(0,Math.min(innerHeight*.5,Math.round(D.getBoundingClientRect().bottom-P)))}}catch{}y!==k&&(k=y,document.documentElement.style.setProperty("--frame-cut",`${y}px`),G())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(O),{capture:!0,passive:!0})}catch{}function G(){const y=Kn?50+jc():Zc[0],D=innerWidth<600;x&&D?s.setInsets(jc()+140,E+86+k):x&&S==="top"?s.setInsets(y+84,E):x&&S==="bottomRight"?s.setInsets(y,E+90):x?s.setInsets(y,E,S==="rail"?84:112):Kn?s.setInsets(50+jc(),(w?.kind==="stack"?36:0)+E):s.setInsets(Zc[0],Zc[1]+E)}G(),O(),setTimeout(O,800),new ResizeObserver(()=>{O(),Kn?G():s.resize()}).observe(o.canvas);const H=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(mi.shown=H,mi.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},mi.setNotch=y=>o.setNotch(y),Kn){let y=null;window.addEventListener("pointerdown",D=>{const P=w?.kind==="split"?w.end:0;y=D.clientX>=P&&D.clientX-P<28?{x:D.clientX,y:D.clientY}:null},!0),window.addEventListener("pointerup",D=>{const P=y&&D.clientX-y.x>56&&Math.abs(D.clientY-y.y)<80;y=null,P&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{y=null},!0)}mi.applyRemote=y=>e.applyRemote(y),e.onSettled=ym,Mm(y=>e.applyRemote(y)),mi.adopt=y=>e.adopt(y),mi.share=()=>e.share(),mi.widget=y=>{e.source="Widget";try{for(const D of[].concat(y))iT(e,n,D)}finally{e.source=null}},mi.openDevice=y=>{e.acCfg.has(y)?o.openSheet({kind:"ac",id:y}):e.lightCfg.has(y)?o.openSheet({kind:"light",id:y}):n.rooms.some(D=>D.id===y)&&(o.closeSheet(),o.selectRoom(y))};const B=jE({store:e,config:n,raw:t,render:y=>uT(n,e,y),onAction:({client:y,summary:D})=>{D&&o.toast(D,y||"AI")}});mi.agent=async y=>{e.source=y.client||"AI";try{return JSON.stringify(await B.handle(y))}finally{e.source=null}},mi.agentLive=y=>o.setAgentLive(!!y),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,mi.openAtLogin=y=>{},e.onDeviceError=(y,D)=>{const P=e.lightCfg.get(y)?.name||e.acCfg.get(y)?.name||y;o.toast(`${P}: ${D}`)};const A=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():A());for(const y of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(y,A,{passive:!0});const F=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(F)?o.openSheet({kind:"ac",id:F}):e.lightCfg.has(F)&&o.openSheet({kind:"light",id:F}),H(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const em=n=>`house.level:${n.name}`;function dT(n){try{return localStorage.getItem(em(n))}catch{return null}}async function uT(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=U0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}rT();const ja=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";ja==="editor"?(document.documentElement.classList.add("mode-editor"),ta(()=>import("./editor-C1s7hNye.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(zo)).catch(n=>Ur("Editor failed to start",n))):ja==="scan"?(document.documentElement.classList.add("mode-scan"),ta(()=>import("./scan-CiUCubys.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(zo)).catch(n=>Ur("Scan page failed to start",n))):ja==="agent"?ta(()=>import("./console-C0bNvZ04.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(zo)).catch(n=>Ur("AI Access failed to start",n)):ja==="island"?(document.documentElement.classList.add("mode-island"),ta(()=>import("./island-JebMD2f8.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(zo)).catch(n=>console.error(n))):cT();export{pT as A,KS as B,Yt as C,nu as D,qm as E,_l as F,rl as G,hT as L,Wn as M,$s as N,gs as Q,lh as R,fT as S,oo as T,Lm as W,Vm as a,mT as b,Np as c,mu as d,pu as e,Kn as f,ke as g,v as h,Et as i,Bn as j,U0 as k,Bm as l,f2 as m,gu as n,Dm as o,Xn as p,mi as q,Im as r,km as s,gT as t,vT as u,rb as v,Bc as w,ab as x,br as y,nd as z};

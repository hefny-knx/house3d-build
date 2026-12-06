const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-B8dIVCsT.js","./editor-j_BiE2LQ.css","./scan-DRPhTm-f.js","./scan-DrPONqNR.css","./console-C6fSpHQ9.js","./console-keppEKOa.css","./island-DTexlQfE.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const s0="modulepreload",o0=function(n,t){return new URL(n,t).href},Md={},Cr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=o0(c,i),c in Md)return;Md[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":s0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((v,p)=>{m.addEventListener("load",v),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Pu="homeassistant";function Xe(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const ba=(n,t,e)=>Math.min(e,Math.max(t,n)),r0=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(ba(i,0,255)).toString(16).padStart(2,"0")).join(""),a0=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Za=n=>!n||n.state==="unavailable"||n.state==="unknown";function Nf(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const l0=["auto","low","medium","high","turbo"],c0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Of(n=[]){const t={};for(const[e,i]of Object.entries(c0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function u0(n){if(Za(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:ba(s,.05,1)}:{on:!1}}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=ba(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=ba(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=r0(...t.rgb_color)),e}function d0(n){if(Za(n))return null;const t=n.attributes||{},e=Nf(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Of(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:l0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function h0(n){if(Za(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const bd="script.light_soft_fade",f0=.6;function p0([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function m0(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=p0(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function g0(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=a0(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const m=Object.keys(d).length&&s?.[bd]?m0(t,i,f,e):null;return m?[["script","turn_on",{entity_id:bd,variables:{lights:n,to:m,seconds:f0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=Nf(l.hvac_modes),c=Of(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(d?f:e?.mode)||f,v=u[m]||Object.values(u)[0];v&&h.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const nr=new Map;function v0(n){nr.clear();const t=e=>e?.service===Pu&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&nr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&nr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function _0({id:n,patch:t,state:e}){const i=nr.get(n),s=Xe();if(!i?.entity||!s)return;const o=g0(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const Ff=new Set,x0=n=>{Ff.add(n)};function y0(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Xe();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of nr){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=e.get(u);if(Ff.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),c.kind==="light"){const p=u0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?d0(h):null,g=p?{...p.ac}:{},S=h0(d);S!=null&&(g.roomTemp=S),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function M0(){const n=Xe();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:Pu,id:i,name:a.friendly_name||i,room:t(i),online:!Za(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const bc="house3d-data";async function kf(){const n=Xe();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:bc}))?.house3d_plan||null}catch{return null}}async function Sc(n){const t=Xe();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:bc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:bc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function b0(n){const t=Xe();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===Pu&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function S0(n,t){const e=Xe();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function w0(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Xe()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function E0(){const n=Xe()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function T0(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=Xe()?.states||{};return t&&d[t]?t:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&Xe()?.states?.[r];if(!d){n(null);return}const f=d.attributes||{};n({entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:E0()})},u=async()=>{const d=Xe()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&Xe()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>Xe()?.states?.[n]||null;function Sd(n){const t=Xe();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Rr(n,t,e={}){const i=Xe();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function rs(n,t,e={},i=null){const s=Xe();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function A0(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Xe()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),t(u.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const wc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],C0=["switch","outlet"],R0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],Sw=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],P0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],L0=["curtain","shutter"],D0=n=>R0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),I0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},wd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],U0={switch:1.2,outlet:.3},Pr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},N0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},O0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Ed={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function F0([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in Pr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??O0[o.type])+.04,a=N0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=t-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof Pr[o.type]=="function"?Pr[o.type](o):Pr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Td([n,t],e,i=[]){const s=(l,u)=>e.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,v],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[S,P]=f==="x"?[g,d]:[d,g];if(s(S+m*.06,P+v*.06)||o(S,P))continue;const y=Math.hypot(n-S,t-P);(!r||y<r.d)&&(r={d:y,pos:[Math.round(S*1e3)/1e3,Math.round(P*1e3)/1e3],rot:p})}}return r}const Ad=["north","south","east","west"];class Ec extends Error{}const Tc=wc,dr=["tuya","link","sensor"];function k0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Kn=n=>!!k0(n),ww={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},jo=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Da=.3;function Lu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function Du(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await kf();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Ec(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Ec(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function Ew(){return Iu(await Du())}function pn(n,t){if(!n)throw new Ec(t)}const Lr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Iu(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,b)=>{pn(typeof x=="string"&&x,`${b} is missing an "id"`),pn(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=Lu(n).map(x=>{pn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const b=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,k={id:x.id,name:x.name||x.id,wallHeight:b,elevation:o,wallColor:[x.wallColor,n.wallColor].find(O=>typeof O=="string"&&/^#[0-9a-f]{6}$/i.test(O))||null};return o+=b+Da,k}),a=r[0].id,l=(x,b)=>x.level==null?a:(pn(s.has(x.level),`${b} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{e(x.id,"A room"),pn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[b,k,O,$]=x.rect;return pn(O>0&&$>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:b,z:k,w:O,d:$,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const b=x.partOf?h.get(x.partOf):x;pn(b,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:b.id,part:x.id,name:b.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?b.floor:x.floor,level:b.level,active:b.active,outdoor:b.outdoor})}const d=[...h.values()].map(x=>{const b=u.filter(R=>R.id===x.id),k=Math.min(...b.map(R=>R.x)),O=Math.min(...b.map(R=>R.z)),$=Math.max(...b.map(R=>R.x+R.w)),V=Math.max(...b.map(R=>R.z+R.d));return{id:x.id,name:x.name,x:k,z:O,w:$-k,d:V-O,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(d.map(x=>x.id)),m=new Map(c.map(x=>[x.id,x.partOf||x.id])),v=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,b)=>(pn(Lr(x.from)&&Lr(x.to),`Opening #${b+1} needs "from" and "to" points`),pn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${b+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${b+1}`)})),g=(n.lights||[]).map(x=>{const b={...x,room:m.get(x.room)??x.room};return e(b.id,"A light"),pn(f.has(b.room),`Light "${b.id}" refers to unknown room "${b.room}"`),pn(wc.includes(b.type),`Light "${b.id}" has unknown type "${b.type}" (use ${wc.join(", ")})`),pn(Lr(b.pos),`Light "${b.id}" needs "pos": [x, z]`),{...b,name:b.name||b.id,rot:b.rot||0,capabilities:b.capabilities||[],level:v.get(b.room),...P(b)}}),S=new Set(g.map(x=>x.id));for(const x of g)pn(!x.poweredBy||S.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),pn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function P(x){const b=C0.includes(x.type),k=!!(x.link?.id||x.tuya?.deviceId),O=L0.includes(x.type),$={plate:b,dumb:!b&&!O&&!k&&(!!x.poweredBy||wd.includes(x.type)),device:wd.includes(x.type),poweredBy:x.poweredBy||null};if(b){$.capabilities=[];const V=Td(x.pos,u.filter(R=>R.id===x.room),p);V&&V.d<.6&&($.pos=V.pos,$.rot=V.rot),$.y=x.y??U0[x.type]}if(P0.includes(x.type)){const V=Td(x.pos,u.filter(R=>R.id===x.room),p);V&&V.d<.6&&($.pos=V.pos,$.rot=V.rot)}if(($.dumb||$.device)&&!O&&($.capabilities=[]),O&&($.cover=!0),x.type==="tv"&&($.color=x.color||"#7fb0ff"),x.type==="washer"&&($.color=x.color||"#9cc8ff"),x.type==="dryer"&&($.color=x.color||"#ffb27a"),x.type==="bike"&&($.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&($.color=x.color||"#4dff9a"),Ed[x.type]&&x.ySnap!==!1){const V=F0(x.pos,n.furniture||[],x.level);V&&($.surface=V,$.y=Math.round((V.top+Ed[x.type](x))*1e3)/1e3)}return $}const y=(n.acs||[]).map(x=>{const b={...x,room:m.get(x.room)??x.room};e(b.id,"An AC"),pn(f.has(b.room),`AC "${b.id}" refers to unknown room "${b.room}"`),pn(Lr(b.pos),`AC "${b.id}" needs "pos": [x, z]`),pn(Ad.includes(b.wall),`AC "${b.id}" needs "wall": one of ${Ad.join(", ")}`);const k=["thermostat","cassette","ducted","floor"].includes(b.type)?b.type:"ac",O=n.wallHeight??2.6,$={thermostat:1.5,cassette:O,ducted:O,floor:0,ac:2.2}[k];return{...b,name:b.name||b.id,type:k,y:b.y??$,min:b.min??16,max:b.max??30,level:v.get(b.room)}}),C=(n.scenes||[]).map(x=>(pn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),L=(n.furniture||[]).map((x,b)=>{const k=l(x,`Furniture #${b+1}`),O=r.find($=>$.id===k).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:k,height:O+Da}:{...x,level:k}}),B=x=>({minX:Math.min(...x.map(b=>b.x)),minZ:Math.min(...x.map(b=>b.z)),maxX:Math.max(...x.map(b=>b.x+b.w)),maxZ:Math.max(...x.map(b=>b.z+b.d))}),w=B(d);for(const x of r){const b=d.filter(k=>k.level===x.id);x.bounds=b.length?B(b):w}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:L,lights:g,acs:y,scenes:C,bounds:w}}const Tw=!1,Cd=new URLSearchParams(location.search),B0=Cd.get("platform")||(Cd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Xn=B0==="ios",Bf=()=>!!Xe();function Aw(){}function Cw(){}const ii=window.house=window.house||{};async function z0(n,t={}){if(n==="command")return _0(t);if(n==="services.info")return{homeassistant:{connected:Bf(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:M0(),errors:{}};if(n==="savePlan")return await Sc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Rd="house-control:state:v1",zf=["cool","heat","dry","fan","auto"],Hf=["auto","low","medium","high","turbo"],H0=["swing","l1","l2","l3","l4","l5","off"],fl=(n,t,e)=>Math.min(e,Math.max(t,n));function G0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Gf=n=>!n.plate&&!n.dumb&&!n.device,pl=n=>Gf(n)&&!n.critical;function V0(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function W0(n){const t=new Set,e=new Map(n.lights.map(R=>[R.id,R])),i=new Map(n.acs.map(R=>[R.id,R])),s={lights:{},acs:{},scene:null};for(const R of n.lights)s.lights[R.id]=G0(R);for(const R of n.acs)s.acs[R.id]=V0(R,n.outdoorTemp);const o={};let r=!1;try{const R=JSON.parse(localStorage.getItem(Rd)||"null");if(R&&R.home===n.name){for(const[F,M]of Object.entries(R.lights||{}))s.lights[F]&&Object.assign(s.lights[F],M);for(const[F,M]of Object.entries(R.acs||{}))s.acs[F]&&Object.assign(s.acs[F],M);for(const[F,M]of Object.entries(R.features||{}))s.acs[F]&&(o[F]=M);s.scene=R.scene||null,r=!0}}catch{}for(const R of n.lights)D0(R)&&Object.assign(s.lights[R.id],I0(R));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Rd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(R=>R.dumb&&R.poweredBy);function c(){for(const R of u)s.lights[R.id].on=!!s.lights[R.poweredBy]?.on}function h(R){c();for(const F of t)F(R);R.type!=="tick"&&(l(),$(),R.adopted||(s.lights,s.acs,s.scene,R.source??V.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},v=new Map,p=R=>typeof R=="string"&&/^#[0-9a-f]{6}$/i.test(R)?[1,3,5].map(F=>parseInt(R.slice(F,F+2),16)):null,g=(R,F,M)=>{if(R===F)return!0;if(typeof R=="number"&&typeof F=="number")return Math.abs(R-F)<(M==="temp"?60:M==="target"?.5:.015);const U=p(R),A=p(F);return!!(U&&A&&U.every((N,I)=>Math.abs(N-A[I])<=8))};function S(R,F){const M=v.get(R)||{want:{},timer:0};Object.assign(M.want,F),clearTimeout(M.timer),M.timer=0,v.set(R,M)}function P(R,F){const M=v.get(F);M&&(clearTimeout(M.timer),M.timer=setTimeout(()=>{v.get(F)===M&&v.delete(F),V.onSettled?.(F)},m[R]))}function y(R,F){const M=v.get(R);if(!M)return F;const U={};for(const[A,N]of Object.entries(F))A in M.want?g(N,M.want[A],A)&&(delete M.want[A],U[A]=N):U[A]=N;return U}function C(R,F,M){if(!Bf())return Promise.resolve();const U=R==="light"?s.lights[F]:s.acs[F],A=z0("command",{id:F,patch:M,state:{...U}});return Promise.race([A,new Promise(N=>setTimeout(N,2e4))])}function L(R,F,M,U){const A=f.get(F);if(A){A.pending={...A.pending,...M},A.before={...U,...A.before};return}const N={pending:null,before:null};f.set(F,N),B(R,F,M,U,N)}function B(R,F,M,U,A){const N=performance.now();C(R,F,M).catch(I=>w(R,F,M,U,A,I)).then(()=>setTimeout(()=>{if(!A.pending){f.delete(F),P(R,F);return}const[I,et]=[A.pending,A.before];A.pending=A.before=null,B(R,F,I,et,A)},Math.max(0,d[R]-(performance.now()-N))))}function w(R,F,M,U,A,N){const I=R==="light"?s.lights[F]:s.acs[F];let et=!1;for(const at of N.detail?.failed||Object.keys(M))if(at in M){if(A.pending&&at in A.pending){A.before[at]=U[at];continue}I[at]===M[at]&&(I[at]=U[at],et=!0)}et&&h({type:R,id:F,reverted:!0}),V.onDeviceError?.(F,N.message)}function x(R,F){const M=e.get(R).capabilities,U={};return"on"in F&&(U.on=!!F.on),"brightness"in F&&M.includes("brightness")&&(U.brightness=fl(F.brightness,.05,1)),"temp"in F&&M.includes("temp")&&(U.temp=fl(F.temp,2200,6500),U.color=null),"color"in F&&M.includes("color")&&(U.color=F.color),U}function b(R,F,{remote:M=!1}={}){const U=s.lights[R];if(!U)return!1;const A=x(R,F),N=Object.fromEntries(Object.entries(A).filter(([et,at])=>U[et]!==at));if(!M&&e.get(R).tuya?.sceneSwitch&&"on"in A&&(N.on=A.on),!Object.keys(N).length)return!1;const I=Object.fromEntries(Object.keys(N).map(et=>[et,U[et]]));return Object.assign(U,A),M||(S(R,N),L("light",R,N,I)),!0}function k(R,F,{remote:M=!1}={}){const U=s.acs[R],A=i.get(R);if(!U)return!1;const N={...F};"target"in N&&(N.target=fl(Math.round(N.target),A.min,A.max)),!M&&N.on===!0&&!U.on&&(N.idle=!1);const I=Object.fromEntries(Object.entries(N).filter(([Xt,K])=>U[Xt]!==K));if(!Object.keys(I).length)return!1;const et=Object.fromEntries(Object.keys(I).map(Xt=>[Xt,U[Xt]]));Object.assign(U,N);const{roomTemp:at,idle:ft,...At}=I;return!M&&Object.keys(At).length&&(S(R,At),L("ac",R,At,et)),!0}function O(R,F="lights"){const M=R[F]||{},U=Object.keys(F==="lights"?s.lights:s.acs),A=N=>F==="lights"?pl(e.get(N))?M["*"]?.on:void 0:i.get(N)?.critical?void 0:M["*"]?.on;return U.filter(N=>(M[N]?.on??A(N))===!0)}function $(){const R=Object.entries(s.lights).filter(([M])=>Gf(e.get(M))).map(([,M])=>M),F=Object.entries(s.acs).filter(([,M])=>M.on);return{lightsOn:R.filter(M=>M.on).length,lightsTotal:R.length,acOn:F.length,acTarget:F.length?F[0][1].target:null,acMode:F.length?F[0][1].mode:null}}const V={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:$,onDeviceError:null,source:null,acFeatures(R){return o[R]||{modes:zf,fans:Hf,sleep:!0,eco:!0,swing:!0}},on(R){return t.add(R),()=>t.delete(R)},setLight(R,F){const M=e.get(R);if(M?.dumb&&M.poweredBy){"on"in F&&V.setLight(M.poweredBy,{on:F.on});return}if(M?.circuit&&!F.solo){let U=!1;const A={};for(const N of["on","brightness"])N in F&&(A[N]=F[N]);for(const N of e.values())N.circuit!==M.circuit||N.dumb||(U=b(N.id,N.id===R?F:A)||U);U&&(s.scene=null,h({type:"bulk"}));return}b(R,F)&&(s.scene=null,h({type:"light",id:R}))},toggleLight(R){V.setLight(R,{on:!s.lights[R].on})},setAllLights(R){let F=!1;for(const M of Object.keys(s.lights))pl(e.get(M))&&(F=b(M,{on:R})||F);F&&(s.scene=null,h({type:"bulk"}))},setAC(R,F){k(R,F)&&h({type:"ac",id:R})},sceneActive(R){const F=n.scenes.find(M=>M.id===R);return F?.toggle?O(F).some(M=>s.lights[M]?.on):s.scene===R},applyScene(R){const F=n.scenes.find(M=>M.id===R);if(F){if(F.toggle&&V.sceneActive(R)){for(const M of O(F))b(M,{on:!1});for(const M of O(F,"acs"))k(M,{on:!1});s.scene===R&&(s.scene=null),h({type:"bulk"});return}for(const M of Object.keys(s.lights)){if(e.get(M).dumb)continue;const U={...pl(e.get(M))?F.lights["*"]||{}:{},...F.lights[M]||{}};!("color"in U)&&"temp"in U&&(U.color=null),b(M,U)}for(const M of Object.keys(s.acs)){const U={...i.get(M).critical?{}:F.acs["*"]||{},...F.acs[M]||{}};Object.keys(U).length&&k(M,U)}s.scene=R,h({type:"bulk",scene:R})}},share(){s.lights,s.acs,s.scene},adopt(R){let F=!1;for(const[U,A]of Object.entries(R.lights||{}))F=b(U,A,{remote:!0})||F;for(const[U,A]of Object.entries(R.acs||{}))F=k(U,A,{remote:!0})||F;const M=R.scene??null;M!==s.scene&&(s.scene=M,F=!0),F&&h({type:"bulk",remote:!0,adopted:!0,source:R.source||null})},applyRemote(R){let F=!1;for(const[M,U]of Object.entries(R.lights||{}))F=b(M,y(M,U),{remote:!0})||F;for(const[M,U]of Object.entries(R.acs||{}))F=k(M,y(M,U),{remote:!0})||F;for(const[M,U]of Object.entries(R.features||{}))!s.acs[M]||JSON.stringify(o[M])===JSON.stringify(U)||(o[M]=U,F=!0);F&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let R=!1;for(const[F,M]of Object.entries(s.acs)){const U=i.get(F);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const A=Math.min(n.outdoorTemp-2,27),N=M.on&&M.mode!=="fan"?M.target:A,I=M.on?.2:.1,et=Math.abs(N-M.roomTemp)<=I?N:M.roomTemp+Math.sign(N-M.roomTemp)*I;et!==M.roomTemp&&(M.roomTemp=Math.round(et*10)/10,R=!0)}if(R){for(const F of t)F({type:"tick"});l()}},3e3),V}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uu="186",$0=0,Pd=1,X0=2,ir=1,q0=2,Qo=3,Ns=0,Zn=1,ri=2,Ui=0,sr=1,Ia=2,Ld=3,Dd=4,Y0=5,_o=100,K0=101,Z0=102,J0=103,j0=104,Q0=200,tm=201,em=202,nm=203,Vf=204,Wf=205,im=206,sm=207,om=208,rm=209,am=210,lm=211,cm=212,um=213,dm=214,Ac=0,Cc=1,Rc=2,hr=3,Pc=4,Lc=5,Dc=6,Ic=7,$f=0,hm=1,fm=2,Ni=0,Nu=1,Ou=2,Fu=3,Ja=4,ku=5,Bu=6,zu=7,Xf=300,Os=301,wo=302,ml=303,gl=304,ja=306,Ua=1e3,Ji=1001,Uc=1002,En=1003,pm=1004,Dr=1005,Mn=1006,vl=1007,Ds=1008,ti=1009,qf=1010,Yf=1011,fr=1012,Hu=1013,Oi=1014,Li=1015,Un=1016,Gu=1017,Vu=1018,pr=1020,Kf=35902,Zf=35899,Jf=1021,jf=1022,gi=1023,ns=1026,Is=1027,Qf=1028,Wu=1029,Fs=1030,$u=1031,Xu=1033,Sa=33776,wa=33777,Ea=33778,Ta=33779,Nc=35840,Oc=35841,Fc=35842,kc=35843,Bc=36196,zc=37492,Hc=37496,Gc=37488,Vc=37489,Na=37490,Wc=37491,$c=37808,Xc=37809,qc=37810,Yc=37811,Kc=37812,Zc=37813,Jc=37814,jc=37815,Qc=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ou=36492,ru=36494,au=36495,lu=36283,cu=36284,Oa=36285,uu=36286,mm=3200,du=0,gm=1,ps="",an="srgb",Fa="srgb-linear",ka="linear",We="srgb",_l=7680,vm=519,_m=512,xm=513,ym=514,qu=515,Mm=516,bm=517,Yu=518,Sm=519,tp=35044,hu=35048,Id="300 es",Di=2e3,mr=2001;function wm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){const n=gr("canvas");return n.style.display="block",n}const Ud={};function Ba(...n){const t="THREE."+n.shift();console.log(t,...n)}function ep(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=ep(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Be(...n){n=ep(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bo(...n){const t=n.join(" ");t in Ud||(Ud[t]=!0,ge(...n))}function Tm(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Am={[Ac]:Cc,[Rc]:Dc,[Pc]:Ic,[hr]:Lc,[Cc]:Ac,[Dc]:Rc,[Ic]:Pc,[Lc]:hr};class zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nd=1234567;const or=Math.PI/180,Eo=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Ku(n,t){return(n%t+t)%t}function Cm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rm(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function Pm(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function Lm(n,t=1){return t-Math.abs(Ku(n,t*2)-t)}function Dm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Um(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Nm(n,t){return n+Math.random()*(t-n)}function Om(n){return n*(.5-Math.random())}function Fm(n){n!==void 0&&(Nd=n);let t=Nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function km(n){return n*or}function Bm(n){return n*Eo}function zm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Hm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),u=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const is={DEG2RAD:or,RAD2DEG:Eo,generateUUID:ji,clamp:Se,euclideanModulo:Ku,mapLinear:Cm,inverseLerp:Rm,lerp:rr,damp:Pm,pingpong:Lm,smoothstep:Dm,smootherstep:Im,randInt:Um,randFloat:Nm,randFloatSpread:Om,seededRandom:Fm,degToRad:km,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:Hm,floorPowerOfTwo:Gm,setQuaternionFromProperEuler:Vm,normalize:$e,denormalize:mi};class le{static{le.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ro{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],v=o[r+3];if(h!==v||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){const S=Math.acos(p),P=Math.sin(S);g=Math.sin(g*S)/P,a=Math.sin(a*S)/P,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+v*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+v*a;const S=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=S,u*=S,c*=S,h*=S}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new q,Od=new Ro;class Me{static{Me.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u)}set(t,e,i,s,o,r,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],v=s[0],p=s[3],g=s[6],S=s[1],P=s[4],y=s[7],C=s[2],L=s[5],B=s[8];return o[0]=r*v+a*S+l*C,o[3]=r*p+a*P+l*L,o[6]=r*g+a*y+l*B,o[1]=u*v+c*S+h*C,o[4]=u*p+c*P+h*L,o[7]=u*g+c*y+h*B,o[2]=d*v+f*S+m*C,o[5]=d*p+f*P+m*L,o[8]=d*g+f*y+m*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*r*c-e*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*u-c*i)*v,t[2]=(a*i-s*r)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(i*l-u*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(t,e)),this}rotate(t){return bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new Me,Fd=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){const n={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=So(s.r),s.g=So(s.g),s.b=So(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fa]:{primaries:t,whitePoint:i,transfer:ka,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:We,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const Ue=Wm();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class $m{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qs===void 0&&(qs=gr("canvas")),qs.width=t.width,qs.height=t.height;const s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xm=0;class Zu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ml(s[r].image)):o.push(Ml(s[r]))}else o=Ml(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$m.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let qm=0;const bl=new q;class Tn extends zs{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,i=Ji,s=Ji,o=Mn,r=Ds,a=gi,l=ti,u=Tn.DEFAULT_ANISOTROPY,c=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ji(),this.name="",this.source=new Zu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Xf;Tn.DEFAULT_ANISOTROPY=1;class Ke{static{Ke.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(u+1)/2,y=(f+1)/2,C=(g+1)/2,L=(c+d)/4,B=(h+v)/4,w=(m+p)/4;return P>y&&P>C?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=L/i,o=B/i):y>C?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=L/s,o=w/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=B/o,s=w/o),this.set(i,s,o,e),this}let S=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(h-v)/S,this.z=(d-c)/S,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ym extends zs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Tn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Ym{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class np extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Km extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ze{static{Ze.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,u,c,h,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,v,p)}set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),o=1/Ys.setFromMatrixColumn(t,1).length(),r=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*c,f=r*h,m=a*c,v=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-v*u,e[9]=-a*l,e[2]=v-d*u,e[6]=m+f*u,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,v=u*h;e[0]=d+v*a,e[4]=m*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,v=u*h;e[0]=d-v*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=v-d*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*h,m=a*c,v=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+v,e[1]=l*h,e[5]=v*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*u,m=a*l,v=a*u;e[0]=l*c,e[4]=v-d*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-v*h}else if(t.order==="XZY"){const d=r*l,f=r*u,m=a*l,v=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+v,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,e,i){const s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),as.crossVectors(i,Jn),as.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),as.crossVectors(i,Jn)),as.normalize(),Ir.crossVectors(Jn,as),s[0]=as.x,s[4]=Ir.x,s[8]=Jn.x,s[1]=as.y,s[5]=Ir.y,s[9]=Jn.y,s[2]=as.z,s[6]=Ir.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],S=i[3],P=i[7],y=i[11],C=i[15],L=s[0],B=s[4],w=s[8],x=s[12],b=s[1],k=s[5],O=s[9],$=s[13],V=s[2],R=s[6],F=s[10],M=s[14],U=s[3],A=s[7],N=s[11],I=s[15];return o[0]=r*L+a*b+l*V+u*U,o[4]=r*B+a*k+l*R+u*A,o[8]=r*w+a*O+l*F+u*N,o[12]=r*x+a*$+l*M+u*I,o[1]=c*L+h*b+d*V+f*U,o[5]=c*B+h*k+d*R+f*A,o[9]=c*w+h*O+d*F+f*N,o[13]=c*x+h*$+d*M+f*I,o[2]=m*L+v*b+p*V+g*U,o[6]=m*B+v*k+p*R+g*A,o[10]=m*w+v*O+p*F+g*N,o[14]=m*x+v*$+p*M+g*I,o[3]=S*L+P*b+y*V+C*U,o[7]=S*B+P*k+y*R+C*A,o[11]=S*w+P*O+y*F+C*N,o[15]=S*x+P*$+y*M+C*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15],S=l*f-u*d,P=a*f-u*h,y=a*d-l*h,C=r*f-u*c,L=r*d-l*c,B=r*h-a*c;return e*(v*S-p*P+g*y)-i*(m*S-p*C+g*L)+s*(m*P-v*C+g*B)-o*(m*y-v*L+p*B)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],S=e*a-i*r,P=e*l-s*r,y=e*u-o*r,C=i*l-s*a,L=i*u-o*a,B=s*u-o*l,w=c*v-h*m,x=c*p-d*m,b=c*g-f*m,k=h*p-d*v,O=h*g-f*v,$=d*g-f*p,V=S*$-P*O+y*k+C*b-L*x+B*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/V;return t[0]=(a*$-l*O+u*k)*R,t[1]=(s*O-i*$-o*k)*R,t[2]=(v*B-p*L+g*C)*R,t[3]=(d*L-h*B-f*C)*R,t[4]=(l*b-r*$-u*x)*R,t[5]=(e*$-s*b+o*x)*R,t[6]=(p*y-m*B-g*P)*R,t[7]=(c*B-d*y+f*P)*R,t[8]=(r*O-a*b+u*w)*R,t[9]=(i*b-e*O-o*w)*R,t[10]=(m*L-v*y+g*S)*R,t[11]=(h*y-c*L-f*S)*R,t[12]=(a*x-r*k-l*w)*R,t[13]=(e*k-i*x+s*w)*R,t[14]=(v*P-m*C-p*S)*R,t[15]=(c*C-h*P+d*S)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,v=r*c,p=r*h,g=a*h,S=l*u,P=l*c,y=l*h,C=i.x,L=i.y,B=i.z;return s[0]=(1-(v+g))*C,s[1]=(f+y)*C,s[2]=(m-P)*C,s[3]=0,s[4]=(f-y)*L,s[5]=(1-(d+g))*L,s[6]=(p+S)*L,s[7]=0,s[8]=(m+P)*B,s[9]=(p-S)*B,s[10]=(1-(d+v))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Ys.set(s[0],s[1],s[2]).length();const a=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();o<0&&(r=-r),ui.copy(this);const u=1/r,c=1/a,h=1/l;return ui.elements[0]*=u,ui.elements[1]*=u,ui.elements[2]*=u,ui.elements[4]*=c,ui.elements[5]*=c,ui.elements[6]*=c,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,e.setFromRotationMatrix(ui),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let m,v;if(l)m=o/(r-o),v=r*o/(r-o);else if(a===Di)m=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===mr)m=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,v;if(l)m=1/(r-o),v=r/(r-o);else if(a===Di)m=-2/(r-o),v=-(r+o)/(r-o);else if(a===mr)m=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ys=new q,ui=new Ze,Zm=new q(0,0,0),Jm=new q(1,1,1),as=new q,Ir=new q,Jn=new q,Bd=new Ze,zd=new Ro;class ms{constructor(t=0,e=0,i=0,s=ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zd.setFromEuler(this),this.setFromQuaternion(zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ms.DEFAULT_ORDER="XYZ";let Ju=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0;const Hd=new q,Ks=new Ro,Gi=new Ze,Ur=new q,Oo=new q,Qm=new q,tg=new Ro,Gd=new q(1,0,0),Vd=new q(0,1,0),Wd=new q(0,0,1),$d={type:"added"},eg={type:"removed"},Zs={type:"childadded",child:null},Sl={type:"childremoved",child:null};class ln extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new q,e=new ms,i=new Ro,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Me}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Oo,Ur,this.up):Gi.lookAt(Ur,Oo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new q(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ne extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ng={type:"move"};class wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),g=this._getHandJoint(u,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=Ku(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=El(r,o,t+1/3),this.g=El(r,o,t),this.b=El(r,o,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(o){o!==void 0&&parseFloat(o)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=ip[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Ue.workingToColorSpace(Pn.copy(this),t),Math.round(Se(Pn.r*255,0,255))*65536+Math.round(Se(Pn.g*255,0,255))*256+Math.round(Se(Pn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,o=Pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=an){Ue.workingToColorSpace(Pn.copy(this),t);const e=Pn.r,i=Pn.g,s=Pn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Nr);const i=rr(ls.h,Nr.h,e),s=rr(ls.s,Nr.s,e),o=rr(ls.l,Nr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Qt;Qt.NAMES=ip;class ig extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const di=new q,Vi=new q,Tl=new q,Wi=new q,Js=new q,js=new q,Xd=new q,Al=new q,Cl=new q,Rl=new q,Pl=new Ke,Ll=new Ke,Dl=new Ke;class ai{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){di.subVectors(s,e),Vi.subVectors(i,e),Tl.subVectors(t,e);const r=di.dot(di),a=di.dot(Vi),l=di.dot(Tl),u=Vi.dot(Vi),c=Vi.dot(Tl),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,i),Dl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Pl,o.x),r.addScaledVector(Ll,o.y),r.addScaledVector(Dl,o.z),r}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Vi.subVectors(t,e),di.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Js.subVectors(s,i),js.subVectors(o,i),Al.subVectors(t,i);const l=Js.dot(Al),u=js.dot(Al);if(l<=0&&u<=0)return e.copy(i);Cl.subVectors(t,s);const c=Js.dot(Cl),h=js.dot(Cl);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(Js,r);Rl.subVectors(t,o);const f=Js.dot(Rl),m=js.dot(Rl);if(m>=0&&f<=m)return e.copy(o);const v=f*u-l*m;if(v<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(js,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return Xd.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(Xd,a);const g=1/(p+v+d);return r=v*g,a=d*g,e.copy(i).addScaledVector(Js,r).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class _i{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(o,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),Fr.subVectors(this.max,Fo),Qs.subVectors(t.a,Fo),to.subVectors(t.b,Fo),eo.subVectors(t.c,Fo),cs.subVectors(to,Qs),us.subVectors(eo,to),Ss.subVectors(Qs,eo);let e=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Ss.z,Ss.y,cs.z,0,-cs.x,us.z,0,-us.x,Ss.z,0,-Ss.x,-cs.y,cs.x,0,-us.y,us.x,0,-Ss.y,Ss.x,0];return!Il(e,Qs,to,eo,Fr)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,Qs,to,eo,Fr))?!1:(kr.crossVectors(cs,us),e=[kr.x,kr.y,kr.z],Il(e,Qs,to,eo,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $i=[new q,new q,new q,new q,new q,new q,new q,new q],hi=new q,Or=new _i,Qs=new q,to=new q,eo=new q,cs=new q,us=new q,Ss=new q,Fo=new q,Fr=new q,kr=new q,ws=new q;function Il(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ws.fromArray(n,o);const a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),u=e.dot(ws),c=i.dot(ws);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const mn=new q,Br=new le;let sg=0;class zn extends zs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tp,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class sp extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class op extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class De extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const og=new _i,ko=new q,Ul=new q;class Po{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):og.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);const e=ko.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ko,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(Ul)),this.expandByPoint(ko.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rg=0;const si=new Ze,Nl=new ln,no=new q,jn=new _i,Bo=new _i,yn=new q;class on extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?op:sp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Me().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Bo.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Bo.max),jn.expandByPoint(yn)):(jn.expandByPoint(Bo.min),jn.expandByPoint(Bo.max))}jn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(no.fromBufferAttribute(t,u),yn.add(no)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new q,l[w]=new q;const u=new q,c=new q,h=new q,d=new le,f=new le,m=new le,v=new q,p=new q;function g(w,x,b){u.fromBufferAttribute(i,w),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,b),d.fromBufferAttribute(o,w),f.fromBufferAttribute(o,x),m.fromBufferAttribute(o,b),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(v.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(k),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(k),a[w].add(v),a[x].add(v),a[b].add(v),l[w].add(p),l[x].add(p),l[b].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,x=S.length;w<x;++w){const b=S[w],k=b.start,O=b.count;for(let $=k,V=k+O;$<V;$+=3)g(t.getX($+0),t.getX($+1),t.getX($+2))}const P=new q,y=new q,C=new q,L=new q;function B(w){C.fromBufferAttribute(s,w),L.copy(C);const x=a[w];P.copy(x),P.sub(C.multiplyScalar(C.dot(x))).normalize(),y.crossVectors(L,x);const k=y.dot(l[w])<0?-1:1;r.setXYZW(w,P.x,P.y,P.z,k)}for(let w=0,x=S.length;w<x;++w){const b=S[w],k=b.start,O=b.count;for(let $=k,V=k+O;$<V;$+=3)B(t.getX($+0)),B(t.getX($+1)),B(t.getX($+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,u=new q,c=new q,h=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new zn(d,c,h)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const o=t.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tp,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Nn=new q;class Ii{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ii(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ol=new q,ag=new q,lg=new Me;class fs{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ol.subVectors(i,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Ol),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||lg.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let cg=0;class Hs extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=sr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Wf,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class To extends Hs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let io;const zo=new q,so=new q,oo=new q,ro=new le,Ho=new le,ap=new Ze,zr=new q,Go=new q,Hr=new q,qd=new le,Fl=new le,Yd=new le;class vr extends ln{constructor(t=new To){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new on;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rp(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Ii(i,3,0,!1)),io.setAttribute("uv",new Ii(i,2,3,!1))}this.geometry=io,this.material=t,this.center=new le(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),ap.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-oo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Gr(zr.set(-.5,-.5,0),oo,r,so,s,o),Gr(Go.set(.5,-.5,0),oo,r,so,s,o),Gr(Hr.set(.5,.5,0),oo,r,so,s,o),qd.set(0,0),Fl.set(1,0),Yd.set(1,1);let a=t.ray.intersectTriangle(zr,Go,Hr,!1,zo);if(a===null&&(Gr(Go.set(-.5,.5,0),oo,r,so,s,o),Fl.set(0,1),a=t.ray.intersectTriangle(zr,Hr,Go,!1,zo),a===null))return;const l=t.ray.origin.distanceTo(zo);l<t.near||l>t.far||e.push({distance:l,point:zo.clone(),uv:ai.getInterpolation(zo,zr,Go,Hr,qd,Fl,Yd,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Gr(n,t,e,i,s,o){ro.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ho.x=o*ro.x-s*ro.y,Ho.y=s*ro.x+o*ro.y):Ho.copy(ro),n.copy(t),n.x+=Ho.x,n.y+=Ho.y,n.applyMatrix4(ap)}const Xi=new q,kl=new q,Vr=new q,Wr=new q;class ju{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(kl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Vr),a=Wr.dot(this.direction),l=-Wr.dot(Vr),u=Wr.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const v=1/c;h*=v,d*=v,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kl).addScaledVector(Vr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(o=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,m=e.x-r.x,v=e.y-r.y,p=e.z-r.z,g=i.x-r.x,S=i.y-r.y,P=i.z-r.z,y=Math.abs(l),C=Math.abs(u),L=Math.abs(c);let B,w,x,b,k,O,$,V,R,F,M,U;if(y>=C&&y>=L?(x=l,O=h,R=m,U=g,l>=0?(B=u,w=c,b=d,k=f,$=v,V=p,F=S,M=P):(B=c,w=u,b=f,k=d,$=p,V=v,F=P,M=S)):C>=L?(x=u,O=d,R=v,U=S,u>=0?(B=c,w=l,b=f,k=h,$=p,V=m,F=P,M=g):(B=l,w=c,b=h,k=f,$=m,V=p,F=g,M=P)):(x=c,O=f,R=p,U=P,c>=0?(B=l,w=u,b=h,k=d,$=m,V=v,F=g,M=S):(B=u,w=l,b=d,k=h,$=v,V=m,F=S,M=g)),x===0)return null;const A=B/x,N=w/x,I=1/x,et=b-A*O,at=k-N*O,ft=$-A*R,At=V-N*R,Xt=F-A*U,K=M-N*U,nt=Xt*At-K*ft,St=et*K-at*Xt,Zt=ft*at-At*et;if(s){if(nt<0||St<0||Zt<0)return null}else if((nt<0||St<0||Zt<0)&&(nt>0||St>0||Zt>0))return null;const Lt=nt+St+Zt;if(Lt===0)return null;const te=I*(nt*O+St*R+Zt*U);return(Lt>0?te<0:te>0)?null:this.at(te/Lt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class li extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kd=new Ze,Es=new ju,$r=new Po,Zd=new q,Xr=new q,qr=new q,Yr=new q,Bl=new q,Kr=new q,Jd=new q,Zr=new q;class he extends ln{constructor(t=new on,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Kr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Bl.fromBufferAttribute(h,t),r?Kr.addScaledVector(Bl,c):Kr.addScaledVector(Bl.sub(e),c))}e.add(Kr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(o),Es.copy(t.ray).recast(t.near),!($r.containsPoint(Es.origin)===!1&&(Es.intersectSphere($r,Zd)===null||Es.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Kd.copy(o).invert(),Es.copy(t.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=r[p.materialIndex],S=Math.max(p.start,f.start),P=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,C=P;y<C;y+=3){const L=a.getX(y),B=a.getX(y+1),w=a.getX(y+2);s=Jr(this,g,t,i,u,c,h,L,B,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const S=a.getX(p),P=a.getX(p+1),y=a.getX(p+2);s=Jr(this,r,t,i,u,c,h,S,P,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=r[p.materialIndex],S=Math.max(p.start,f.start),P=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,C=P;y<C;y+=3){const L=y,B=y+1,w=y+2;s=Jr(this,g,t,i,u,c,h,L,B,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const S=p,P=p+1,y=p+2;s=Jr(this,r,t,i,u,c,h,S,P,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ug(n,t,e,i,s,o,r,a){let l;if(t.side===Zn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Ns,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Zr);return u<e.near||u>e.far?null:{distance:u,point:Zr.clone(),object:n}}function Jr(n,t,e,i,s,o,r,a,l,u){n.getVertexPosition(a,Xr),n.getVertexPosition(l,qr),n.getVertexPosition(u,Yr);const c=ug(n,t,e,i,Xr,qr,Yr,Jd);if(c){const h=new q;ai.getBarycoord(Jd,Xr,qr,Yr,h),s&&(c.uv=ai.getInterpolatedAttribute(s,a,l,u,h,new le)),o&&(c.uv1=ai.getInterpolatedAttribute(o,a,l,u,h,new le)),r&&(c.normal=ai.getInterpolatedAttribute(r,a,l,u,h,new q),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new q,materialIndex:0};ai.getNormal(Xr,qr,Yr,d.normal),c.face=d,c.barycoord=h}return c}class dg extends Tn{constructor(t=null,e=1,i=1,s,o,r,a,l,u=En,c=En,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ts=new Po,hg=new le(.5,.5),jr=new q;class Qu{constructor(t=new fs,e=new fs,i=new fs,s=new fs,o=new fs,r=new fs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],v=o[9],p=o[10],g=o[11],S=o[12],P=o[13],y=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-S).normalize(),s[1].setComponents(u+r,f+c,g+m,C+S).normalize(),s[2].setComponents(u+a,f+h,g+v,C+P).normalize(),s[3].setComponents(u-a,f-h,g-v,C-P).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(u-l,f-d,g-p,C-y).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-y).normalize(),e===Di)s[5].setComponents(u+l,f+d,g+p,C+y).normalize();else if(e===mr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);const e=hg.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lp extends Hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const za=new q,Ha=new q,jd=new Ze,Vo=new ju,Qr=new Po,zl=new q,Qd=new q;class fg extends ln{constructor(t=new on,e=new lp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)za.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=za.distanceTo(Ha);t.setAttribute("lineDistance",new De(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=o,t.ray.intersectsSphere(Qr)===!1)return;jd.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(jd);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=u){const g=c.getX(v),S=c.getX(v+1),P=ta(this,t,Vo,l,g,S,v);P&&e.push(P)}if(this.isLineLoop){const v=c.getX(m-1),p=c.getX(f),g=ta(this,t,Vo,l,v,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=u){const g=ta(this,t,Vo,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=ta(this,t,Vo,l,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ta(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(za.fromBufferAttribute(a,s),Ha.fromBufferAttribute(a,o),e.distanceSqToSegment(za,Ha,zl,Qd)>i)return;zl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(zl);if(!(u<t.near||u>t.far))return{distance:u,point:Qd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const th=new q,eh=new q;class pg extends fg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)th.fromBufferAttribute(e,s),eh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+th.distanceTo(eh);t.setAttribute("lineDistance",new De(i,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cp extends Tn{constructor(t=[],e=Os,i,s,o,r,a,l,u,c){super(t,e,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vs extends Tn{constructor(t,e,i,s,o,r,a,l,u){super(t,e,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _r extends Tn{constructor(t,e,i=Oi,s,o,r,a=En,l=En,u,c=ns,h=1){if(c!==ns&&c!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class mg extends _r{constructor(t,e=Oi,i=Os,s,o,r=En,a=En,l,u=ns){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class up extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Hn extends on{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2));function m(v,p,g,S,P,y,C,L,B,w,x){const b=y/B,k=C/w,O=y/2,$=C/2,V=L/2,R=B+1,F=w+1;let M=0,U=0;const A=new q;for(let N=0;N<F;N++){const I=N*k-$;for(let et=0;et<R;et++){const at=et*b-O;A[v]=at*S,A[p]=I*P,A[g]=V,u.push(A.x,A.y,A.z),A[v]=0,A[p]=0,A[g]=L>0?1:-1,c.push(A.x,A.y,A.z),h.push(et/B),h.push(1-N/w),M+=1}}for(let N=0;N<w;N++)for(let I=0;I<B;I++){const et=d+I+R*N,at=d+I+R*(N+1),ft=d+(I+1)+R*(N+1),At=d+(I+1)+R*N;l.push(et,at,At),l.push(at,ft,At),U+=6}a.addGroup(f,U,x),f+=U,d+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class td extends on{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=i*2+o,v=s+1,p=new q,g=new q;for(let S=0;S<=m;S++){let P=0,y=0,C=0,L=0;if(S<=i){const x=S/i,b=x*Math.PI/2;y=-c-t*Math.cos(b),C=t*Math.sin(b),L=-t*Math.cos(b),P=x*h}else if(S<=i+o){const x=(S-i)/o;y=-c+x*e,C=t,L=0,P=h+x*d}else{const x=(S-i-o)/i,b=x*Math.PI/2;y=c+t*Math.sin(b),C=t*Math.cos(b),L=t*Math.sin(b),P=h+d+x*h}const B=Math.max(0,Math.min(1,P/f));let w=0;S===0?w=.5/s:S===m&&(w=-.5/s);for(let x=0;x<=s;x++){const b=x/s,k=b*Math.PI*2,O=Math.sin(k),$=Math.cos(k);g.x=-C*$,g.y=y,g.z=C*O,a.push(g.x,g.y,g.z),p.set(-C*$,L,C*O),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+w,B)}if(S>0){const x=(S-1)*v;for(let b=0;b<s;b++){const k=x+b,O=x+b+1,$=S*v+b,V=S*v+b+1;r.push(k,O,$),r.push(O,V,$)}}}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new td(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ed extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new q,c=new le;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ed(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $n extends on{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const v=[],p=i/2;let g=0;S(),r===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function S(){const y=new q,C=new q;let L=0;const B=(e-t)/i;for(let w=0;w<=o;w++){const x=[],b=w/o,k=b*(e-t)+t;for(let O=0;O<=s;O++){const $=O/s,V=$*l+a,R=Math.sin(V),F=Math.cos(V);C.x=k*R,C.y=-b*i+p,C.z=k*F,h.push(C.x,C.y,C.z),y.set(R,B,F).normalize(),d.push(y.x,y.y,y.z),f.push($,1-b),x.push(m++)}v.push(x)}for(let w=0;w<s;w++)for(let x=0;x<o;x++){const b=v[x][w],k=v[x+1][w],O=v[x+1][w+1],$=v[x][w+1];(t>0||x!==0)&&(c.push(b,k,$),L+=3),(e>0||x!==o-1)&&(c.push(k,O,$),L+=3)}u.addGroup(g,L,0),g+=L}function P(y){const C=m,L=new le,B=new q;let w=0;const x=y===!0?t:e,b=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),m++;const k=m;for(let O=0;O<=s;O++){const V=O/s*l+a,R=Math.cos(V),F=Math.sin(V);B.x=x*F,B.y=p*b,B.z=x*R,h.push(B.x,B.y,B.z),d.push(0,b,0),L.x=R*.5+.5,L.y=F*.5*b+.5,f.push(L.x,L.y),m++}for(let O=0;O<s;O++){const $=C+O,V=k+O;y===!0?c.push(V,V+1,$):c.push(V+1,V,$),w+=3}u.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qa extends on{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(o.slice(),3)),this.setAttribute("uv",new De(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const P=new q,y=new q,C=new q;for(let L=0;L<e.length;L+=3)f(e[L+0],P),f(e[L+1],y),f(e[L+2],C),l(P,y,C,S)}function l(S,P,y,C){const L=C+1,B=[];for(let w=0;w<=L;w++){B[w]=[];const x=S.clone().lerp(y,w/L),b=P.clone().lerp(y,w/L),k=L-w;for(let O=0;O<=k;O++)O===0&&w===L?B[w][O]=x:B[w][O]=x.clone().lerp(b,O/k)}for(let w=0;w<L;w++)for(let x=0;x<2*(L-w)-1;x++){const b=Math.floor(x/2);x%2===0?(d(B[w][b+1]),d(B[w+1][b]),d(B[w][b])):(d(B[w][b+1]),d(B[w+1][b+1]),d(B[w+1][b]))}}function u(S){const P=new q;for(let y=0;y<o.length;y+=3)P.x=o[y+0],P.y=o[y+1],P.z=o[y+2],P.normalize().multiplyScalar(S),o[y+0]=P.x,o[y+1]=P.y,o[y+2]=P.z}function c(){const S=new q;for(let P=0;P<o.length;P+=3){S.x=o[P+0],S.y=o[P+1],S.z=o[P+2];const y=p(S)/2/Math.PI+.5,C=g(S)/Math.PI+.5;r.push(y,1-C)}m(),h()}function h(){for(let S=0;S<r.length;S+=6){const P=r[S+0],y=r[S+2],C=r[S+4],L=Math.max(P,y,C),B=Math.min(P,y,C);L>.9&&B<.1&&(P<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function d(S){o.push(S.x,S.y,S.z)}function f(S,P){const y=S*3;P.x=t[y+0],P.y=t[y+1],P.z=t[y+2]}function m(){const S=new q,P=new q,y=new q,C=new q,L=new le,B=new le,w=new le;for(let x=0,b=0;x<o.length;x+=9,b+=6){S.set(o[x+0],o[x+1],o[x+2]),P.set(o[x+3],o[x+4],o[x+5]),y.set(o[x+6],o[x+7],o[x+8]),L.set(r[b+0],r[b+1]),B.set(r[b+2],r[b+3]),w.set(r[b+4],r[b+5]),C.copy(S).add(P).add(y).divideScalar(3);const k=p(C);v(L,b+0,S,k),v(B,b+2,P,k),v(w,b+4,y,k)}}function v(S,P,y,C){C<0&&S.x===1&&(r[P]=S.x-1),y.x===0&&y.z===0&&(r[P]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.vertices,t.indices,t.radius,t.detail)}}class nd extends Qa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nd(t.radius,t.detail)}}class id extends Qa{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new id(t.radius,t.detail)}}class Fi extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],v=[],p=[];for(let g=0;g<c;g++){const S=g*d-r;for(let P=0;P<u;P++){const y=P*h-o;m.push(y,-S,0),v.push(0,0,1),p.push(P/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){const P=S+u*g,y=S+u*(g+1),C=S+1+u*(g+1),L=S+1+u*g;f.push(P,y,L),f.push(y,C,L)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.widthSegments,t.heightSegments)}}class sd extends on{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new q,m=new le;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let v=0;v<s;v++){const p=v*(i+1);for(let g=0;g<i;g++){const S=g+p,P=S,y=S+i+1,C=S+i+2,L=S+1;a.push(P,y,L),a.push(y,C,L)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ri extends on{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new q,d=new q,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){const S=[],P=g/i,y=r+P*a,C=t*Math.cos(y),L=Math.sqrt(t*t-C*C);let B=0;g===0&&r===0?B=.5/e:g===i&&l===Math.PI&&(B=-.5/e);for(let w=0;w<=e;w++){const x=w/e,b=s+x*o;h.x=-L*Math.cos(b),h.y=C,h.z=L*Math.sin(b),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(x+B,1-P),S.push(u++)}c.push(S)}for(let g=0;g<i;g++)for(let S=0;S<e;S++){const P=c[g][S+1],y=c[g][S],C=c[g+1][S],L=c[g+1][S+1];(g!==0||r>0)&&f.push(P,y,L),(g!==i-1||l<Math.PI)&&f.push(y,C,L)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fi extends on{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new q,f=new q,m=new q;for(let v=0;v<=i;v++){const p=r+v/i*a;for(let g=0;g<=s;g++){const S=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),u.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const g=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,P=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,S,y),l.push(S,P,y)}this.setIndex(l),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class gg extends on{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new q,o=new q;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,v=d+f;m<v;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),S=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,S),nh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),nh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new De(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function nh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Ao(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(ih(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ih(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fn(n){const t={};for(let e=0;e<n.length;e++){const i=Ao(n[e]);for(const s in i)t[s]=i[s]}return t}function ih(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function dp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const ks={clone:Ao,merge:Fn};var _g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class hp extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xi extends Hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yg extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mg extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(sh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!sh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function sh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class bg{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sg=new bg;class od{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}od.DEFAULT_MATERIAL_NAME="__DEFAULT";const ao=new WeakMap;class wg extends od{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Hl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=ao.get(r);h===void 0&&(h=[],ao.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=gr("img");function l(){c(),e&&e(this);const h=ao.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ao.delete(this),o.manager.itemEnd(t)}function u(h){c(),s&&s(h),Hl.remove(`image:${t}`);const d=ao.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}ao.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hl.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Eg extends od{constructor(t){super(t)}load(t,e,i,s){const o=new Tn,r=new wg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class tl extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Tg extends tl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Gl=new Ze,oh=new q,rh=new q;class rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qu,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(oh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ea=new q,na=new Ro,Si=new q;let fp=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ea,na,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ea,na,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ds=new q,ah=new le,lh=new le;class qn extends fp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,ah,lh),e.subVectors(lh,ah)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ag extends rd{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Eo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class pp extends tl{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ag}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Cg extends rd{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class el extends tl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class nl extends fp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Rg extends rd{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ch extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Rg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Pg extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const lo=-90,co=1;class Lg extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(lo,co,t,e);s.layers=this.layers,this.add(s);const o=new qn(lo,co,t,e);o.layers=this.layers,this.add(o);const r=new qn(lo,co,t,e);r.layers=this.layers,this.add(r);const a=new qn(lo,co,t,e);a.layers=this.layers,this.add(a);const l=new qn(lo,co,t,e);l.layers=this.layers,this.add(l);const u=new qn(lo,co,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Dg extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ig{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ug.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ug(){this._document.hidden===!1&&this.reset()}class fu extends rp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const uh=new Ze;class Ng{constructor(t,e,i=0,s=1/0){this.ray=new ju(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(t,e=!0,i=[]){return pu(t,this,i,e),i.sort(dh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)pu(t[s],this,i,e);return i.sort(dh),i}}function dh(n,t){return n.distance-t.distance}function pu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)pu(o[r],t,e,!0)}}class mp{static{mp.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const hh=new q,ia=new q,uo=new q,ho=new q,Vl=new q,Og=new q,Fg=new q;class kg{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){hh.subVectors(t,this.start),ia.subVectors(this.end,this.start);const i=ia.dot(ia);if(i===0)return 0;let o=ia.dot(hh)/i;return e&&(o=Se(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Og,i=Fg){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,u=this.end,c=t.end;uo.subVectors(u,a),ho.subVectors(c,l),Vl.subVectors(a,l);const h=uo.dot(uo),d=ho.dot(ho),f=ho.dot(Vl);if(h<=s&&d<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/d,r=Se(r,0,1);else{const m=uo.dot(Vl);if(d<=s)r=0,o=Se(-m/h,0,1);else{const v=uo.dot(ho),p=h*d-v*v;p!==0?o=Se((v*f-m*d)/p,0,1):o=0,r=(v*o+f)/d,r<0?(r=0,o=Se(-m/h,0,1)):r>1&&(r=1,o=Se((v-m)/h,0,1))}}return e.copy(a).addScaledVector(uo,o),i.copy(l).addScaledVector(ho,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function fh(n,t,e,i){const s=Bg(i);switch(e){case Jf:return n*t;case Qf:return n*t/s.components*s.byteLength;case Wu:return n*t/s.components*s.byteLength;case Fs:return n*t*2/s.components*s.byteLength;case $u:return n*t*2/s.components*s.byteLength;case jf:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case Xu:return n*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:case kc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case Bc:case zc:case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Na:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ou:case ru:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(n){switch(n){case ti:case qf:return{byteLength:1,components:1};case fr:case Yf:case Un:return{byteLength:2,components:1};case Gu:case Vu:return{byteLength:2,components:4};case Oi:case Hu:case Li:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uu}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gp(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function zg(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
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
#endif`,Bv=`uniform sampler2D dfgLUT;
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
}`,zv=`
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jv=`#if defined( USE_POINTS_UV )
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
#endif`,jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,o1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Vg,alphamap_pars_fragment:Wg,alphatest_fragment:$g,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:Kg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:tv,bumpmap_pars_fragment:ev,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:ov,color_fragment:rv,color_pars_fragment:av,color_pars_vertex:lv,color_vertex:cv,common:uv,cube_uv_reflection_fragment:dv,defaultnormal_vertex:hv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:vv,colorspace_pars_fragment:_v,envmap_fragment:xv,envmap_common_pars_fragment:yv,envmap_pars_fragment:Mv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Iv,envmap_vertex:Sv,fog_vertex:wv,fog_pars_vertex:Ev,fog_fragment:Tv,fog_pars_fragment:Av,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Rv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Dv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Nv,lights_phong_fragment:Ov,lights_phong_pars_fragment:Fv,lights_physical_fragment:kv,lights_physical_pars_fragment:Bv,lights_fragment_begin:zv,lights_fragment_maps:Hv,lights_fragment_end:Gv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:qv,map_fragment:Yv,map_pars_fragment:Kv,map_particle_fragment:Zv,map_particle_pars_fragment:Jv,metalnessmap_fragment:jv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:o_,normal_fragment_maps:r_,normal_pars_fragment:a_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:v_,project_vertex:__,dithering_fragment:x_,dithering_pars_fragment:y_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:w_,shadowmap_vertex:E_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:C_,skinning_vertex:R_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:I_,tonemapping_pars_fragment:U_,transmission_fragment:N_,transmission_pars_fragment:O_,uv_pars_fragment:F_,uv_pars_vertex:k_,uv_vertex:B_,worldpos_vertex:z_,background_vert:H_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:W_,cube_vert:$_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distance_vert:K_,distance_frag:Z_,equirect_vert:J_,equirect_frag:j_,linedashed_vert:Q_,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:o1,meshmatcap_frag:r1,meshnormal_vert:a1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:u1,meshphysical_vert:d1,meshphysical_frag:h1,meshtoon_vert:f1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:v1,shadow_frag:_1,sprite_vert:x1,sprite_frag:y1},Yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Yn={basic:{uniforms:Fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Fn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Fn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Fn([Yt.points,Yt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Fn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Fn([Yt.common,Yt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Fn([Yt.sprite,Yt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Fn([Yt.common,Yt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Fn([Yt.lights,Yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Yn.physical={uniforms:Fn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const sa={r:0,b:0,g:0},M1=new Ze,vp=new Me;vp.set(-1,0,0,0,1,0,0,0,1);function b1(n,t,e,i,s,o){const r=new Qt(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(S){let P=S.isScene===!0?S.background:null;if(P&&P.isTexture){const y=S.backgroundBlurriness>0;P=t.get(P,y)}return P}function m(S){let P=!1;const y=f(S);y===null?p(r,a):y&&y.isColor&&(p(y,1),P=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,P){const y=f(P);y&&(y.isCubeTexture||y.mapping===ja)?(u===void 0&&(u=new he(new Hn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ao(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(vp),u.material.toneMapped=Ue.getTransfer(y.colorSpace)!==We,(c!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new he(new Fi(2,2),new gn({name:"BackgroundMaterial",uniforms:Ao(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(y.colorSpace)!==We,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,P){S.getRGB(sa,dp(n)),e.buffers.color.setClear(sa.r,sa.g,sa.b,P,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,P=1){r.set(S),a=P,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(r,a)},render:m,addToRenderList:v,dispose:g}}function S1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(k,O,$,V,R){let F=!1;const M=h(k,V,$,O);o!==M&&(o=M,u(o.object)),F=f(k,V,$,R),F&&m(k,V,$,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(k,O,$,V),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function u(k){return n.bindVertexArray(k)}function c(k){return n.deleteVertexArray(k)}function h(k,O,$,V){const R=V.wireframe===!0;let F=i[O.id];F===void 0&&(F={},i[O.id]=F);const M=k.isInstancedMesh===!0?k.id:0;let U=F[M];U===void 0&&(U={},F[M]=U);let A=U[$.id];A===void 0&&(A={},U[$.id]=A);let N=A[R];return N===void 0&&(N=d(l()),A[R]=N),N}function d(k){const O=[],$=[],V=[];for(let R=0;R<e;R++)O[R]=0,$[R]=0,V[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:V,object:k,attributes:{},index:null}}function f(k,O,$,V){const R=o.attributes,F=O.attributes;let M=0;const U=$.getAttributes();for(const A in U)if(U[A].location>=0){const I=R[A];let et=F[A];if(et===void 0&&(A==="instanceMatrix"&&k.instanceMatrix&&(et=k.instanceMatrix),A==="instanceColor"&&k.instanceColor&&(et=k.instanceColor)),I===void 0||I.attribute!==et||et&&I.data!==et.data)return!0;M++}return o.attributesNum!==M||o.index!==V}function m(k,O,$,V){const R={},F=O.attributes;let M=0;const U=$.getAttributes();for(const A in U)if(U[A].location>=0){let I=F[A];I===void 0&&(A==="instanceMatrix"&&k.instanceMatrix&&(I=k.instanceMatrix),A==="instanceColor"&&k.instanceColor&&(I=k.instanceColor));const et={};et.attribute=I,I&&I.data&&(et.data=I.data),R[A]=et,M++}o.attributes=R,o.attributesNum=M,o.index=V}function v(){const k=o.newAttributes;for(let O=0,$=k.length;O<$;O++)k[O]=0}function p(k){g(k,0)}function g(k,O){const $=o.newAttributes,V=o.enabledAttributes,R=o.attributeDivisors;$[k]=1,V[k]===0&&(n.enableVertexAttribArray(k),V[k]=1),R[k]!==O&&(n.vertexAttribDivisor(k,O),R[k]=O)}function S(){const k=o.newAttributes,O=o.enabledAttributes;for(let $=0,V=O.length;$<V;$++)O[$]!==k[$]&&(n.disableVertexAttribArray($),O[$]=0)}function P(k,O,$,V,R,F,M){M===!0?n.vertexAttribIPointer(k,O,$,R,F):n.vertexAttribPointer(k,O,$,V,R,F)}function y(k,O,$,V){v();const R=V.attributes,F=$.getAttributes(),M=O.defaultAttributeValues;for(const U in F){const A=F[U];if(A.location>=0){let N=R[U];if(N===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(N=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(N=k.instanceColor)),N!==void 0){const I=N.normalized,et=N.itemSize,at=t.get(N);if(at===void 0)continue;const ft=at.buffer,At=at.type,Xt=at.bytesPerElement,K=At===n.INT||At===n.UNSIGNED_INT||N.gpuType===Hu;if(N.isInterleavedBufferAttribute){const nt=N.data,St=nt.stride,Zt=N.offset;if(nt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<A.locationSize;Lt++)g(A.location+Lt,nt.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Lt=0;Lt<A.locationSize;Lt++)p(A.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Lt=0;Lt<A.locationSize;Lt++)P(A.location+Lt,et/A.locationSize,At,I,St*Xt,(Zt+et/A.locationSize*Lt)*Xt,K)}else{if(N.isInstancedBufferAttribute){for(let nt=0;nt<A.locationSize;nt++)g(A.location+nt,N.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let nt=0;nt<A.locationSize;nt++)p(A.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let nt=0;nt<A.locationSize;nt++)P(A.location+nt,et/A.locationSize,At,I,et*Xt,et/A.locationSize*nt*Xt,K)}}else if(M!==void 0){const I=M[U];if(I!==void 0)switch(I.length){case 2:n.vertexAttrib2fv(A.location,I);break;case 3:n.vertexAttrib3fv(A.location,I);break;case 4:n.vertexAttrib4fv(A.location,I);break;default:n.vertexAttrib1fv(A.location,I)}}}}S()}function C(){x();for(const k in i){const O=i[k];for(const $ in O){const V=O[$];for(const R in V){const F=V[R];for(const M in F)c(F[M].object),delete F[M];delete V[R]}}delete i[k]}}function L(k){if(i[k.id]===void 0)return;const O=i[k.id];for(const $ in O){const V=O[$];for(const R in V){const F=V[R];for(const M in F)c(F[M].object),delete F[M];delete V[R]}}delete i[k.id]}function B(k){for(const O in i){const $=i[O];for(const V in $){const R=$[V];if(R[k.id]===void 0)continue;const F=R[k.id];for(const M in F)c(F[M].object),delete F[M];delete R[k.id]}}}function w(k){for(const O in i){const $=i[O],V=k.isInstancedMesh===!0?k.id:0,R=$[V];if(R!==void 0){for(const F in R){const M=R[F];for(const U in M)c(M[U].object),delete M[U];delete R[F]}delete $[V],Object.keys($).length===0&&delete i[O]}}}function x(){b(),r=!0,o!==s&&(o=s,u(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfObject:w,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function w1(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),e.update(u,i,c))}function a(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function E1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==gi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const w=B===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==ti&&B!==Li&&!w&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(ge("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:y,maxSamples:C,samples:L}}function T1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new fs,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const S=o?0:i,P=S*4;let y=g.clippingState||null;l.value=y,y=c(m,d,P,f);for(let C=0;C!==P;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let P=0,y=f;P!==v;++P,y+=4)r.copy(h[P]).applyMatrix4(S,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}const yo=4,A1=6,C1=20,R1=256,Wo=new nl,ph=new Qt;let Wl=null,$l=0,Xl=0,ql=!1;const P1=new q,As=new q;class mh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=P1}=o;Wl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wl,$l,Xl),this._renderer.xr.enabled=ql,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Un,format:gi,colorSpace:Fa,depthBuffer:!1},s=gh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=L1(o)),this._blurMaterial=I1(o,t,e),this._ggxMaterial=D1(o,t,e)}return s}_compileMaterial(t){const e=new he(new on,t);this._renderer.compile(e,Wo)}_sceneToCubeUV(t,e,i,s,o){const l=new qn(90,1,e,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ph),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new he(new Hn,new li({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let g=!1;const S=t.background;S?S.isColor&&(p.color.copy(S),t.background=null,g=!0):(p.color.copy(ph),g=!0);for(let P=0;P<6;P++){const y=P%3;y===0?(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[P],o.y,o.z)):y===1?(l.up.set(0,0,u[P]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[P],o.z)):(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[P]));const C=this._cubeSize;fo(s,y*C,P>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(v,l),h.render(t,l)}h.toneMapping=f,h.autoClear=d,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Os||t.mapping===wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;fo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Wo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,v=this._sizeLods[i],p=3*v*(i>m-yo?i-m+yo:0),g=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,fo(o,p,g,3*v,2*v),s.setRenderTarget(o),s.render(a,Wo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,fo(t,p,g,3*v,2*v),s.setRenderTarget(t),s.render(a,Wo)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-yo?s-this._lodMax+yo:0),d=4*(this._cubeSize-c);fo(e,h,d,3*c,2*c),r.setRenderTarget(e),r.render(l,Wo)}}function L1(n){const t=[],e=[];let i=n;const s=n-yo+1+A1;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),v=new Float32Array(f*d*h);for(let g=0;g<h;g++){const S=g%3*2/3-1,P=g>2?0:-1,y=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];m.set(y,f*d*g);for(let C=0;C<d;C++){const L=c[C*2]*2-1,B=c[C*2+1]*2-1;g===0?As.set(1,B,L):g===1?As.set(-L,1,-B):g===2?As.set(-L,B,1):g===3?As.set(-1,B,-L):g===4?As.set(-L,-1,B):As.set(L,B,-1),As.toArray(v,(g*d+C)*f)}}const p=new on;p.setAttribute("position",new zn(m,f)),p.setAttribute("outputDirection",new zn(v,f)),e.push(new he(p,null)),i>yo&&i--}return{lodMeshes:e,sizeLods:t}}function gh(n,t,e){const i=new An(n,t,e);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function D1(n,t,e){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function I1(n,t,e){return new gn({name:"SphericalGaussianBlur",defines:{SAMPLES:C1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function vh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function _h(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function il(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class _p extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new cp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),o=new gn({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Ui});o.uniforms.tEquirect.value=e;const r=new he(s,o),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=Mn),new Lg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function U1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===ml||f===gl)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new _p(m.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",u),a(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===ml||f===gl,v=f===Os||f===wo;if(m||v){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new mh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new mh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===ml?d.mapping=Os:f===gl&&(d.mapping=wo),d}function l(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function N1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&bo("WebGLRenderer: "+i+" extension not supported."),s}}}function O1(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let v=0;if(m===void 0)return;if(f!==null){const S=f.array;v=f.version;for(let P=0,y=S.length;P<y;P+=3){const C=S[P+0],L=S[P+1],B=S[P+2];d.push(C,L,L,B,B,C)}}else{const S=m.array;v=m.version;for(let P=0,y=S.length/3-1;P<y;P+=3){const C=P+0,L=P+1,B=P+2;d.push(C,L,L,B,B,C)}}const p=new(m.count>=65535?op:sp)(d,1);p.version=v;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function F1(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),e.update(d,i,f))}function c(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function k1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:Be("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B1(n,t,e){const i=new WeakMap,s=new Ke;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let x=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),m===!0&&(P=2),v===!0&&(P=3);let y=a.attributes.position.count*P,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const L=new Float32Array(y*C*4*h),B=new np(L,y,C,h);B.type=Li,B.needsUpdate=!0;const w=P*4;for(let b=0;b<h;b++){const k=p[b],O=g[b],$=S[b],V=y*C*4*b;for(let R=0;R<k.count;R++){const F=R*w;f===!0&&(s.fromBufferAttribute(k,R),L[V+F+0]=s.x,L[V+F+1]=s.y,L[V+F+2]=s.z,L[V+F+3]=0),m===!0&&(s.fromBufferAttribute(O,R),L[V+F+4]=s.x,L[V+F+5]=s.y,L[V+F+6]=s.z,L[V+F+7]=0),v===!0&&(s.fromBufferAttribute($,R),L[V+F+8]=s.x,L[V+F+9]=s.y,L[V+F+10]=s.z,L[V+F+11]=$.itemSize===4?s.w:1)}}d={count:h,texture:B,size:new le(y,C)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function z1(n,t,e,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=t.get(u,h);if(o.get(d)!==c&&(t.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const H1={[Nu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function G1(n,t,e,i,s,o){const r=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new on;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));const c=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new he(u,c),d=new nl(-1,1,1,-1,0,1);let f=null,m=null,v=!1,p,g=null,S=[],P=!1;this.setSize=function(y,C){r.setSize(y,C),a!==null&&a.setSize(y,C),l!==null&&l.setSize(y,C);for(let L=0;L<S.length;L++){const B=S[L];B.setSize&&B.setSize(y,C)}},this.setEffects=function(y){S=y,P=S.length>0&&S[0].isRenderPass===!0;const C=r.width,L=r.height;S.length>0&&a===null&&(a=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<S.length;B++){const w=S[B];w.setSize&&w.setSize(C,L)}},this.begin=function(y,C){if(v||y.toneMapping===Ni&&S.length===0)return!1;if(g=C,C!==null){const L=C.width,B=C.height;(r.width!==L||r.height!==B)&&this.setSize(L,B)}return P===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return P},this.end=function(y,C){y.toneMapping=p,v=!0;let L=r,B=a;for(let w=0;w<S.length;w++){const x=S[w];x.enabled!==!1&&(x.render(y,B,L,C),x.needsSwap!==!1&&(L=B,B=B===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,c.defines={},Ue.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const w=H1[m];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(g),y.render(h,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const xp=new Tn,mu=new _r(1,1),yp=new np,Mp=new Km,bp=new cp,xh=[],yh=[],Mh=new Float32Array(16),bh=new Float32Array(9),Sh=new Float32Array(4);function Lo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=xh[s];if(o===void 0&&(o=new Float32Array(s),xh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sl(n,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function V1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function W1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function $1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function X1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function q1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;Sh.set(i),n.uniformMatrix2fv(this.addr,!1,Sh),xn(e,i)}}function Y1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;bh.set(i),n.uniformMatrix3fv(this.addr,!1,bh),xn(e,i)}}function K1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;Mh.set(i),n.uniformMatrix4fv(this.addr,!1,Mh),xn(e,i)}}function Z1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function J1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function j1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function Q1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function tx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function sx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(mu.compareFunction=e.isReversedDepthBuffer()?Yu:qu,o=mu):o=xp,e.setTexture2D(t||o,s)}function ox(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mp,s)}function rx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bp,s)}function ax(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yp,s)}function lx(n){switch(n){case 5126:return V1;case 35664:return W1;case 35665:return $1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return K1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return j1;case 35669:case 35673:return Q1;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function cx(n,t){n.uniform1fv(this.addr,t)}function ux(n,t){const e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function dx(n,t){const e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function hx(n,t){const e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function fx(n,t){const e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function px(n,t){const e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mx(n,t){const e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gx(n,t){n.uniform1iv(this.addr,t)}function vx(n,t){n.uniform2iv(this.addr,t)}function _x(n,t){n.uniform3iv(this.addr,t)}function xx(n,t){n.uniform4iv(this.addr,t)}function yx(n,t){n.uniform1uiv(this.addr,t)}function Mx(n,t){n.uniform2uiv(this.addr,t)}function bx(n,t){n.uniform3uiv(this.addr,t)}function Sx(n,t){n.uniform4uiv(this.addr,t)}function wx(n,t,e){const i=this.cache,s=t.length,o=sl(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=mu:r=xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Ex(n,t,e){const i=this.cache,s=t.length,o=sl(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Mp,o[r])}function Tx(n,t,e){const i=this.cache,s=t.length,o=sl(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||bp,o[r])}function Ax(n,t,e){const i=this.cache,s=t.length,o=sl(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||yp,o[r])}function Cx(n){switch(n){case 5126:return cx;case 35664:return ux;case 35665:return dx;case 35666:return hx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return xx;case 5125:return yx;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}class Rx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}}class Px{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}}class Lx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function wh(n,t){n.seq.push(t),n.map[t.id]=t}function Dx(n,t,e){const i=n.name,s=i.length;for(Yl.lastIndex=0;;){const o=Yl.exec(i),r=Yl.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){wh(e,u===void 0?new Rx(a,n,t):new Px(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Lx(a),wh(e,h)),e=h}}}class Aa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Dx(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Eh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ix=37297;let Ux=0;function Nx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Th=new Me;function Ox(n){Ue._getMatrix(Th,Ue.workingColorSpace,n);const t=`mat3( ${Th.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case ka:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ah(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Nx(n.getShaderSource(t),a)}else return o}function Fx(n,t){const e=Ox(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const kx={[Nu]:"Linear",[Ou]:"Reinhard",[Fu]:"Cineon",[Ja]:"ACESFilmic",[Bu]:"AgX",[zu]:"Neutral",[ku]:"Custom"};function Bx(n,t){const e=kx[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new q;function zx(){Ue.getLuminanceCoefficients(oa);const n=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function Gx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function tr(n){return n!==""}function Ch(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(Wx,Xx)}const $x=new Map;function Xx(n,t){let e=Ee[t];if(e===void 0){const i=$x.get(t);if(i!==void 0)e=Ee[i],ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return gu(e)}const qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(n){return n.replace(qx,Yx)}function Yx(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Lh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Kx={[ir]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function Zx(n){return Kx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jx={[Os]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE",[ja]:"ENVMAP_TYPE_CUBE_UV"};function jx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Jx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Qx={[wo]:"ENVMAP_MODE_REFRACTION"};function ty(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ey={[$f]:"ENVMAP_BLENDING_MULTIPLY",[hm]:"ENVMAP_BLENDING_MIX",[fm]:"ENVMAP_BLENDING_ADD"};function ny(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ey[n.combine]||"ENVMAP_BLENDING_NONE"}function iy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Zx(e),u=jx(e),c=ty(e),h=ny(e),d=iy(e),f=Hx(e),m=Gx(o),v=s.createProgram();let p,g,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),g.length>0&&(g+=`
`)):(p=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),g=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Fx("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),r=gu(r),r=Ch(r,e),r=Rh(r,e),a=gu(a),a=Ch(a,e),a=Rh(a,e),r=Ph(r),a=Ph(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=S+p+r,y=S+g+a,C=Eh(s,s.VERTEX_SHADER,P),L=Eh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,L),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function B(k){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",$=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(L)||"",R=O.trim(),F=$.trim(),M=V.trim();let U=!0,A=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,L);else{const N=Ah(s,C,"vertex"),I=Ah(s,L,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+R+`
`+N+`
`+I)}else R!==""?ge("WebGLProgram: Program Info Log:",R):(F===""||M==="")&&(A=!1);A&&(k.diagnostics={runnable:U,programLog:R,vertexShader:{log:F,prefix:p},fragmentShader:{log:M,prefix:g}})}s.deleteShader(C),s.deleteShader(L),w=new Aa(s,v),x=Vx(s,v)}let w;this.getUniforms=function(){return w===void 0&&B(this),w};let x;this.getAttributes=function(){return x===void 0&&B(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Ix)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ux++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=L,this}let oy=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ay(t),e.set(t,i)),i}}class ay{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}}function ly(n){return n===Fs||n===Na||n===Oa}function cy(n,t,e,i,s,o){const r=new Ju,a=new ry,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function v(w,x,b,k,O,$){const V=k.fog,R=O.geometry,F=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,M=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,U=t.get(w.envMap||F,M),A=U&&U.mapping===ja?U.image.height:null,N=f[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&ge("WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const I=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=I!==void 0?I.length:0;let at=0;R.morphAttributes.position!==void 0&&(at=1),R.morphAttributes.normal!==void 0&&(at=2),R.morphAttributes.color!==void 0&&(at=3);let ft,At,Xt,K;if(N){const Ie=Yn[N];ft=Ie.vertexShader,At=Ie.fragmentShader}else{ft=w.vertexShader,At=w.fragmentShader;const Ie=a.getVertexShaderStage(w),Fe=a.getFragmentShaderStage(w);a.update(w,Ie,Fe),Xt=Ie.id,K=Fe.id}const nt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Zt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,te=!!w.map,Oe=!!w.matcap,fe=!!U,we=!!w.aoMap,He=!!w.lightMap,xe=!!w.bumpMap&&w.wireframe===!1,_e=!!w.normalMap,Ae=!!w.displacementMap,cn=!!w.emissiveMap,Ge=!!w.metalnessMap,Je=!!w.roughnessMap,Q=w.anisotropy>0,Qe=w.clearcoat>0,Re=w.dispersion>0,X=w.retroreflectivity>0,T=w.iridescence>0,st=w.sheen>0,lt=w.transmission>0,pt=Q&&!!w.anisotropyMap,Dt=Qe&&!!w.clearcoatMap,Bt=Qe&&!!w.clearcoatNormalMap,ht=Qe&&!!w.clearcoatRoughnessMap,mt=T&&!!w.iridescenceMap,It=T&&!!w.iridescenceThicknessMap,re=st&&!!w.sheenColorMap,Gt=st&&!!w.sheenRoughnessMap,Ft=!!w.specularMap,oe=!!w.specularColorMap,ue=!!w.specularIntensityMap,ne=lt&&!!w.transmissionMap,it=lt&&!!w.thicknessMap,Vt=!!w.gradientMap,ut=!!w.alphaMap,Nt=w.alphaTest>0,Wt=!!w.alphaHash,gt=!!w.extensions;let ie=Ni;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ie=n.toneMapping);const ee={shaderID:N,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:At,defines:w.defines,customVertexShaderID:Xt,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&O.instanceColor!==null,instancingMorph:Zt&&O.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:Oe,envMap:fe,envMapMode:fe&&U.mapping,envMapCubeUVHeight:A,aoMap:we,lightMap:He,bumpMap:xe,normalMap:_e,displacementMap:Ae,emissiveMap:cn,normalMapObjectSpace:_e&&w.normalMapType===gm,normalMapTangentSpace:_e&&w.normalMapType===du,packedNormalMap:_e&&w.normalMapType===du&&ly(w.normalMap.format),metalnessMap:Ge,roughnessMap:Je,anisotropy:Q,anisotropyMap:pt,clearcoat:Qe,clearcoatMap:Dt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:ht,dispersion:Re,retroreflection:X,iridescence:T,iridescenceMap:mt,iridescenceThicknessMap:It,sheen:st,sheenColorMap:re,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:oe,specularIntensityMap:ue,transmission:lt,transmissionMap:ne,thicknessMap:it,gradientMap:Vt,opaque:w.transparent===!1&&w.blending===sr&&w.alphaToCoverage===!1,alphaMap:ut,alphaTest:Nt,alphaHash:Wt,combine:w.combine,mapUv:te&&m(w.map.channel),aoMapUv:we&&m(w.aoMap.channel),lightMapUv:He&&m(w.lightMap.channel),bumpMapUv:xe&&m(w.bumpMap.channel),normalMapUv:_e&&m(w.normalMap.channel),displacementMapUv:Ae&&m(w.displacementMap.channel),emissiveMapUv:cn&&m(w.emissiveMap.channel),metalnessMapUv:Ge&&m(w.metalnessMap.channel),roughnessMapUv:Je&&m(w.roughnessMap.channel),anisotropyMapUv:pt&&m(w.anisotropyMap.channel),clearcoatMapUv:Dt&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:re&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(w.sheenRoughnessMap.channel),specularMapUv:Ft&&m(w.specularMap.channel),specularColorMapUv:oe&&m(w.specularColorMap.channel),specularIntensityMapUv:ue&&m(w.specularIntensityMap.channel),transmissionMapUv:ne&&m(w.transmissionMap.channel),thicknessMapUv:it&&m(w.thicknessMap.channel),alphaMapUv:ut&&m(w.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_e||Q),vertexNormals:!!R.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(te||ut),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||R.attributes.normal===void 0&&_e===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:at,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&Ue.getTransfer(w.map.colorSpace)===We,decodeVideoTextureEmissive:cn&&w.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(w.emissiveMap.colorSpace)===We,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ri,flipSided:w.side===Zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:gt&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&w.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const b in w.defines)x.push(b),x.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(g(x,w),S(x,w),x.push(n.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function g(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numSunLights),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numSunLightShadows),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function S(w,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),w.push(r.mask)}function P(w){const x=f[w.type];let b;if(x){const k=Yn[x];b=ks.clone(k.uniforms)}else b=w.uniforms;return b}function y(w,x){let b=c.get(x);return b!==void 0?++b.usedTimes:(b=new sy(n,x,w,s),u.push(b),c.set(x,b)),b}function C(w){if(--w.usedTimes===0){const x=u.indexOf(w);u[x]=u[u.length-1],u.pop(),c.delete(w.cacheKey),w.destroy()}}function L(w){a.remove(w)}function B(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:P,acquireProgram:y,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:B}}function uy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ih(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,v,p,g){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=r(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=p,S.group=g),t++,S}function l(d,f,m,v,p,g,S){S.reversedDepth===!0&&(p=-p);const P=a(d,f,m,v,p,g);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):e.push(P)}function u(d,f,m,v,p,g){const S=a(d,f,m,v,p,g);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function c(d,f){e.length>1&&e.sort(d||dy),i.length>1&&i.sort(f||Dh),s.length>1&&s.sort(f||Dh)}function h(){for(let d=t,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function hy(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Ih,n.set(i,[r])):s>=o.length?(r=new Ih,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function fy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function py(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let my=0;function gy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vy(n){const t=new fy,e=py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new q);const s=new q,o=new Ze,r=new Ze;function a(u){let c=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,S=0,P=0,y=0,C=0,L=0,B=0,w=0,x=0,b=0;u.sort(gy);for(let O=0,$=u.length;O<$;O++){const V=u[O],R=V.color,F=V.intensity,M=V.distance;let U=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Fs?U=V.shadow.map.texture:U=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)c+=R.r*F,h+=R.g*F,d+=R.b*F;else if(V.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(V.sh.coefficients[A],F);b++}else if(V.isSunLight){const A=t.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const N=V.shadow,I=e.get(V);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[m]=I,i.sunShadowMap[m]=U;const et=N.getViewportCount();for(let at=0;at<et;at++)i.sunShadowMatrix[v+at]=N.getMatrix(at),i.sunShadowCascade[v+at]=N._cascadeData[at];v+=et,m++}i.sun[f]=A,f++}else if(V.isDirectionalLight){const A=t.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const N=V.shadow,I=e.get(V);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=V.shadow.matrix,C++}i.directional[p]=A,p++}else if(V.isSpotLight){const A=t.get(V);A.position.setFromMatrixPosition(V.matrixWorld),A.color.copy(R).multiplyScalar(F),A.distance=M,A.coneCos=Math.cos(V.angle),A.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),A.decay=V.decay,i.spot[S]=A;const N=V.shadow;if(V.map&&(i.spotLightMap[w]=V.map,w++,N.updateMatrices(V),V.castShadow&&x++),i.spotLightMatrix[S]=N.matrix,V.castShadow){const I=e.get(V);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,i.spotShadow[S]=I,i.spotShadowMap[S]=U,B++}S++}else if(V.isRectAreaLight){const A=t.get(V);A.color.copy(R).multiplyScalar(F),A.halfWidth.set(V.width*.5,0,0),A.halfHeight.set(0,V.height*.5,0),i.rectArea[P]=A,P++}else if(V.isPointLight){const A=t.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),A.distance=V.distance,A.decay=V.decay,V.castShadow){const N=V.shadow,I=e.get(V);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,I.shadowCameraNear=N.camera.near,I.shadowCameraFar=N.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=V.shadow.matrix,L++}i.point[g]=A,g++}else if(V.isHemisphereLight){const A=t.get(V);A.skyColor.copy(V.color).multiplyScalar(F),A.groundColor.copy(V.groundColor).multiplyScalar(F),i.hemi[y]=A,y++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const k=i.hash;(k.sunLength!==f||k.directionalLength!==p||k.pointLength!==g||k.spotLength!==S||k.rectAreaLength!==P||k.hemiLength!==y||k.numSunShadows!==m||k.numDirectionalShadows!==C||k.numPointShadows!==L||k.numSpotShadows!==B||k.numSpotMaps!==w||k.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=P,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+w-x,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,k.sunLength=f,k.directionalLength=p,k.pointLength=g,k.spotLength=S,k.rectAreaLength=P,k.hemiLength=y,k.numSunShadows=m,k.numDirectionalShadows=C,k.numPointShadows=L,k.numSpotShadows=B,k.numSpotMaps=w,k.numLightProbes=b,i.version=my++)}function l(u,c){let h=0,d=0,f=0,m=0,v=0,p=0;const g=c.matrixWorldInverse;for(let S=0,P=u.length;S<P;S++){const y=u[S];if(y.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(y.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const C=i.rectArea[v];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Uh(n){const t=new vy(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function _y(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Uh(n),t.set(s,[a])):o>=r.length?(a=new Uh(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`,My=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],by=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Nh=new Ze,$o=new q,Kl=new q;function Sy(n,t,e){let i=new Qu;const s=new le,o=new le,r=new Ke,a=new yg,l=new Mg,u={},c=e.maxTextureSize,h={[Ns]:Zn,[Zn]:Ns,[ri]:ri},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:xy,fragmentShader:yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new he(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(L,B,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===q0&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const x=n.getRenderTarget(),b=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const $=g!==this.type;$&&B.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(R=>R.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,R=L.length;V<R;V++){const F=L[V],M=F.shadow;if(M===void 0){ge("WebGLShadowMap:",F,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);const U=M.getFrameExtents();s.multiply(U),o.copy(M.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/U.x),s.x=o.x*U.x,M.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/U.y),s.y=o.y*U.y,M.mapSize.y=o.y));const A=n.state.buffers.depth.getReversed();if(M.camera._reversedDepth=A,M.map===null||$===!0){if(M.map!==null&&(M.map.depthTexture!==null&&(M.map.depthTexture.dispose(),M.map.depthTexture=null),M.map.dispose()),this.type===Qo){if(F.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new An(s.x,s.y,{format:Fs,type:Un,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),M.map.texture.name=F.name+".shadowMap",M.map.depthTexture=new _r(s.x,s.y,Li),M.map.depthTexture.name=F.name+".shadowMapDepth",M.map.depthTexture.format=ns,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=En,M.map.depthTexture.magFilter=En}else F.isPointLight?(M.map=new _p(s.x),M.map.depthTexture=new mg(s.x,Oi)):(M.map=new An(s.x,s.y),M.map.depthTexture=new _r(s.x,s.y,Oi)),M.map.depthTexture.name=F.name+".shadowMap",M.map.depthTexture.format=ns,this.type===ir?(M.map.depthTexture.compareFunction=A?Yu:qu,M.map.depthTexture.minFilter=Mn,M.map.depthTexture.magFilter=Mn):(M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=En,M.map.depthTexture.magFilter=En);M.camera.updateProjectionMatrix()}M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y)&&M.map.setSize(s.x,s.y);const N=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();F.isPointLight!==!0&&M.updateMatrices(F,w);for(let I=0;I<N;I++){const et=M.getCamera(I);if(F.isPointLight){const at=M.camera,ft=M.matrix,At=F.distance||at.far;At!==at.far&&(at.far=At,at.updateProjectionMatrix()),$o.setFromMatrixPosition(F.matrixWorld),at.position.copy($o),Kl.copy(at.position),Kl.add(My[I]),at.up.copy(by[I]),at.lookAt(Kl),at.updateMatrixWorld(),ft.makeTranslation(-$o.x,-$o.y,-$o.z),Nh.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),M._frustum.setFromProjectionMatrix(Nh,at.coordinateSystem,at.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)n.setRenderTarget(M.map,I),n.clear();else{I===0&&(n.setRenderTarget(M.map),n.clear());const at=M.getViewport(I);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),O.viewport(r)}i=M.getFrustum(I),y(B,w,et,F,this.type)}M.isPointLightShadow!==!0&&this.type===Qo&&S(M,w),M.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(x,b,k)};function S(L,B){const w=t.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new An(s.x,s.y,{format:Fs,type:Un}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(B,null,w,d,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(B,null,w,f,v,null)}function P(L,B,w,x){let b=null;const k=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)b=k;else if(b=w.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const O=b.uuid,$=B.uuid;let V=u[O];V===void 0&&(V={},u[O]=V);let R=V[$];R===void 0&&(R=b.clone(),V[$]=R,B.addEventListener("dispose",C)),b=R}if(b.visible=B.visible,b.wireframe=B.wireframe,x===Qo?b.side=B.shadowSide!==null?B.shadowSide:B.side:b.side=B.shadowSide!==null?B.shadowSide:h[B.side],b.alphaMap=B.alphaMap,b.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,b.map=B.map,b.clipShadows=B.clipShadows,b.clippingPlanes=B.clippingPlanes,b.clipIntersection=B.clipIntersection,b.displacementMap=B.displacementMap,b.displacementScale=B.displacementScale,b.displacementBias=B.displacementBias,b.wireframeLinewidth=B.wireframeLinewidth,b.linewidth=B.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=w}return b}function y(L,B,w,x,b){if(L.visible===!1)return;if(L.layers.test(B.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Qo)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);const $=t.update(L),V=L.material;if(Array.isArray(V)){const R=$.groups;for(let F=0,M=R.length;F<M;F++){const U=R[F],A=V[U.materialIndex];if(A&&A.visible){const N=P(L,A,x,b);L.onBeforeShadow(n,L,B,w,$,N,U),n.renderBufferDirect(w,null,$,N,L,U),L.onAfterShadow(n,L,B,w,$,N,U)}}}else if(V.visible){const R=P(L,V,x,b);L.onBeforeShadow(n,L,B,w,$,R,null),n.renderBufferDirect(w,null,$,R,L,null),L.onAfterShadow(n,L,B,w,$,R,null)}}const O=L.children;for(let $=0,V=O.length;$<V;$++)y(O[$],B,w,x,b)}function C(L){L.target.removeEventListener("dispose",C);for(const w in u){const x=u[w],b=L.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}function wy(n,t){function e(){let it=!1;const Vt=new Ke;let ut=null;const Nt=new Ke(0,0,0,0);return{setMask:function(Wt){ut!==Wt&&!it&&(n.colorMask(Wt,Wt,Wt,Wt),ut=Wt)},setLocked:function(Wt){it=Wt},setClear:function(Wt,gt,ie,ee,Ie){Ie===!0&&(Wt*=ee,gt*=ee,ie*=ee),Vt.set(Wt,gt,ie,ee),Nt.equals(Vt)===!1&&(n.clearColor(Wt,gt,ie,ee),Nt.copy(Vt))},reset:function(){it=!1,ut=null,Nt.set(-1,0,0,0)}}}function i(){let it=!1,Vt=!1,ut=null,Nt=null,Wt=null;return{setReversed:function(gt){if(Vt!==gt){const ie=t.get("EXT_clip_control");gt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),Vt=gt;const ee=Wt;Wt=null,this.setClear(ee)}},getReversed:function(){return Vt},setTest:function(gt){gt?nt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(gt){ut!==gt&&!it&&(n.depthMask(gt),ut=gt)},setFunc:function(gt){if(Vt&&(gt=Am[gt]),Nt!==gt){switch(gt){case Ac:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=gt}},setLocked:function(gt){it=gt},setClear:function(gt){Wt!==gt&&(Wt=gt,Vt&&(gt=1-gt),n.clearDepth(gt))},reset:function(){it=!1,ut=null,Nt=null,Wt=null,Vt=!1}}}function s(){let it=!1,Vt=null,ut=null,Nt=null,Wt=null,gt=null,ie=null,ee=null,Ie=null;return{setTest:function(Fe){it||(Fe?nt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Fe){Vt!==Fe&&!it&&(n.stencilMask(Fe),Vt=Fe)},setFunc:function(Fe,un,Cn){(ut!==Fe||Nt!==un||Wt!==Cn)&&(n.stencilFunc(Fe,un,Cn),ut=Fe,Nt=un,Wt=Cn)},setOp:function(Fe,un,Cn){(gt!==Fe||ie!==un||ee!==Cn)&&(n.stencilOp(Fe,un,Cn),gt=Fe,ie=un,ee=Cn)},setLocked:function(Fe){it=Fe},setClear:function(Fe){Ie!==Fe&&(n.clearStencil(Fe),Ie=Fe)},reset:function(){it=!1,Vt=null,ut=null,Nt=null,Wt=null,gt=null,ie=null,ee=null,Ie=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,S=null,P=null,y=null,C=null,L=null,B=null,w=new Qt(0,0,0),x=0,b=!1,k=null,O=null,$=null,V=null,R=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let M=!1,U=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(A)[1]),M=U>=1):A.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),M=U>=2);let N=null,I={};const et=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ft=new Ke().fromArray(et),At=new Ke().fromArray(at);function Xt(it,Vt,ut,Nt){const Wt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(it,gt),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<ut;ie++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(Vt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Wt):n.texImage2D(Vt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Wt);return gt}const K={};K[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),r.setFunc(hr),xe(!1),_e(Pd),nt(n.CULL_FACE),we(Ui);function nt(it){c[it]!==!0&&(n.enable(it),c[it]=!0)}function St(it){c[it]!==!1&&(n.disable(it),c[it]=!1)}function Zt(it,Vt){return d[it]!==Vt?(n.bindFramebuffer(it,Vt),d[it]=Vt,it===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Vt),it===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Vt),!0):!1}function Lt(it,Vt){let ut=m,Nt=!1;if(it){ut=f.get(Vt),ut===void 0&&(ut=[],f.set(Vt,ut));const Wt=it.textures;if(ut.length!==Wt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,ie=Wt.length;gt<ie;gt++)ut[gt]=n.COLOR_ATTACHMENT0+gt;ut.length=Wt.length,Nt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(ut)}function te(it){return v!==it?(n.useProgram(it),v=it,!0):!1}const Oe={[_o]:n.FUNC_ADD,[K0]:n.FUNC_SUBTRACT,[Z0]:n.FUNC_REVERSE_SUBTRACT};Oe[J0]=n.MIN,Oe[j0]=n.MAX;const fe={[Q0]:n.ZERO,[tm]:n.ONE,[em]:n.SRC_COLOR,[Vf]:n.SRC_ALPHA,[am]:n.SRC_ALPHA_SATURATE,[om]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[Wf]:n.ONE_MINUS_SRC_ALPHA,[rm]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[dm]:n.ONE_MINUS_CONSTANT_ALPHA};function we(it,Vt,ut,Nt,Wt,gt,ie,ee,Ie,Fe){if(it===Ui){p===!0&&(St(n.BLEND),p=!1);return}if(p===!1&&(nt(n.BLEND),p=!0),it!==Y0){if(it!==g||Fe!==b){if((S!==_o||C!==_o)&&(n.blendEquation(n.FUNC_ADD),S=_o,C=_o),Fe)switch(it){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.ONE,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",it);break}else switch(it){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ld:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",it);break}P=null,y=null,L=null,B=null,w.set(0,0,0),x=0,g=it,b=Fe}return}Wt=Wt||Vt,gt=gt||ut,ie=ie||Nt,(Vt!==S||Wt!==C)&&(n.blendEquationSeparate(Oe[Vt],Oe[Wt]),S=Vt,C=Wt),(ut!==P||Nt!==y||gt!==L||ie!==B)&&(n.blendFuncSeparate(fe[ut],fe[Nt],fe[gt],fe[ie]),P=ut,y=Nt,L=gt,B=ie),(ee.equals(w)===!1||Ie!==x)&&(n.blendColor(ee.r,ee.g,ee.b,Ie),w.copy(ee),x=Ie),g=it,b=!1}function He(it,Vt){it.side===ri?St(n.CULL_FACE):nt(n.CULL_FACE);let ut=it.side===Zn;Vt&&(ut=!ut),xe(ut),it.blending===sr&&it.transparent===!1?we(Ui):we(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),r.setFunc(it.depthFunc),r.setTest(it.depthTest),r.setMask(it.depthWrite),o.setMask(it.colorWrite);const Nt=it.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),cn(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(it){k!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),k=it)}function _e(it){it!==$0?(nt(n.CULL_FACE),it!==O&&(it===Pd?n.cullFace(n.BACK):it===X0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),O=it}function Ae(it){it!==$&&(M&&n.lineWidth(it),$=it)}function cn(it,Vt,ut){it?(nt(n.POLYGON_OFFSET_FILL),(V!==Vt||R!==ut)&&(V=Vt,R=ut,r.getReversed()&&(Vt=-Vt),n.polygonOffset(Vt,ut))):St(n.POLYGON_OFFSET_FILL)}function Ge(it){it?nt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Je(it){it===void 0&&(it=n.TEXTURE0+F-1),N!==it&&(n.activeTexture(it),N=it)}function Q(it,Vt,ut){ut===void 0&&(N===null?ut=n.TEXTURE0+F-1:ut=N);let Nt=I[ut];Nt===void 0&&(Nt={type:void 0,texture:void 0},I[ut]=Nt),(Nt.type!==it||Nt.texture!==Vt)&&(N!==ut&&(n.activeTexture(ut),N=ut),n.bindTexture(it,Vt||K[it]),Nt.type=it,Nt.texture=Vt)}function Qe(){const it=I[N];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(it){Be("WebGLState:",it)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(it){Be("WebGLState:",it)}}function T(){try{n.texSubImage2D(...arguments)}catch(it){Be("WebGLState:",it)}}function st(){try{n.texSubImage3D(...arguments)}catch(it){Be("WebGLState:",it)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(it){Be("WebGLState:",it)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(it){Be("WebGLState:",it)}}function Dt(){try{n.texStorage2D(...arguments)}catch(it){Be("WebGLState:",it)}}function Bt(){try{n.texStorage3D(...arguments)}catch(it){Be("WebGLState:",it)}}function ht(){try{n.texImage2D(...arguments)}catch(it){Be("WebGLState:",it)}}function mt(){try{n.texImage3D(...arguments)}catch(it){Be("WebGLState:",it)}}function It(it){return h[it]!==void 0?h[it]:n.getParameter(it)}function re(it,Vt){h[it]!==Vt&&(n.pixelStorei(it,Vt),h[it]=Vt)}function Gt(it){ft.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),ft.copy(it))}function Ft(it){At.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),At.copy(it))}function oe(it,Vt){let ut=u.get(Vt);ut===void 0&&(ut=new WeakMap,u.set(Vt,ut));let Nt=ut.get(it);Nt===void 0&&(Nt=n.getUniformBlockIndex(Vt,it.name),ut.set(it,Nt))}function ue(it,Vt){const Nt=u.get(Vt).get(it);l.get(Vt)!==Nt&&(n.uniformBlockBinding(Vt,Nt,it.__bindingPointIndex),l.set(Vt,Nt))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},N=null,I={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,S=null,P=null,y=null,C=null,L=null,B=null,w=new Qt(0,0,0),x=0,b=!1,k=null,O=null,$=null,V=null,R=null,ft.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:nt,disable:St,bindFramebuffer:Zt,drawBuffers:Lt,useProgram:te,setBlending:we,setMaterial:He,setFlipSided:xe,setCullFace:_e,setLineWidth:Ae,setPolygonOffset:cn,setScissorTest:Ge,activeTexture:Je,bindTexture:Q,unbindTexture:Qe,compressedTexImage2D:Re,compressedTexImage3D:X,texImage2D:ht,texImage3D:mt,pixelStorei:re,getParameter:It,updateUBOMapping:oe,uniformBlockBinding:ue,texStorage2D:Dt,texStorage3D:Bt,texSubImage2D:T,texSubImage3D:st,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Gt,viewport:Ft,reset:ne}}function Ey(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new le,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(X,T){return m?new OffscreenCanvas(X,T):gr("canvas")}function p(X,T,st){let lt=1;const pt=Re(X);if((pt.width>st||pt.height>st)&&(lt=st/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){const Dt=Math.floor(lt*pt.width),Bt=Math.floor(lt*pt.height);d===void 0&&(d=v(Dt,Bt));const ht=T?v(Dt,Bt):d;return ht.width=Dt,ht.height=Bt,ht.getContext("2d").drawImage(X,0,0,Dt,Bt),ge("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Dt+"x"+Bt+")."),ht}else return"data"in X&&ge("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),X;return X}function g(X){return X.generateMipmaps}function S(X){n.generateMipmap(X)}function P(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(X,T,st,lt,pt,Dt=!1){if(X!==null){if(n[X]!==void 0)return n[X];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Bt;lt&&(Bt=t.get("EXT_texture_norm16"),Bt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===n.RED&&(st===n.FLOAT&&(ht=n.R32F),st===n.HALF_FLOAT&&(ht=n.R16F),st===n.UNSIGNED_BYTE&&(ht=n.R8),st===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.R16_EXT),st===n.SHORT&&Bt&&(ht=Bt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(ht=n.R8UI),st===n.UNSIGNED_SHORT&&(ht=n.R16UI),st===n.UNSIGNED_INT&&(ht=n.R32UI),st===n.BYTE&&(ht=n.R8I),st===n.SHORT&&(ht=n.R16I),st===n.INT&&(ht=n.R32I)),T===n.RG&&(st===n.FLOAT&&(ht=n.RG32F),st===n.HALF_FLOAT&&(ht=n.RG16F),st===n.UNSIGNED_BYTE&&(ht=n.RG8),st===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RG16_EXT),st===n.SHORT&&Bt&&(ht=Bt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(ht=n.RG8UI),st===n.UNSIGNED_SHORT&&(ht=n.RG16UI),st===n.UNSIGNED_INT&&(ht=n.RG32UI),st===n.BYTE&&(ht=n.RG8I),st===n.SHORT&&(ht=n.RG16I),st===n.INT&&(ht=n.RG32I)),T===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),st===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),st===n.UNSIGNED_INT&&(ht=n.RGB32UI),st===n.BYTE&&(ht=n.RGB8I),st===n.SHORT&&(ht=n.RGB16I),st===n.INT&&(ht=n.RGB32I)),T===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),st===n.UNSIGNED_INT&&(ht=n.RGBA32UI),st===n.BYTE&&(ht=n.RGBA8I),st===n.SHORT&&(ht=n.RGBA16I),st===n.INT&&(ht=n.RGBA32I)),T===n.RGB&&(st===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RGB16_EXT),st===n.SHORT&&Bt&&(ht=Bt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),T===n.RGBA){const mt=Dt?ka:Ue.getTransfer(pt);st===n.FLOAT&&(ht=n.RGBA32F),st===n.HALF_FLOAT&&(ht=n.RGBA16F),st===n.UNSIGNED_BYTE&&(ht=mt===We?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RGBA16_EXT),st===n.SHORT&&Bt&&(ht=Bt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function C(X,T){let st;return X?T===null||T===Oi||T===pr?st=n.DEPTH24_STENCIL8:T===Li?st=n.DEPTH32F_STENCIL8:T===fr&&(st=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===pr?st=n.DEPTH_COMPONENT24:T===Li?st=n.DEPTH_COMPONENT32F:T===fr&&(st=n.DEPTH_COMPONENT16),st}function L(X,T){return g(X)===!0||X.isFramebufferTexture&&X.minFilter!==En&&X.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?T.mipmaps.length:1}function B(X){const T=X.target;T.removeEventListener("dispose",B),x(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&h.delete(T)}function w(X){const T=X.target;T.removeEventListener("dispose",w),k(T)}function x(X){const T=i.get(X);if(T.__webglInit===void 0)return;const st=X.source,lt=f.get(st);if(lt){const pt=lt[T.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&b(X),Object.keys(lt).length===0&&f.delete(st)}i.remove(X)}function b(X){const T=i.get(X);n.deleteTexture(T.__webglTexture);const st=X.source,lt=f.get(st);delete lt[T.__cacheKey],r.memory.textures--}function k(X){const T=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let pt=0;pt<T.__webglFramebuffer[lt].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[lt][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[lt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const st=X.textures;for(let lt=0,pt=st.length;lt<pt;lt++){const Dt=i.get(st[lt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),r.memory.textures--),i.remove(st[lt])}i.remove(X)}let O=0;function $(){O=0}function V(){return O}function R(X){O=X}function F(){const X=O;return X>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,X}function M(X){const T=[];return T.push(X.wrapS),T.push(X.wrapT),T.push(X.wrapR||0),T.push(X.magFilter),T.push(X.minFilter),T.push(X.anisotropy),T.push(X.internalFormat),T.push(X.format),T.push(X.type),T.push(X.generateMipmaps),T.push(X.premultiplyAlpha),T.push(X.flipY),T.push(X.unpackAlignment),T.push(X.colorSpace),T.join()}function U(X,T){const st=i.get(X);if(X.isVideoTexture&&Q(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&st.__version!==X.version){const lt=X.image;if(lt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{St(st,X,T);return}}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+T)}function A(X,T){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){St(st,X,T);return}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+T)}function N(X,T){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){St(st,X,T);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+T)}function I(X,T){const st=i.get(X);if(X.isCubeDepthTexture!==!0&&X.version>0&&st.__version!==X.version){Zt(st,X,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+T)}const et={[Ua]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Uc]:n.MIRRORED_REPEAT},at={[En]:n.NEAREST,[pm]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},ft={[_m]:n.NEVER,[Sm]:n.ALWAYS,[xm]:n.LESS,[qu]:n.LEQUAL,[ym]:n.EQUAL,[Yu]:n.GEQUAL,[Mm]:n.GREATER,[bm]:n.NOTEQUAL};function At(X,T){if(T.type===Li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===vl||T.magFilter===Dr||T.magFilter===Ds||T.minFilter===Mn||T.minFilter===vl||T.minFilter===Dr||T.minFilter===Ds)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,et[T.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,et[T.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,et[T.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,at[T.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==Dr&&T.minFilter!==Ds||T.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(X,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(X,T){let st=!1;X.__webglInit===void 0&&(X.__webglInit=!0,T.addEventListener("dispose",B));const lt=T.source;let pt=f.get(lt);pt===void 0&&(pt={},f.set(lt,pt));const Dt=M(T);if(Dt!==X.__cacheKey){pt[Dt]===void 0&&(pt[Dt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,st=!0),pt[Dt].usedTimes++;const Bt=pt[X.__cacheKey];Bt!==void 0&&(pt[X.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(T)),X.__cacheKey=Dt,X.__webglTexture=pt[Dt].texture}return st}function K(X,T,st){return Math.floor(Math.floor(X/st)/T)}function nt(X,T,st,lt){const Dt=X.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,st,lt,T.data);else{Dt.sort((re,Gt)=>re.start-Gt.start);let Bt=0;for(let re=1;re<Dt.length;re++){const Gt=Dt[Bt],Ft=Dt[re],oe=Gt.start+Gt.count,ue=K(Ft.start,T.width,4),ne=K(Gt.start,T.width,4);Ft.start<=oe+1&&ue===ne&&K(Ft.start+Ft.count-1,T.width,4)===ue?Gt.count=Math.max(Gt.count,Ft.start+Ft.count-Gt.start):(++Bt,Dt[Bt]=Ft)}Dt.length=Bt+1;const ht=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let re=0,Gt=Dt.length;re<Gt;re++){const Ft=Dt[re],oe=Math.floor(Ft.start/4),ue=Math.ceil(Ft.count/4),ne=oe%T.width,it=Math.floor(oe/T.width),Vt=ue,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),e.pixelStorei(n.UNPACK_SKIP_ROWS,it),e.texSubImage2D(n.TEXTURE_2D,0,ne,it,Vt,ut,st,lt,T.data)}X.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function St(X,T,st){let lt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=n.TEXTURE_3D);const pt=Xt(X,T),Dt=T.source;e.bindTexture(lt,X.__webglTexture,n.TEXTURE0+st);const Bt=i.get(Dt);if(Dt.version!==Bt.__version||pt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ut=Ue.getPrimaries(Ue.workingColorSpace),Nt=T.colorSpace===ps?null:Ue.getPrimaries(T.colorSpace),Wt=T.colorSpace===ps||ut===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=p(T.image,!1,s.maxTextureSize);mt=Qe(T,mt);const It=o.convert(T.format,T.colorSpace),re=o.convert(T.type);let Gt=y(T.internalFormat,It,re,T.normalized,T.colorSpace,T.isVideoTexture);At(lt,T);let Ft;const oe=T.mipmaps,ue=T.isVideoTexture!==!0,ne=Bt.__version===void 0||pt===!0,it=Dt.dataReady,Vt=L(T,mt);if(T.isDepthTexture)Gt=C(T.format===Is,T.type),ne&&(ue?e.texStorage2D(n.TEXTURE_2D,1,Gt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,It,re,null));else if(T.isDataTexture)if(oe.length>0){ue&&ne&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,oe[0].width,oe[0].height);for(let ut=0,Nt=oe.length;ut<Nt;ut++)Ft=oe[ut],ue?it&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Ft.width,Ft.height,It,re,Ft.data):e.texImage2D(n.TEXTURE_2D,ut,Gt,Ft.width,Ft.height,0,It,re,Ft.data);T.generateMipmaps=!1}else ue?(ne&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,mt.width,mt.height),it&&nt(T,mt,It,re)):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,It,re,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,Gt,oe[0].width,oe[0].height,mt.depth);for(let ut=0,Nt=oe.length;ut<Nt;ut++)if(Ft=oe[ut],T.format!==gi)if(It!==null)if(ue){if(it)if(T.layerUpdates.size>0){const Wt=fh(Ft.width,Ft.height,T.format,T.type);for(const gt of T.layerUpdates){const ie=Ft.data.subarray(gt*Wt/Ft.data.BYTES_PER_ELEMENT,(gt+1)*Wt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,gt,Ft.width,Ft.height,1,It,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Ft.width,Ft.height,mt.depth,It,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Gt,Ft.width,Ft.height,mt.depth,0,Ft.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?it&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Ft.width,Ft.height,mt.depth,It,re,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Gt,Ft.width,Ft.height,mt.depth,0,It,re,Ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&ne&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,oe[0].width,oe[0].height);for(let ut=0,Nt=oe.length;ut<Nt;ut++)Ft=oe[ut],T.format!==gi?It!==null?ue?it&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Ft.width,Ft.height,It,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Gt,Ft.width,Ft.height,0,Ft.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?it&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Ft.width,Ft.height,It,re,Ft.data):e.texImage2D(n.TEXTURE_2D,ut,Gt,Ft.width,Ft.height,0,It,re,Ft.data)}else if(T.isDataArrayTexture)if(ue){if(ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,Gt,mt.width,mt.height,mt.depth),it)if(T.layerUpdates.size>0){const ut=fh(mt.width,mt.height,T.format,T.type);for(const Nt of T.layerUpdates){const Wt=mt.data.subarray(Nt*ut/mt.data.BYTES_PER_ELEMENT,(Nt+1)*ut/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,mt.width,mt.height,1,It,re,Wt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,It,re,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,mt.width,mt.height,mt.depth,0,It,re,mt.data);else if(T.isData3DTexture)ue?(ne&&e.texStorage3D(n.TEXTURE_3D,Vt,Gt,mt.width,mt.height,mt.depth),it&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,It,re,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,mt.width,mt.height,mt.depth,0,It,re,mt.data);else if(T.isFramebufferTexture){if(ne)if(ue)e.texStorage2D(n.TEXTURE_2D,Vt,Gt,mt.width,mt.height);else{let ut=mt.width,Nt=mt.height;for(let Wt=0;Wt<Vt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,Gt,ut,Nt,0,It,re,null),ut>>=1,Nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const ut=n.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),mt.parentNode!==ut){ut.appendChild(mt),h.add(T),ut.onpaint=Nt=>{const Wt=Nt.changedElements;for(const gt of h)Wt.includes(gt.image)&&(gt.needsUpdate=!0)},ut.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,mt);else{const Wt=n.RGBA,gt=n.RGBA,ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,gt,ie,mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&ne){const ut=Re(oe[0]);e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ut.width,ut.height)}for(let ut=0,Nt=oe.length;ut<Nt;ut++)Ft=oe[ut],ue?it&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,It,re,Ft):e.texImage2D(n.TEXTURE_2D,ut,Gt,It,re,Ft);T.generateMipmaps=!1}else if(ue){if(ne){const ut=Re(mt);e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ut.width,ut.height)}it&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,re,mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,It,re,mt);g(T)&&S(lt),Bt.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}X.__version=T.version}function Zt(X,T,st){if(T.image.length!==6)return;const lt=Xt(X,T),pt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+st);const Dt=i.get(pt);if(pt.version!==Dt.__version||lt===!0){e.activeTexture(n.TEXTURE0+st);const Bt=Ue.getPrimaries(Ue.workingColorSpace),ht=T.colorSpace===ps?null:Ue.getPrimaries(T.colorSpace),mt=T.colorSpace===ps||Bt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const It=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,Gt=[];for(let gt=0;gt<6;gt++)!It&&!re?Gt[gt]=p(T.image[gt],!0,s.maxCubemapSize):Gt[gt]=re?T.image[gt].image:T.image[gt],Gt[gt]=Qe(T,Gt[gt]);const Ft=Gt[0],oe=o.convert(T.format,T.colorSpace),ue=o.convert(T.type),ne=y(T.internalFormat,oe,ue,T.normalized,T.colorSpace),it=T.isVideoTexture!==!0,Vt=Dt.__version===void 0||lt===!0,ut=pt.dataReady;let Nt=L(T,Ft);At(n.TEXTURE_CUBE_MAP,T);let Wt;if(It){it&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ne,Ft.width,Ft.height);for(let gt=0;gt<6;gt++){Wt=Gt[gt].mipmaps;for(let ie=0;ie<Wt.length;ie++){const ee=Wt[ie];T.format!==gi?oe!==null?it?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,ee.width,ee.height,oe,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ne,ee.width,ee.height,0,ee.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,ee.width,ee.height,oe,ue,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ne,ee.width,ee.height,0,oe,ue,ee.data)}}}else{if(Wt=T.mipmaps,it&&Vt){Wt.length>0&&Nt++;const gt=Re(Gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ne,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(re){it?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Gt[gt].width,Gt[gt].height,oe,ue,Gt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ne,Gt[gt].width,Gt[gt].height,0,oe,ue,Gt[gt].data);for(let ie=0;ie<Wt.length;ie++){const Ie=Wt[ie].image[gt].image;it?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,Ie.width,Ie.height,oe,ue,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ne,Ie.width,Ie.height,0,oe,ue,Ie.data)}}else{it?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,oe,ue,Gt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ne,oe,ue,Gt[gt]);for(let ie=0;ie<Wt.length;ie++){const ee=Wt[ie];it?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,oe,ue,ee.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ne,oe,ue,ee.image[gt])}}}g(T)&&S(n.TEXTURE_CUBE_MAP),Dt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}X.__version=T.version}function Lt(X,T,st,lt,pt,Dt){const Bt=o.convert(st.format,st.colorSpace),ht=o.convert(st.type),mt=y(st.internalFormat,Bt,ht,st.normalized,st.colorSpace),It=i.get(T),re=i.get(st);if(re.__renderTarget=T,!It.__hasExternalTextures){const Gt=Math.max(1,T.width>>Dt),Ft=Math.max(1,T.height>>Dt);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,Dt,mt,Gt,Ft,T.depth,0,Bt,ht,null):e.texImage2D(pt,Dt,mt,Gt,Ft,0,Bt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,X),Je(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,pt,re.__webglTexture,0,Ge(T)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,pt,re.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(X,T,st){if(n.bindRenderbuffer(n.RENDERBUFFER,X),T.depthBuffer){const lt=T.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,Dt=C(T.stencilBuffer,pt),Bt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),Dt,T.width,T.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),Dt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,X)}else{const lt=T.textures;for(let pt=0;pt<lt.length;pt++){const Dt=lt[pt],Bt=o.convert(Dt.format,Dt.colorSpace),ht=o.convert(Dt.type),mt=y(Dt.internalFormat,Bt,ht,Dt.normalized,Dt.colorSpace);Je(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),mt,T.width,T.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,mt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(X,T,st){const lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,X),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=i.get(T.depthTexture);if(pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,T.depthTexture.addEventListener("dispose",B)),pt.__webglTexture===void 0){pt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),At(n.TEXTURE_CUBE_MAP,T.depthTexture);const It=o.convert(T.depthTexture.format),re=o.convert(T.depthTexture.type);let Gt;T.depthTexture.format===ns?Gt=n.DEPTH_COMPONENT24:T.depthTexture.format===Is&&(Gt=n.DEPTH24_STENCIL8);for(let Ft=0;Ft<6;Ft++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Gt,T.width,T.height,0,It,re,null)}}else U(T.depthTexture,0);const Dt=pt.__webglTexture,Bt=Ge(T),ht=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,mt=T.depthTexture.format===Is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ns)Je(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ht,Dt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,ht,Dt,0);else if(T.depthTexture.format===Is)Je(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ht,Dt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,ht,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(X){const T=i.get(X),st=X.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==X.depthTexture){const lt=X.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){const pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),T.__depthDisposeCallback=pt}T.__boundDepthTexture=lt}if(X.depthTexture&&!T.__autoAllocateDepthBuffer)if(st)for(let lt=0;lt<6;lt++)Oe(T.__webglFramebuffer[lt],X,lt);else{const lt=X.texture.mipmaps;lt&&lt.length>0?Oe(T.__webglFramebuffer[0],X,0):Oe(T.__webglFramebuffer,X,0)}else if(st){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=n.createRenderbuffer(),te(T.__webglDepthbuffer[lt],X,!1);else{const pt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Dt)}}else{const lt=X.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,X,!1);else{const pt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(X,T,st){const lt=i.get(X);T!==void 0&&Lt(lt.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&fe(X)}function He(X){const T=X.texture,st=i.get(X),lt=i.get(T);X.addEventListener("dispose",w);const pt=X.textures,Dt=X.isWebGLCubeRenderTarget===!0,Bt=pt.length>1;if(Bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=T.version,r.memory.textures++),Dt){st.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){st.__webglFramebuffer[ht]=[];for(let mt=0;mt<T.mipmaps.length;mt++)st.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else st.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){st.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)st.__webglFramebuffer[ht]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let ht=0,mt=pt.length;ht<mt;ht++){const It=i.get(pt[ht]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),r.memory.textures++)}if(X.samples>0&&Je(X)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ht=0;ht<pt.length;ht++){const mt=pt[ht];st.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[ht]);const It=o.convert(mt.format,mt.colorSpace),re=o.convert(mt.type),Gt=y(mt.internalFormat,It,re,mt.normalized,mt.colorSpace,X.isXRRenderTarget===!0),Ft=Ge(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Gt,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,st.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),te(st.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),At(n.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)Lt(st.__webglFramebuffer[ht][mt],X,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else Lt(st.__webglFramebuffer[ht],X,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(T)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let ht=0,mt=pt.length;ht<mt;ht++){const It=pt[ht],re=i.get(It);let Gt=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Gt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Gt,re.__webglTexture),At(Gt,It),Lt(st.__webglFramebuffer,X,It,n.COLOR_ATTACHMENT0+ht,Gt,0),g(It)&&S(Gt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(ht=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,lt.__webglTexture),At(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)Lt(st.__webglFramebuffer[mt],X,T,n.COLOR_ATTACHMENT0,ht,mt);else Lt(st.__webglFramebuffer,X,T,n.COLOR_ATTACHMENT0,ht,0);g(T)&&S(ht),e.unbindTexture()}X.depthBuffer&&fe(X)}function xe(X){const T=X.textures;for(let st=0,lt=T.length;st<lt;st++){const pt=T[st];if(g(pt)){const Dt=P(X),Bt=i.get(pt).__webglTexture;e.bindTexture(Dt,Bt),S(Dt),e.unbindTexture()}}}const _e=[],Ae=[];function cn(X){if(X.samples>0){if(Je(X)===!1){const T=X.textures,st=X.width,lt=X.height;let pt=n.COLOR_BUFFER_BIT;const Dt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(X),ht=T.length>1;if(ht)for(let It=0;It<T.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const mt=X.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const re=i.get(T[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,st,lt,0,0,st,lt,pt,n.NEAREST),l===!0&&(_e.length=0,Ae.length=0,_e.push(n.COLOR_ATTACHMENT0+It),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&(_e.push(Dt),Ae.push(Dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let It=0;It<T.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const re=i.get(T[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,re,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){const T=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ge(X){return Math.min(s.maxSamples,X.samples)}function Je(X){const T=i.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Q(X){const T=r.render.frame;c.get(X)!==T&&(c.set(X,T),X.update())}function Qe(X,T){const st=X.colorSpace,lt=X.format,pt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||st!==Fa&&st!==ps&&(Ue.getTransfer(st)===We?(lt!==gi||pt!==ti)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",st)),T}function Re(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=$,this.getTextureUnits=V,this.setTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=A,this.setTexture3D=N,this.setTextureCube=I,this.rebindTextures=we,this.setupRenderTarget=He,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ty(n,t){function e(i,s=ps){let o;const r=Ue.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qf)return n.BYTE;if(i===Yf)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===Hu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===jf)return n.RGB;if(i===gi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===Qf)return n.RED;if(i===Wu)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ea||i===Ta)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Sa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Sa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Oc||i===Fc||i===kc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Na||i===Wc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Bc||i===zc)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gc)return o.COMPRESSED_R11_EAC;if(i===Vc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Na)return o.COMPRESSED_RG11_EAC;if(i===Wc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$c||i===Xc||i===qc||i===Yc||i===Kc||i===Zc||i===Jc||i===jc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===$c)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ou||i===ru||i===au)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ou)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===Oa||i===uu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===lu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`;class Ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new up(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gn({vertexShader:Ay,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends zs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new Ry,g={},S=e.getContextAttributes();let P=null,y=null;const C=[],L=[],B=new le;let w=null,x=null;const b=new qn;b.viewport=new Ke;const k=new qn;k.viewport=new Ke;const O=[b,k],$=new Dg;let V=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=C[K];return nt===void 0&&(nt=new wl,C[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=C[K];return nt===void 0&&(nt=new wl,C[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=C[K];return nt===void 0&&(nt=new wl,C[K]=nt),nt.getHandSpace()};function F(K){const nt=L.indexOf(K.inputSource);if(nt===-1)return;const St=C[nt];St!==void 0&&(St.update(K.inputSource,K.frame,u||r),St.dispatchEvent({type:K.type,data:K.inputSource}))}function M(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",M),s.removeEventListener("inputsourceschange",U);for(let K=0;K<C.length;K++){const nt=L[K];nt!==null&&(L[K]=null,C[K].disconnect(nt))}V=null,R=null,p.reset();for(const K in g)delete g[K];if(t.setRenderTarget(P),f=null,d=null,h=null,s=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(B.width,B.height,!1),x!==null){const K=x.camera;K.fov=x.fov,K.zoom=x.zoom,K.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",M),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(B),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Zt=null,Lt=null;S.depth&&(Lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?Is:ns,Zt=S.stencil?pr:Oi);const te={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:gi,type:ti,depthTexture:new _r(d.textureWidth,d.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:gi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(K){for(let nt=0;nt<K.removed.length;nt++){const St=K.removed[nt],Zt=L.indexOf(St);Zt>=0&&(L[Zt]=null,C[Zt].disconnect(St))}for(let nt=0;nt<K.added.length;nt++){const St=K.added[nt];let Zt=L.indexOf(St);if(Zt===-1){for(let te=0;te<C.length;te++)if(te>=L.length){L.push(St),Zt=te;break}else if(L[te]===null){L[te]=St,Zt=te;break}if(Zt===-1)break}const Lt=C[Zt];Lt&&Lt.connect(St)}}const A=new q,N=new q;function I(K,nt,St){A.setFromMatrixPosition(nt.matrixWorld),N.setFromMatrixPosition(St.matrixWorld);const Zt=A.distanceTo(N),Lt=nt.projectionMatrix.elements,te=St.projectionMatrix.elements,Oe=Lt[14]/(Lt[10]-1),fe=Lt[14]/(Lt[10]+1),we=(Lt[9]+1)/Lt[5],He=(Lt[9]-1)/Lt[5],xe=(Lt[8]-1)/Lt[0],_e=(te[8]+1)/te[0],Ae=Oe*xe,cn=Oe*_e,Ge=Zt/(-xe+_e),Je=Ge*-xe;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Je),K.translateZ(Ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Lt[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Q=Oe+Ge,Qe=fe+Ge,Re=Ae-Je,X=cn+(Zt-Je),T=we*fe/Qe*Q,st=He*fe/Qe*Q;K.projectionMatrix.makePerspective(Re,X,T,st,Q,Qe),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function et(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let nt=K.near,St=K.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),$.near=k.near=b.near=nt,$.far=k.far=b.far=St,(V!==$.near||R!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),V=$.near,R=$.far),$.layers.mask=K.layers.mask|6,b.layers.mask=$.layers.mask&-5,k.layers.mask=$.layers.mask&-3;const Zt=K.parent,Lt=$.cameras;et($,Zt);for(let te=0;te<Lt.length;te++)et(Lt[te],Zt);Lt.length===2?I($,b,k):$.projectionMatrix.copy(b.projectionMatrix),x===null&&K.isPerspectiveCamera&&(x={camera:K,fov:K.fov,zoom:K.zoom}),at(K,$,Zt)};function at(K,nt,St){St===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Eo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(K){return g[K]};let ft=null;function At(K,nt){if(c=nt.getViewerPose(u||r),m=nt,c!==null){const St=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Zt=!1;St.length!==$.cameras.length&&($.cameras.length=0,Zt=!0);for(let fe=0;fe<St.length;fe++){const we=St[fe];let He=null;if(f!==null)He=f.getViewport(we);else{const _e=h.getViewSubImage(d,we);He=_e.viewport,fe===0&&(t.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(y))}let xe=O[fe];xe===void 0&&(xe=new qn,xe.layers.enable(fe),xe.viewport=new Ke,O[fe]=xe),xe.matrix.fromArray(we.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(we.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(He.x,He.y,He.width,He.height),fe===0&&($.matrix.copy(xe.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Zt===!0&&$.cameras.push(xe)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const fe=h.getDepthInformation(St[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<St.length;fe++){const we=St[fe].camera;if(we){let He=g[we];He||(He=new up,g[we]=He);const xe=h.getCameraImage(we);He.sourceTexture=xe}}}}for(let St=0;St<C.length;St++){const Zt=L[St],Lt=C[St];Zt!==null&&Lt!==void 0&&Lt.update(Zt,nt,u||r)}ft&&ft(K,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}const Xt=new gp;Xt.setAnimationLoop(At),this.setAnimationLoop=function(K){ft=K},this.dispose=function(){}}}const Ly=new Ze,Sp=new Me;Sp.set(-1,0,0,0,1,0,0,0,1);function Dy(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,dp(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,P,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),v(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,P):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const S=t.get(g),P=S.envMap,y=S.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,P){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=P*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,C){const L=C.program;i.uniformBlockBinding(y,L)}function u(y,C){let L=s[y.id];L===void 0&&(p(y),L=c(y),s[y.id]=L,y.addEventListener("dispose",S));const B=C.program;i.updateUBOMapping(y,B);const w=t.render.frame;o[y.id]!==w&&(d(y),o[y.id]=w)}function c(y){const C=h();y.__bindingPointIndex=C;const L=n.createBuffer(),B=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,B,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,L),L}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const C=s[y.id],L=y.uniforms,B=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,x=L.length;w<x;w++){const b=L[w];if(Array.isArray(b))for(let k=0,O=b.length;k<O;k++)f(b[k],w,k,B);else f(b,w,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,C,L,B){if(v(y,C,L,B)===!0){const w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let k=0;k<x.length;k++){const O=x[k],$=g(O);m(O,y.__data,b),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(b+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function m(y,C,L){typeof y=="number"||typeof y=="boolean"?C[0]=y:y.isMatrix3?(C[0]=y.elements[0],C[1]=y.elements[1],C[2]=y.elements[2],C[3]=0,C[4]=y.elements[3],C[5]=y.elements[4],C[6]=y.elements[5],C[7]=0,C[8]=y.elements[6],C[9]=y.elements[7],C[10]=y.elements[8],C[11]=0):ArrayBuffer.isView(y)?C.set(new y.constructor(y.buffer,y.byteOffset,C.length)):y.toArray(C,L)}function v(y,C,L,B){const w=y.value,x=C+"_"+L;if(B[x]===void 0)return typeof w=="number"||typeof w=="boolean"?B[x]=w:ArrayBuffer.isView(w)?B[x]=w.slice():B[x]=w.clone(),!0;{const b=B[x];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return B[x]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function p(y){const C=y.uniforms;let L=0;const B=16;for(let x=0,b=C.length;x<b;x++){const k=Array.isArray(C[x])?C[x]:[C[x]];for(let O=0,$=k.length;O<$;O++){const V=k[O],R=Array.isArray(V.value)?V.value:[V.value];for(let F=0,M=R.length;F<M;F++){const U=R[F],A=g(U),N=L%B,I=N%A.boundary,et=N+I;L+=I,et!==0&&B-et<A.storage&&(L+=B-et),V.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=L,L+=A.storage}}}const w=L%B;return w>0&&(L+=B-w),y.__size=L,y.__cache={},this}function g(y){const C={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(C.boundary=4,C.storage=4):y.isVector2?(C.boundary=8,C.storage=8):y.isVector3||y.isColor?(C.boundary=16,C.storage=12):y.isVector4?(C.boundary=16,C.storage=16):y.isMatrix3?(C.boundary=48,C.storage=48):y.isMatrix4?(C.boundary=64,C.storage=64):y.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(C.boundary=16,C.storage=y.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",y),C}function S(y){const C=y.target;C.removeEventListener("dispose",S);const L=r.indexOf(C.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function P(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:P}}const Uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function Ny(){return wi===null&&(wi=new dg(Uy,16,16,Fs,Un),wi.name="DFG_LUT",wi.minFilter=Mn,wi.magFilter=Mn,wi.wrapS=Ji,wi.wrapT=Ji,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class Oy{constructor(t={}){const{canvas:e=Em(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=f,p=new Set([Xu,$u,Wu]),g=new Set([ti,Oi,fr,pr,Gu,Vu]),S=new Uint32Array(4),P=new Int32Array(4),y=new q;let C=null,L=null;const B=[],w=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let k=!1,O=null,$=null,V=null,R=null;this._outputColorSpace=an;let F=0,M=0,U=null,A=-1,N=null;const I=new Ke,et=new Ke;let at=null;const ft=new Qt(0);let At=0,Xt=e.width,K=e.height,nt=1,St=null,Zt=null;const Lt=new Ke(0,0,Xt,K),te=new Ke(0,0,Xt,K);let Oe=!1;const fe=new Qu;let we=!1,He=!1;const xe=new Ze,_e=new q,Ae=new Ke,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Je(){return U===null?nt:1}let Q=i;function Qe(E,H){return e.getContext(E,H)}let Re,X,T,st,lt,pt,Dt,Bt,ht,mt,It,re,Gt,Ft,oe,ue,ne,it,Vt,ut,Nt,Wt,gt;try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uu}`),e.addEventListener("webglcontextlost",Ie,!1),e.addEventListener("webglcontextrestored",Fe,!1),e.addEventListener("webglcontextcreationerror",un,!1),Q===null){const H="webgl2";if(Q=Qe(H,E),Q===null)throw Qe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",Fe,!1),e.removeEventListener("webglcontextcreationerror",un,!1),Be("WebGLRenderer: "+E.message),E}function ie(){Re=new N1(Q),Re.init(),Nt=new Ty(Q,Re),X=new E1(Q,Re,t,Nt),T=new wy(Q,Re),X.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),$=Q.createFramebuffer(),V=Q.createFramebuffer(),R=Q.createFramebuffer(),st=new k1(Q),lt=new uy,pt=new Ey(Q,Re,T,lt,X,Nt,st),Dt=new U1(b),Bt=new zg(Q),Wt=new S1(Q,Bt),ht=new O1(Q,Bt,st,Wt),mt=new z1(Q,ht,Bt,Wt,st),it=new B1(Q,X,pt),oe=new T1(lt),It=new cy(b,Dt,Re,X,Wt,oe),re=new Dy(b,lt),Gt=new hy,Ft=new _y(Re),ne=new b1(b,Dt,T,mt,m,l),ue=new Sy(b,mt,X),gt=new Iy(Q,st,X,T),Vt=new w1(Q,Re,st),ut=new F1(Q,Re,st),st.programs=It.programs,b.capabilities=X,b.extensions=Re,b.properties=lt,b.renderLists=Gt,b.shadowMap=ue,b.state=T,b.info=st}v!==ti&&(x=new G1(v,e.width,e.height,a,s,o));const ee=new Py(b,Q);this.xr=ee,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(E){E!==void 0&&(nt=E,this.setSize(Xt,K,!1))},this.getSize=function(E){return E.set(Xt,K)},this.setSize=function(E,H,j=!0){if(ee.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=E,K=H,e.width=Math.floor(E*nt),e.height=Math.floor(H*nt),j===!0&&(e.style.width=E+"px",e.style.height=H+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Xt*nt,K*nt).floor()},this.setDrawingBufferSize=function(E,H,j){Xt=E,K=H,nt=j,e.width=Math.floor(E*j),e.height=Math.floor(H*j),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(v===ti){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,H,j,Z){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,H,j,Z),T.viewport(I.copy(Lt).multiplyScalar(nt).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,H,j,Z){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,H,j,Z),T.scissor(et.copy(te).multiplyScalar(nt).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){T.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Zt=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,j=!0){let Z=0;if(E){let J=!1;if(U!==null){const vt=U.texture.format;J=p.has(vt)}if(J){const vt=U.texture.type,wt=g.has(vt),Et=ne.getClearColor(),Pt=ne.getClearAlpha(),zt=Et.r,ce=Et.g,xt=Et.b;wt?(S[0]=zt,S[1]=ce,S[2]=xt,S[3]=Pt,Q.clearBufferuiv(Q.COLOR,0,S)):(P[0]=zt,P[1]=ce,P[2]=xt,P[3]=Pt,Q.clearBufferiv(Q.COLOR,0,P))}else Z|=Q.COLOR_BUFFER_BIT}H&&(Z|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&Q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",Fe,!1),e.removeEventListener("webglcontextcreationerror",un,!1),ne.dispose(),Gt.dispose(),Ft.dispose(),lt.dispose(),Dt.dispose(),mt.dispose(),Wt.dispose(),gt.dispose(),It.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Bi),ee.removeEventListener("sessionend",yi),ei.stop()};function Ie(E){E.preventDefault(),Ba("WebGLRenderer: Context Lost."),k=!0}function Fe(){Ba("WebGLRenderer: Context Restored."),k=!1;const E=st.autoReset,H=ue.enabled,j=ue.autoUpdate,Z=ue.needsUpdate,J=ue.type;ie(),st.autoReset=E,ue.enabled=H,ue.autoUpdate=j,ue.needsUpdate=Z,ue.type=J}function un(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Cn(E){const H=E.target;H.removeEventListener("dispose",Cn),ki(H)}function ki(E){_s(E),lt.remove(E)}function _s(E){const H=lt.get(E).programs;H!==void 0&&(H.forEach(function(j){It.releaseProgram(j)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,j,Z,J,vt){H===null&&(H=cn);const wt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Et=Ut(E,H,j,Z,J);T.setMaterial(Z,wt);let Pt=j.index,zt=1;if(Z.wireframe===!0){if(Pt=ht.getWireframeAttribute(j),Pt===void 0)return;zt=2}const ce=j.drawRange,xt=j.attributes.position;let kt=ce.start*zt,de=(ce.start+ce.count)*zt;vt!==null&&(kt=Math.max(kt,vt.start*zt),de=Math.min(de,(vt.start+vt.count)*zt)),Pt!==null?(kt=Math.max(kt,0),de=Math.min(de,Pt.count)):xt!=null&&(kt=Math.max(kt,0),de=Math.min(de,xt.count));const Pe=de-kt;if(Pe<0||Pe===1/0)return;Wt.setup(J,Z,Et,j,Pt);let Kt,se=Vt;if(Pt!==null&&(Kt=Bt.get(Pt),se=ut,se.setIndex(Kt)),J.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*Je()),se.setMode(Q.LINES)):se.setMode(Q.TRIANGLES);else if(J.isLine){let Tt=Z.linewidth;Tt===void 0&&(Tt=1),T.setLineWidth(Tt*Je()),J.isLineSegments?se.setMode(Q.LINES):J.isLineLoop?se.setMode(Q.LINE_LOOP):se.setMode(Q.LINE_STRIP)}else J.isPoints?se.setMode(Q.POINTS):J.isSprite&&se.setMode(Q.TRIANGLES);if(J.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Tt=J._multiDrawStarts,Mt=J._multiDrawCounts,$t=J._multiDrawCount,Ot=Pt?Bt.get(Pt).bytesPerElement:1,Ve=lt.get(Z).currentProgram.getUniforms();for(let dn=0;dn<$t;dn++)Ve.setValue(Q,"_gl_DrawID",dn),se.render(Tt[dn]/Ot,Mt[dn])}else if(J.isInstancedMesh)se.renderInstances(kt,Pe,J.count);else if(j.isInstancedBufferGeometry){const Tt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Mt=Math.min(j.instanceCount,Tt);se.renderInstances(kt,Pe,Mt)}else se.render(kt,Pe)};function Gs(E,H,j,Z){O!==null&&E.isNodeMaterial&&O.setObject(Z,E),we===!0&&oe.setState(E,j,!1),E.transparent===!0&&E.side===ri&&E.forceSinglePass===!1?(E.side=Zn,E.needsUpdate=!0,Vn(E,H,Z),E.side=Ns,E.needsUpdate=!0,Vn(E,H,Z),E.side=ri):Vn(E,H,Z)}this.compile=function(E,H,j=null){j===null&&(j=E),O!==null&&O.renderStart(E,H,j),L=Ft.get(j),L.init(H),w.push(L),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),E!==j&&E.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),L.setupLights(),O!==null&&O.updateLights(L.state.lightsArray),He=this.localClippingEnabled,we=oe.init(this.clippingPlanes,He),we===!0&&oe.setGlobalState(this.clippingPlanes,H),O!==null&&ue.render(L.state.shadowsArray,j,H);const Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const vt=J.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){const Et=vt[wt];Gs(Et,j,H,J),Z.add(Et)}else Gs(vt,j,H,J),Z.add(vt)}),L=w.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(E,H,j=null){const Z=this.compile(E,H,j);return new Promise(J=>{function vt(){if(Z.forEach(function(wt){const Pt=lt.get(wt).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(wt)}),Z.size===0){J(E);return}setTimeout(vt,10)}Re.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Gn=null;function xs(E){Gn&&Gn(E)}function Bi(){ei.stop()}function yi(){ei.start()}const ei=new gp;ei.setAnimationLoop(xs),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){Gn=E,ee.setAnimationLoop(E),E===null?ei.stop():ei.start()},ee.addEventListener("sessionstart",Bi),ee.addEventListener("sessionend",yi),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(E,H);const j=ee.enabled===!0&&ee.isPresenting===!0,Z=x!==null&&(U===null||j)&&x.begin(b,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(H),H=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,H,U),L=Ft.get(E,w.length),L.init(H),L.state.textureUnits=pt.getTextureUnits(),w.push(L),xe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),fe.setFromProjectionMatrix(xe,Di,H.reversedDepth),He=this.localClippingEnabled,we=oe.init(this.clippingPlanes,He),C=Gt.get(E,B.length),C.init(),B.push(C),ee.enabled===!0&&ee.isPresenting===!0){const wt=b.xr.getDepthSensingMesh();wt!==null&&Mi(wt,H,-1/0,b.sortObjects)}Mi(E,H,0,b.sortObjects),C.finish(),O!==null&&O.updateLights(L.state.lightsArray),b.sortObjects===!0&&C.sort(St,Zt),Ge=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ge&&ne.addToRenderList(C,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),we===!0&&oe.beginShadows();const J=L.state.shadowsArray;if(ue.render(J,E,H),we===!0&&oe.endShadows(),(Z&&x.hasRenderPass())===!1){const wt=C.opaque,Et=C.transmissive;if(L.setupLights(),H.isArrayCamera){const Pt=H.cameras;if(Et.length>0)for(let zt=0,ce=Pt.length;zt<ce;zt++){const xt=Pt[zt];Hi(wt,Et,E,xt)}Ge&&ne.render(E);for(let zt=0,ce=Pt.length;zt<ce;zt++){const xt=Pt[zt];zi(C,E,xt,xt.viewport)}}else Et.length>0&&Hi(wt,Et,E,H),Ge&&ne.render(E),zi(C,E,H)}U!==null&&M===0&&(pt.updateMultisampleRenderTarget(U),pt.updateRenderTargetMipmap(U)),Z&&x.end(b),E.isScene===!0&&E.onAfterRender(b,E,H),Wt.resetDefaultState(),A=-1,N=null,w.pop(),w.length>0?(L=w[w.length-1],pt.setTextureUnits(L.state.textureUnits),we===!0&&oe.setGlobalState(b.clippingPlanes,L.state.camera)):L=null,B.pop(),B.length>0?C=B[B.length-1]:C=null,O!==null&&O.renderEnd()};function Mi(E,H,j,Z){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLightProbeGrid)L.pushLightProbeGrid(E);else if(E.isLight)L.pushLight(E),E.castShadow&&L.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(fe)){Z&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);const wt=mt.update(E),Et=E.material;Et.visible&&C.push(E,wt,Et,j,Ae.z,null,H)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(fe))){const wt=mt.update(E),Et=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ae.copy(wt.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Et)){const Pt=wt.groups;for(let zt=0,ce=Pt.length;zt<ce;zt++){const xt=Pt[zt],kt=Et[xt.materialIndex];kt&&kt.visible&&C.push(E,wt,kt,j,Ae.z,xt,H)}}else Et.visible&&C.push(E,wt,Et,j,Ae.z,null,H)}}const vt=E.children;for(let wt=0,Et=vt.length;wt<Et;wt++)Mi(vt[wt],H,j,Z)}function zi(E,H,j,Z){const{opaque:J,transmissive:vt,transparent:wt}=E;L.setupLightsView(j),we===!0&&oe.setGlobalState(b.clippingPlanes,j),Z&&T.viewport(I.copy(Z)),J.length>0&&ss(J,H,j),vt.length>0&&ss(vt,H,j),wt.length>0&&ss(wt,H,j),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Hi(E,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Z.id]===void 0){const kt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Z.id]=new An(1,1,{generateMipmaps:!0,type:kt?Un:ti,minFilter:Ds,samples:Math.max(4,X.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}const vt=L.state.transmissionRenderTarget[Z.id],wt=Z.viewport||I;vt.setSize(wt.z*b.transmissionResolutionScale,wt.w*b.transmissionResolutionScale);const Et=b.getRenderTarget(),Pt=b.getActiveCubeFace(),zt=b.getActiveMipmapLevel();b.setRenderTarget(vt),b.getClearColor(ft),At=b.getClearAlpha(),At<1&&b.setClearColor(16777215,.5),b.clear(),Ge&&ne.render(j);const ce=b.toneMapping;b.toneMapping=Ni;const xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),L.setupLightsView(Z),we===!0&&oe.setGlobalState(b.clippingPlanes,Z),ss(E,j,Z),pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let de=0,Pe=H.length;de<Pe;de++){const Kt=H[de],{object:se,geometry:Tt,material:Mt,group:$t}=Kt;if(Mt.side===ri&&se.layers.test(Z.layers)){const Ot=Mt.side;Mt.side=Zn,Mt.needsUpdate=!0,ys(se,j,Z,Tt,Mt,$t),Mt.side=Ot,Mt.needsUpdate=!0,kt=!0}}kt===!0&&(pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt))}b.setRenderTarget(Et,Pt,zt),b.setClearColor(ft,At),xt!==void 0&&(Z.viewport=xt),b.toneMapping=ce}function ss(E,H,j){const Z=H.isScene===!0?H.overrideMaterial:null;for(let J=0,vt=E.length;J<vt;J++){const wt=E[J],{object:Et,geometry:Pt,group:zt}=wt;let ce=wt.material;ce.allowOverride===!0&&Z!==null&&(ce=Z),Et.layers.test(j.layers)&&ys(Et,H,j,Pt,ce,zt)}}function ys(E,H,j,Z,J,vt){O!==null&&J.isNodeMaterial&&O.setObject(E,J),E.onBeforeRender(b,H,j,Z,J,vt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(b,H,j,Z,E,vt),J.transparent===!0&&J.side===ri&&J.forceSinglePass===!1?(J.side=Zn,J.needsUpdate=!0,b.renderBufferDirect(j,H,Z,J,E,vt),J.side=Ns,J.needsUpdate=!0,b.renderBufferDirect(j,H,Z,J,E,vt),J.side=ri):b.renderBufferDirect(j,H,Z,J,E,vt),E.onAfterRender(b,H,j,Z,J,vt)}function Vn(E,H,j){H.isScene!==!0&&(H=cn);const Z=lt.get(E),J=L.state.lights,vt=L.state.shadowsArray,wt=J.state.version,Et=It.getParameters(E,J.state,vt,H,j,L.state.lightProbeGridArray),Pt=It.getProgramCacheKey(Et);let zt=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;const ce=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=Dt.get(E.envMap||Z.environment,ce),Z.envMapRotation=Z.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Cn),zt=new Map,Z.programs=zt);let xt=zt.get(Pt);if(xt!==void 0){if(Z.currentProgram===xt&&Z.lightsStateVersion===wt)return W(E,Et),xt}else Et.uniforms=It.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,j,Et),E.onBeforeCompile(Et,b),xt=It.acquireProgram(Et,Pt),zt.set(Pt,xt),Z.uniforms=Et.uniforms;const kt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=oe.uniform),W(E,Et),Z.needsLights=yt(E),Z.lightsStateVersion=wt,Z.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.sunLights.value=J.state.sun,kt.sunLightShadows.value=J.state.sunShadow,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.sunShadowMatrix.value=J.state.sunShadowMatrix,kt.sunShadowCascade.value=J.state.sunShadowCascade,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=L.state.lightProbeGridArray.length>0,Z.currentProgram=xt,Z.uniformsList=null,xt}function z(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Aa.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function W(E,H){const j=lt.get(E);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function dt(E,H){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let j=0,Z=E.length;j<Z;j++){const J=E[j];if(J.texture!==null&&J.boundingBox.containsPoint(y))return J}return null}function Ut(E,H,j,Z,J){H.isScene!==!0&&(H=cn),pt.resetTextureUnits();const vt=H.fog,wt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Et=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ue.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,zt=Dt.get(Z.envMap||wt,Pt),ce=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Pe=!!j.morphAttributes.color;let Kt=Ni;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Kt=b.toneMapping);const se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=se!==void 0?se.length:0,Mt=lt.get(Z),$t=L.state.lights;if(we===!0&&(He===!0||E!==N)){const pe=E===N&&Z.id===A;oe.setState(Z,E,pe)}let Ot=!1;Z.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==$t.state.version||Mt.outputColorSpace!==Et||J.isBatchedMesh&&Mt.batching===!1||!J.isBatchedMesh&&Mt.batching===!0||J.isBatchedMesh&&Mt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Mt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Mt.instancing===!1||!J.isInstancedMesh&&Mt.instancing===!0||J.isSkinnedMesh&&Mt.skinning===!1||!J.isSkinnedMesh&&Mt.skinning===!0||J.isInstancedMesh&&Mt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Mt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Mt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Mt.instancingMorph===!1&&J.morphTexture!==null||Mt.envMap!==zt||Z.fog===!0&&Mt.fog!==vt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==oe.numPlanes||Mt.numIntersection!==oe.numIntersection)||Mt.vertexAlphas!==ce||Mt.vertexTangents!==xt||Mt.morphTargets!==kt||Mt.morphNormals!==de||Mt.morphColors!==Pe||Mt.toneMapping!==Kt||Mt.morphTargetsCount!==Tt||!!Mt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Ot=!0):(Ot=!0,Mt.__version=Z.version);let Ve=Mt.currentProgram;Ot===!0&&(Ve=Vn(Z,H,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Ve,Mt));let dn=!1,be=!1,Te=!1;const me=Ve.getUniforms(),ke=Mt.uniforms;if(T.useProgram(Ve.program)&&(dn=!0,be=!0,Te=!0),Z.id!==A&&(A=Z.id,be=!0),Mt.needsLights){const pe=dt(L.state.lightProbeGridArray,J);Mt.lightProbeGrid!==pe&&(Mt.lightProbeGrid=pe,be=!0)}if(dn||N!==E){T.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(Q,"projectionMatrix",E.projectionMatrix),me.setValue(Q,"viewMatrix",E.matrixWorldInverse);const je=me.map.cameraPosition;je!==void 0&&je.setValue(Q,_e.setFromMatrixPosition(E.matrixWorld)),X.logarithmicDepthBuffer&&me.setValue(Q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&me.setValue(Q,"isOrthographic",E.isOrthographicCamera===!0),N!==E&&(N=E,be=!0,Te=!0)}if(Mt.needsLights&&($t.state.sunShadowMap.length>0&&me.setValue(Q,"sunShadowMap",$t.state.sunShadowMap,pt),$t.state.directionalShadowMap.length>0&&me.setValue(Q,"directionalShadowMap",$t.state.directionalShadowMap,pt),$t.state.spotShadowMap.length>0&&me.setValue(Q,"spotShadowMap",$t.state.spotShadowMap,pt),$t.state.pointShadowMap.length>0&&me.setValue(Q,"pointShadowMap",$t.state.pointShadowMap,pt)),J.isSkinnedMesh){me.setOptional(Q,J,"bindMatrix"),me.setOptional(Q,J,"bindMatrixInverse");const pe=J.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),me.setValue(Q,"boneTexture",pe.boneTexture,pt))}J.isBatchedMesh&&(me.setOptional(Q,J,"batchingTexture"),me.setValue(Q,"batchingTexture",J._matricesTexture,pt),me.setOptional(Q,J,"batchingIdTexture"),me.setValue(Q,"batchingIdTexture",J._indirectTexture,pt),me.setOptional(Q,J,"batchingColorTexture"),J._colorsTexture!==null&&me.setValue(Q,"batchingColorTexture",J._colorsTexture,pt));const en=j.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&it.update(J,j,Ve),(be||Mt.receiveShadow!==J.receiveShadow)&&(Mt.receiveShadow=J.receiveShadow,me.setValue(Q,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(ke.envMapIntensity.value=H.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Ny()),be){if(me.setValue(Q,"toneMappingExposure",b.toneMappingExposure),Mt.needsLights&&bt(ke,Te),vt&&Z.fog===!0&&re.refreshFogUniforms(ke,vt),re.refreshMaterialUniforms(ke,Z,nt,K,L.state.transmissionRenderTarget[E.id]),Mt.needsLights&&Mt.lightProbeGrid){const pe=Mt.lightProbeGrid;ke.probesSH.value=pe.texture,ke.probesMin.value.copy(pe.boundingBox.min),ke.probesMax.value.copy(pe.boundingBox.max),ke.probesResolution.value.copy(pe.resolution)}Aa.upload(Q,z(Mt),ke,pt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Aa.upload(Q,z(Mt),ke,pt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&me.setValue(Q,"center",J.center),me.setValue(Q,"modelViewMatrix",J.modelViewMatrix),me.setValue(Q,"normalMatrix",J.normalMatrix),me.setValue(Q,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const pe=Z.uniformsGroups;for(let je=0,hn=pe.length;je<hn;je++){const Wn=pe[je];gt.update(Wn,Ve),gt.bind(Wn,Ve)}}return Ve}function bt(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function yt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,H,j){const Z=lt.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=H,lt.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const j=lt.get(E);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,j=0){U=E,F=H,M=j;let Z=null,J=!1,vt=!1;if(E){const Et=lt.get(E);if(Et.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(Q.FRAMEBUFFER,Et.__webglFramebuffer),I.copy(E.viewport),et.copy(E.scissor),at=E.scissorTest,T.viewport(I),T.scissor(et),T.setScissorTest(at),A=-1;return}else if(Et.__webglFramebuffer===void 0)pt.setupRenderTarget(E);else if(Et.__hasExternalTextures)pt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ce=E.depthTexture;if(Et.__boundDepthTexture!==ce){if(ce!==null&&lt.has(ce)&&(E.width!==ce.image.width||E.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(vt=!0);const zt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?Z=zt[H][j]:Z=zt[H],J=!0):E.samples>0&&pt.useMultisampledRTT(E)===!1?Z=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?Z=zt[j]:Z=zt,I.copy(E.viewport),et.copy(E.scissor),at=E.scissorTest}else I.copy(Lt).multiplyScalar(nt).floor(),et.copy(te).multiplyScalar(nt).floor(),at=Oe;if(j!==0&&(Z=$),T.bindFramebuffer(Q.FRAMEBUFFER,Z)&&T.drawBuffers(E,Z),T.viewport(I),T.scissor(et),T.setScissorTest(at),J){const Et=lt.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,j)}else if(vt){const Et=H;for(let Pt=0;Pt<E.textures.length;Pt++){const zt=lt.get(E.textures[Pt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,j,Et)}}else if(E!==null&&j!==0){const Et=lt.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Et.__webglTexture,j)}A=-1};function Ct(E){const H=lt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=X.textureFormatReadable(E.format),H.__typeReadable=X.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,j,Z,J,vt,wt,Et=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){T.bindFramebuffer(Q.FRAMEBUFFER,Pt);try{const zt=E.textures[Et],ce=zt.format,xt=zt.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Et);const kt=Ct(zt);if(kt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Z&&j>=0&&j<=E.height-J&&Q.readPixels(H,j,Z,J,Nt.convert(ce),Nt.convert(xt),vt)}finally{const zt=U!==null?lt.get(U).__webglFramebuffer:null;T.bindFramebuffer(Q.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,H,j,Z,J,vt,wt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt)if(H>=0&&H<=E.width-Z&&j>=0&&j<=E.height-J){T.bindFramebuffer(Q.FRAMEBUFFER,Pt);const zt=E.textures[Et],ce=zt.format,xt=zt.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Et);const kt=Ct(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,de),Q.bufferData(Q.PIXEL_PACK_BUFFER,vt.byteLength,Q.STREAM_READ),Q.readPixels(H,j,Z,J,Nt.convert(ce),Nt.convert(xt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Pe=U!==null?lt.get(U).__webglFramebuffer:null;T.bindFramebuffer(Q.FRAMEBUFFER,Pe);const Kt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Tm(Q,Kt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,de),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,vt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(de),Q.deleteSync(Kt),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,j=0){const Z=Math.pow(2,-j),J=Math.floor(E.image.width*Z),vt=Math.floor(E.image.height*Z),wt=H!==null?H.x:0,Et=H!==null?H.y:0;pt.setTexture2D(E,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,j,0,0,wt,Et,J,vt),T.unbindTexture()},this.copyTextureToTexture=function(E,H,j=null,Z=null,J=0,vt=0){let wt,Et,Pt,zt,ce,xt,kt,de,Pe;const Kt=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(j!==null)wt=j.max.x-j.min.x,Et=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,ce=j.min.y,xt=j.isBox3?j.min.z:0;else{const ke=Math.pow(2,-J);wt=Math.floor(Kt.width*ke),Et=Math.floor(Kt.height*ke),E.isDataArrayTexture?Pt=Kt.depth:E.isData3DTexture?Pt=Math.floor(Kt.depth*ke):Pt=1,zt=0,ce=0,xt=0}Z!==null?(kt=Z.x,de=Z.y,Pe=Z.z):(kt=0,de=0,Pe=0);const se=Nt.convert(H.format),Tt=Nt.convert(H.type);let Mt;H.isData3DTexture?(pt.setTexture3D(H,0),Mt=Q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(pt.setTexture2DArray(H,0),Mt=Q.TEXTURE_2D_ARRAY):(pt.setTexture2D(H,0),Mt=Q.TEXTURE_2D),T.activeTexture(Q.TEXTURE0),T.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(Q.UNPACK_ALIGNMENT,H.unpackAlignment);const $t=T.getParameter(Q.UNPACK_ROW_LENGTH),Ot=T.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ve=T.getParameter(Q.UNPACK_SKIP_PIXELS),dn=T.getParameter(Q.UNPACK_SKIP_ROWS),be=T.getParameter(Q.UNPACK_SKIP_IMAGES);T.pixelStorei(Q.UNPACK_ROW_LENGTH,Kt.width),T.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Kt.height),T.pixelStorei(Q.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(Q.UNPACK_SKIP_ROWS,ce),T.pixelStorei(Q.UNPACK_SKIP_IMAGES,xt);const Te=E.isDataArrayTexture||E.isData3DTexture,me=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const ke=lt.get(E),en=lt.get(H),pe=lt.get(ke.__renderTarget),je=lt.get(en.__renderTarget);T.bindFramebuffer(Q.READ_FRAMEBUFFER,pe.__webglFramebuffer),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let hn=0;hn<Pt;hn++)Te&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,J,xt+hn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,lt.get(H).__webglTexture,vt,Pe+hn)),Q.blitFramebuffer(zt,ce,wt,Et,kt,de,wt,Et,Q.DEPTH_BUFFER_BIT,Q.NEAREST);T.bindFramebuffer(Q.READ_FRAMEBUFFER,null),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||lt.has(E)){const ke=lt.get(E),en=lt.get(H);T.bindFramebuffer(Q.READ_FRAMEBUFFER,V),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,R);for(let pe=0;pe<Pt;pe++)Te?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ke.__webglTexture,J,xt+pe):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ke.__webglTexture,J),me?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,en.__webglTexture,vt,Pe+pe):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,en.__webglTexture,vt),J!==0?Q.blitFramebuffer(zt,ce,wt,Et,kt,de,wt,Et,Q.COLOR_BUFFER_BIT,Q.NEAREST):me?Q.copyTexSubImage3D(Mt,vt,kt,de,Pe+pe,zt,ce,wt,Et):Q.copyTexSubImage2D(Mt,vt,kt,de,zt,ce,wt,Et);T.bindFramebuffer(Q.READ_FRAMEBUFFER,null),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else me?E.isDataTexture||E.isData3DTexture?Q.texSubImage3D(Mt,vt,kt,de,Pe,wt,Et,Pt,se,Tt,Kt.data):H.isCompressedArrayTexture?Q.compressedTexSubImage3D(Mt,vt,kt,de,Pe,wt,Et,Pt,se,Kt.data):Q.texSubImage3D(Mt,vt,kt,de,Pe,wt,Et,Pt,se,Tt,Kt):E.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,vt,kt,de,wt,Et,se,Tt,Kt.data):E.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,vt,kt,de,Kt.width,Kt.height,se,Kt.data):Q.texSubImage2D(Q.TEXTURE_2D,vt,kt,de,wt,Et,se,Tt,Kt);T.pixelStorei(Q.UNPACK_ROW_LENGTH,$t),T.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ot),T.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ve),T.pixelStorei(Q.UNPACK_SKIP_ROWS,dn),T.pixelStorei(Q.UNPACK_SKIP_IMAGES,be),vt===0&&H.generateMipmaps&&Q.generateMipmap(Mt),T.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pt.setTextureCube(E,0):E.isData3DTexture?pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pt.setTexture2DArray(E,0):pt.setTexture2D(E,0),T.unbindTexture()},this.resetState=function(){F=0,M=0,U=null,T.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}const Fy=30,ky={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function By(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new vs(n);return i.colorSpace=an,i}function zy(n,{center:t,span:e,bounds:i,low:s=!1}){const o=new Ne;o.name="weather",n.add(o);const r=()=>{},a=By(),l=[],u=7;for(let R=0;R<u;R++){const F=new To({map:a,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),M=new vr(F);M.raycast=r,M.renderOrder=2;const U=e*(.32+.18*(R*37%10)/10);M.scale.set(U,U*.5,1),M.userData={a:R/u*Math.PI*2+R%2*.3,r:e*(.62+.12*(R%3)),h:4.6+R%3*.9,rank:R*3%u},M.visible=!1,o.add(M),l.push(M)}const c=s?380:900,h=new Float32Array(c*6),d=new Float32Array(c*3);for(let R=0;R<c;R++)d[R*3]=Math.random(),d[R*3+1]=Math.random(),d[R*3+2]=Math.random();const f=new on;f.setAttribute("position",new zn(h,3).setUsage(hu));const m=new lp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),v=new pg(f,m);v.frustumCulled=!1,v.raycast=r,v.visible=!1,v.renderOrder=3,o.add(v);let p={clouds:0},g=0,S=1,P=0,y=6,C=3,L=.15,B=0,w=0,x=0,b=3;const k=e*.62;function O(R){const F=p.rain||0,M=p.snow||0,U=Math.round(c*Math.min(1,Math.max(F,M)));f.setDrawRange(0,U*2);const A=M>F?1.4:9,N=M>F?.06:.32;for(let I=0;I<U;I++){const et=I*3,at=t.x-k+d[et]*k*2,ft=t.z-k+d[et+2]*k*2,At=at>i.minX&&at<i.maxX&&ft>i.minZ&&ft<i.maxZ,Xt=y-(At?C:P);d[et+1]=(d[et+1]+R*A/Xt)%1;const K=d[et+1],nt=M>F?Math.sin(w*1.3+I)*.12:0,St=at+L*K*.6+nt,Zt=ft+B*K*.6,Lt=y-K*Xt,te=I*6;h[te]=St,h[te+1]=Lt,h[te+2]=Zt,h[te+3]=St-L*N*.6,h[te+4]=Lt+N,h[te+5]=Zt-B*N*.6}f.attributes.position.needsUpdate=!0,m.color.set(M>F?16777215:11454719),m.opacity=(M>F?.85:.38)*(.6+.4*S)}function $(){const R=new Qt("#5d6679").lerp(new Qt(p.rain||p.storm?"#c9ced8":"#ffffff"),S);l.forEach(F=>{const M=F.userData.rank<Math.round(g*u)?1:0;F.material.opacity=M*(.55+.35*S)*Math.min(1,g*1.6),F.material.color.copy(R),x>0&&F.material.color.lerp(new Qt("#ffffff"),x),F.visible=F.material.opacity>.01})}function V(){for(const R of l){const{a:F,r:M,h:U}=R.userData;R.position.set(t.x+Math.cos(F)*M,P+U,t.z+Math.sin(F)*M)}}return{root:o,set(R){p={clouds:0,...R?ky[R.condition]||{}:{}};const F=Number(R?.windBearing),M=Math.min(1.2,(Number(R?.windSpeed)||10)/30);if(Number.isFinite(F)){const U=(F+180)*Math.PI/180;L=Math.sin(U)*M,B=-Math.cos(U)*M}v.visible=!!(p.rain||p.snow),v.visible&&O(0),V(),$()},place(R,F){P=R.elevation,C=P+(R.wallHeight||3)+.05,y=C+3.5,S=F,V(),$(),v.visible&&O(0)},get overcast(){return p.clouds||0},get flash(){return x},get animating(){return!!(p.rain||p.snow||p.storm)||Math.abs(g-(p.clouds||0))>.01||x>0},update(R){w+=R;let F=!1;const M=p.clouds||0;if(Math.abs(g-M)>.01?(g+=(M-g)*(1-Math.exp(-R*1.5)),F=!0):g!==M&&(g=M,F=!0),g>0)for(const U of l)U.userData.a+=R*.012;return p.storm&&(b-=R,b<=0&&(x=1,b=4+Math.random()*8)),x>0&&(x=Math.max(0,x-R*3.2),F=!0),g>0&&(V(),$()),v.visible&&(O(R),F=!0),F},dispose(){a.dispose(),f.dispose(),m.dispose(),l.forEach(R=>R.material.dispose()),o.parent?.remove(o)}}}const Hy=new URL("media/acs-tv.jpg",document.baseURI).href;class ol{constructor(){this.color=new Qt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new Eg().load(Hy,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,an).multiplyScalar(2.2)}catch{}this.pending=!0,ol.onReady?.()}),this.texture.colorSpace=an}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Do{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gy=new nl(-1,1,1,-1,0,1);class Vy extends on{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}}const Wy=new Vy;class rl{constructor(t){this._mesh=new he(Wy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $y extends Do{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof gn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new gn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Oh extends Do{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Xy extends Do{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class qy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new le);this._width=i.width,this._height=i.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $y(Ca),this.copyPass.material.blending=Ui,this.timer=new Ig}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oh!==void 0&&(r instanceof Oh?i=!0:r instanceof Xy&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yy extends Do{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Ky={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Co extends Do{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new le(t.x,t.y):new le(256,256),this.clearColor=new Qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(o,r,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new An(o,r,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new An(o,r,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=Ky;this.highPassUniforms=ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new le(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ks.clone(Ca.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,premultipliedAlpha:!0,blending:Ia,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qt,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new rl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new gn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}}Co.BlurDirectionX=new le(1,0);Co.BlurDirectionY=new le(0,1);const ra={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Zy extends Do{constructor(){super(),this.isOutputPass=!0,this.uniforms=ks.clone(ra.uniforms),this.material=new hp({name:ra.name,uniforms:this.uniforms,vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader}),this._fsQuad=new rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ku&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Xo=new q;function oi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Xo.copy(t),Xo[i]=0,Xo.normalize();const u=.5*r/(r+a),c=1-Xo.angleTo(n)/l;return Math.sign(Xo[e])===1?c*u:a/(r+a)+u+u*(1-c)}class ad extends Hn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,u=new q,c=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,v=new q,p=.5/r;for(let g=0,S=0;g<h.length;g+=3,S+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[S+0]=oi(v,u,"z","y",o,i),f[S+1]=1-oi(v,u,"y","z",o,e);break;case 1:v.set(-1,0,0),f[S+0]=1-oi(v,u,"z","y",o,i),f[S+1]=1-oi(v,u,"y","z",o,e);break;case 2:v.set(0,1,0),f[S+0]=1-oi(v,u,"x","z",o,t),f[S+1]=oi(v,u,"z","x",o,i);break;case 3:v.set(0,-1,0),f[S+0]=1-oi(v,u,"x","z",o,t),f[S+1]=1-oi(v,u,"z","x",o,i);break;case 4:v.set(0,0,1),f[S+0]=1-oi(v,u,"x","y",o,t),f[S+1]=1-oi(v,u,"y","x",o,e);break;case 5:v.set(0,0,-1),f[S+0]=oi(v,u,"x","y",o,t),f[S+1]=1-oi(v,u,"y","x",o,e);break}}static fromJSON(t){return new ad(t.width,t.height,t.depth,t.segments,t.radius)}}const Fh=new Map,ld=new WeakSet,Jy=n=>ld.has(n);function rt(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=Fh.get(r);return a||(a=new xi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Qt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),ld.add(a),Fh.set(r,a)),a}function tt(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new ad(n,t,e,2,o):new Hn(n,t,e);return r.translate(0,t/2,0),new he(r,i)}function ae(n,t,e,i,s=28){const o=new $n(n,t,e,s);return o.translate(0,e/2,0),new he(o,i)}function G(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function gs(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const kh=2.4;function Io(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new vs(e);return i.wrapS=i.wrapT=Ua,i.colorSpace=an,i.anisotropy=8,i}function Bs(n,t){const e=new Qt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function Bh(n){return Io(1024,(t,e)=>{const i=gs(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=Bs(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function zh(n,t,e){return Io(512,(i,s)=>{const o=gs(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=Bs(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function jy(){return Io(512,(n,t)=>{const e=gs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=Bs("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function Qy(){return Io(512,(n,t)=>{const e=gs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Bs("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function tM(){return Io(512,(n,t)=>{const e=gs(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Bs("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(e()-.5)*34,u+=10+e()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function eM(){return Io(512,(n,t)=>{const e=gs(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Bs("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Bs("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Hh={marble:tM,carpet:eM,paving:jy,grass:Qy,oak:()=>Bh("#c7a47c"),walnut:()=>Bh("#94705a"),tile:()=>zh("#d5dade",4,"#aab0b8"),stone:()=>zh("#a2a7ae",3,"#7c828b")},aa=new Map;function nM(n){const t=Hh[n]?n:"oak";return aa.has(t)||(aa.set(t,new xi({map:Hh[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),ld.add(aa.get(t))),aa.get(t)}function iM(n,t){const e=new Fi(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/kh,i.getZ(r)/kh);const o=new he(e,nM(t));return o.receiveShadow=!0,o}const xo=.2,wp=.1,Gh=.14,po=1e-4,Vh=.15,Wh=.05,sM=.28,qo=n=>Math.round(n*1e3);function oM(n){const t=new Map,e=(a,l)=>{const u=`${a}:${qo(l)}`;return t.has(u)||t.set(u,{axis:a,c:l,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${qo(a.from[1])}`:`z:${qo(a.from[0])}`,c=t.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[qo(c.a),qo(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(v=>v.a<h&&h<v.b);if(!d.length||d.length>1&&d.every(v=>v.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(v=>v.a<h&&h<v.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<po&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<po),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<po)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?xo:wp)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<po&&u.a-po<=a.c&&a.c<=u.b+po);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function rM(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let v=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[S,P]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];v=v.flatMap(([y,C])=>[[y,Math.min(C,S)],[Math.max(y,P),C]].filter(([L,B])=>B-L>1e-6))}for(const[p,g]of v)t.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function aM(n,t=n.levels[0]){const e=new Ne,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(b=>b.level===t.id),a=n.openings.filter(b=>b.level===t.id),{minX:l,minZ:u,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const b=tt(c-l+.7,.3,h-u+.7,rt("#141927",{rough:.9}),{r:.12});G(b,(l+c)/2,-.305,(u+h)/2),b.receiveShadow=!0,e.add(b)}else{const b=rt("#1d2232",{rough:.9});for(const k of r){const O=tt(k.w+xo,Da-.01,k.d+xo,b,{r:0});G(O,k.x+k.w/2,-Da,k.z+k.d/2),O.receiveShadow=!0,e.add(O)}}for(const b of r){const k=iM(b,b.floor);k.userData={kind:"room",id:b.id},i.push(k),e.add(k)}const d=new li({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ri}),f=o+.06;for(const b of new Set(r.filter(k=>k.active===!1).map(k=>k.id))){const k=r.filter(O=>O.id===b);for(const O of k){const $=new he(new Fi(O.w,O.d),d);$.rotation.x=-Math.PI/2,$.position.set(O.x+O.w/2,f+.002,O.z+O.d/2),$.renderOrder=5,e.add($)}for(const[O,$,V,R]of rM(k)){const F=Math.hypot(V-O,R-$),M=new he(new Fi(F,f),d);M.position.set((O+V)/2,f/2+.002,($+R)/2),$===R?M.rotation.y=0:M.rotation.y=Math.PI/2,M.renderOrder=5,e.add(M)}}const m=rt(t.wallColor||"#e7e3db",{rough:.95}),v=rt("#262b3a",{rough:.8}),p=[m,m,v,m,m,m],g=new li({colorWrite:!1,depthWrite:!1}),S=new xi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=rt("#2c3142",{rough:.6}),y=(b,k,O,$,V,R,F=p,M=e)=>{const U=O-k,A=b.axis==="x"?new Hn(U,V-$,R):new Hn(R,V-$,U),N=new he(A,F),I=(k+O)/2;return N.position.set(b.axis==="x"?I:b.c,($+V)/2,b.axis==="x"?b.c:I),N.castShadow=N.receiveShadow=!0,M.add(N),N},C=new Map,L=(b,k)=>{const O=`${b},${k}`;if(!C.has(O)){const $={nx:b,nz:k,tall:new Ne,curb:new Ne,near:null,up:1};e.add($.tall,$.curb),C.set(O,$)}return C.get(O)},B=r.filter(b=>!b.outdoor);for(const b of oM({roomParts:B,openings:a})){const k=b.kind==="exterior",O=k?xo:wp,$=b.a-b.extA,V=b.b+b.extB,R=b.opening?.type;let F=e;if(k&&R!=="open"){const U=(A,N)=>{const I=y(b,$,V,A,N,O+.02,g,e);I.receiveShadow=!1};R==="window"?(U(0,b.opening.sill),U(Math.min(b.opening.head,s),s+.05)):U(0,s+.05)}if(k){const U=L(b.axis==="z"?-b.inside:0,b.axis==="x"?-b.inside:0);R!=="door"&&y(b,$,V,0,Gh,O,p,U.curb),F=U.tall}if(R==="door"||R==="open")continue;const M=k?s:o;if(R==="window"&&k){const{sill:U,head:A}=b.opening;y(b,$,V,0,U,O,p,F),y(b,$,V,Math.min(A,s),s,O,p,F);const N=y(b,$,V,U,A,.03,S,F);N.castShadow=!1;const I=.05,et=[[$,$+I,U,A],[V-I,V,U,A],[$,V,U,U+I],[$,V,A-I,A]];V-$>1.2&&et.push([($+V)/2-I/2,($+V)/2+I/2,U,A]);for(const[at,ft,At,Xt]of et)y(b,at,ft,At,Xt,.07,P,F);continue}R!=="window"&&(y(b,$,V,0,M,O,p,F),!k&&o<s&&(y(b,$,V,o,s,.04,g).receiveShadow=!1))}for(const b of B){const k=new he(new Hn(b.w+xo,.06,b.d+xo),g);k.position.set(b.x+b.w/2,s+.03,b.z+b.d/2),k.castShadow=!0,e.add(k)}const w=Gh/s,x=b=>{const k=b.up===0;b.curb.visible=k,b.tall.visible=!k,b.tall.scale.y=w+(1-w)*b.up*b.up*(3-2*b.up)};return{group:e,floors:i,glass:S,view(b,k){for(const O of C.values()){const $=O.nx*b+O.nz*k;O.near===null?(O.near=$>Vh,O.up=O.near?0:1,x(O)):O.near=$>Vh+(O.near?-Wh:Wh)}},update(b){let k=!1,O=!1;for(const $ of C.values()){const V=$.near?0:1;if($.up===V)continue;const R=b/sM;$.up=V>$.up?Math.min(V,$.up+R):Math.max(V,$.up-R),x($),$.up===V?O=!0:k=!0}return k?"moving":O?"stopped":null}}}const hs="#a98459",mo="#5a4334",qi="#eceae5",vn="#1b1c21",go="#9a9fa8",tn=(...n)=>{const t=new Ne;return t.add(...n.flat().filter(Boolean)),t};function Ra(n,t=.75){return`#${new Qt(n).multiplyScalar(t).getHexString()}`}function Ai(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(ae(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function $h(n,t,e,i){const s=rt(e,{rough:1}),o=rt(Ra(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Ai(n,t,.1,rt(vn,{rough:.5}),.08),G(tt(n,.2,t,o,{r:.05}),0,.1,0),G(tt(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(G(tt(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(G(tt(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=G(tt(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return tn(l)}function la(n=vn){const t=rt(n,{rough:.7}),e=G(tt(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,tn(...Ai(.42,.42,.44,t,.04,.015),G(tt(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Xh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],qh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Yh=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function ca({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=rt(e||Xh[t%Xh.length],{rough:.85}),o=rt(i,{rough:.85}),r=rt(qh[t%qh.length],{rough:.7}),a=rt(Yh[t%Yh.length],{rough:.9}),l=rt("#141414",{rough:.6}),u=new he(new Ri(.105,18,14),r),c=new he(new Ri(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ne;return n==="sit"?(h.add(G(tt(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(tt(.3,.47,.12,o,{r:.04}),0,.02,.36),G(tt(.3,.05,.22,l,{r:.02}),0,0,.42),G(tt(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(tt(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(tt(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(tt(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(tt(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(tt(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(G(tt(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(tt(.13,.82,.15,o,{r:.05}),.085,.03,0),G(tt(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(tt(.14,.05,.26,l,{r:.02}),.085,0,.04),G(tt(.4,.6,.23,s,{r:.08}),0,.82,0),G(tt(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(tt(.085,.58,.1,s,{r:.04}),.245,.84,0),G(tt(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new q(0,.012,-.012)),h.add(u,c),h}function lM(n){return[G(tt(n,.04,.65,rt(hs,{rough:.55}),{r:.012}),0,.72,0),...Ai(n,.65,.72,rt(vn),.06,.02),G(tt(.56,.34,.025,rt(vn,{rough:.3}),{r:.008}),0,.86,-.18),G(tt(.2,.1,.12,rt(vn),{r:.008}),0,.76,-.18)]}function Cs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(tt(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const Ep={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=tn(G(tt(n[0],.016,n[1],rt(t,{rough:1}),{r:.006}),0,0,0),G(tt(n[0]-.24,.018,n[1]-.24,rt(Ra(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=$h(n,.95,t,n>2?3:2),i=G(tt(.36,.36,.12,rt("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return $h(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=rt(hs,{rough:.6});return tn(G(tt(n,.04,.58,t,{r:.015}),0,.36,0),G(tt(n-.16,.02,.44,rt(vn,{rough:.5}),{r:.008}),0,.14,0),...Ai(n,.58,.36,rt(vn,{rough:.5}),.07,.015),G(tt(.24,.035,.17,rt("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(ae(.05,.04,.09,rt(qi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new xi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return tn(G(tt(n,.36,.4,rt(mo,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,rt(vn),.08,.015),...Cs(n,.3,.13,.2,3,rt(vn)),G(tt(t+.03,e+.03,.035,rt(vn,{rough:.4}),{r:.008}),0,.72,-.15),G(tt(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),G(tt(.5,.07,.09,rt("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return tn(G(tt(n,.36,.4,rt(mo,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,rt(vn),.08,.015),...Cs(n,.3,.13,.2,3,rt(vn)))},sideboard({width:n=1.6}){return tn(...Ai(n,.42,.16,rt(vn),.07,.015),G(tt(n,.6,.42,rt(hs,{rough:.6}),{r:.015}),0,.16,0),...Cs(n,.54,.19,.21,4,rt(mo)),G(ae(.07,.05,.26,rt("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(tt(.3,.05,.2,rt("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=rt("#b48d63",{rough:.55}),s=tn(G(tt(n,.05,.95,i,{r:.02}),0,.71,0),...Ai(n,.95,.71,rt(vn,{rough:.5}),.1,.028),G(ae(.16,.1,.07,rt(qi,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:t-o,c=la("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=tn(G(tt(n-.12,.88,.62,rt("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(tt(n,.05,.86,rt("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(tn(G(ae(.16,.16,.012,rt(vn,{rough:.4})),s,0,.62),G(ae(.015,.015,.64,rt(go,{rough:.3,metal:.8}),10),s,0,.62),G(ae(.17,.15,.05,rt("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=rt("#e4e1da",{rough:.6}),i=rt("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=tn(G(tt(n,.86,.6,e,{r:.008}),0,0,0),...Cs(n,.78,.06,.3,s,i),G(tt(n+.02,.04,.63,rt("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(tt(.58,.012,.5,rt("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(tt(.5,.012,.38,rt(go,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(ae(.015,.015,.24,rt(go,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(G(tt(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Cs(n,.66,1.51,.05,s,i),G(tt(.7,.1,.42,rt("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=rt("#c5c9d0",{rough:.35,metal:.5});return tn(G(tt(.7,1.92,.68,n,{r:.025}),0,0,0),G(tt(.66,.008,.005,rt("#7c8088"),{r:0}),0,1.25,.34),G(tt(.02,.5,.03,rt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(tt(.02,.4,.03,rt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=rt("#f1efea",{rough:1}),s=tn(G(tt(n+.1,.26,2.1+.04,rt(mo,{rough:.7}),{r:.03}),0,.04,0),G(tt(n+.16,1.02,.1,rt(Ra(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(tt(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(tt(n+.05,.13,2.1*.63,rt(t,{rough:1}),{r:.06}),0,.4,2.1*.17),G(tt(n+.06,.05,.3,rt(Ra(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(tt(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return tn(G(tt(.46,.44,.4,rt(hs,{rough:.6}),{r:.015}),0,.06,0),...Ai(.46,.4,.06,rt(vn),.06,.014),G(tt(.4,.006,.005,rt(mo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=tn(...Ai(n,.45,.1,rt(vn),.06,.015),G(tt(n,.74,.45,rt(qi,{rough:.6}),{r:.015}),0,.1,0),G(ae(.09,.07,.18,rt("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(G(tt(n-.06,.006,.005,rt("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=gs(Math.round(n*1e3)),e=[rt("#3f7d52",{rough:.9}),rt("#4f9462",{rough:.9}),rt("#35694a",{rough:.9})],i=tn(G(ae(.17,.12,.3,rt("#d7d0c4",{rough:.8})),0,0,0),G(ae(.15,.15,.02,rt("#3a2c22",{rough:1})),0,.285,0),G(ae(.015,.02,n*.55,rt("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,c=new he(new nd(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(u)*l*t(),a,Math.sin(u)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new xi({color:"#b9c7dc",roughness:.12,metalness:.9});return tn(G(tt(n,.62,.48,rt(hs,{rough:.6}),{r:.012}),0,.2,0),...Cs(n,.56,.23,.24,2,rt(mo)),G(tt(n+.03,.04,.5,rt(qi,{rough:.25}),{r:.012}),0,.82,0),G(ae(.19,.15,.1,rt(qi,{rough:.2})),0,.86,.02),G(ae(.012,.012,.2,rt(go,{rough:.2,metal:.9}),10),0,.86,-.18),G(tt(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return tn(G(tt(1.7,.56,.78,rt(qi,{rough:.25}),{r:.1}),0,0,0),G(tt(1.5,.02,.58,rt("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(ae(.014,.014,.2,rt(go,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=rt(qi,{rough:.25}),t=G(ae(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=G(ae(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,tn(G(tt(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=la("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...lM(n),i];if(t){const o=ca({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return tn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?ca({pose:n,look:t,shirt:e,pants:i}):tn(la("#2b2e37"),ca({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return tn(G(tt(n,t,.6,rt(qi,{rough:.6}),{r:.015}),0,0,0),...Cs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),rt("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=gs(Math.round(n*100+t*7)),i=rt(hs,{rough:.6}),s=tn(G(tt(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(tt(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(G(tt(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(G(tt(c,h,.2,rt(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,e()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=rt(qi,{rough:.45}),o=rt(hs,{rough:.5}),r=t/2,a=la("#2b2e37");return a.position.z=r-1,tn(G(tt(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(tt(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(tt(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),G(tt(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),G(tt(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(tt(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(tt(.5,.32,.025,rt(vn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[G(ca({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=rt("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return tn(G(tt(n,e-.09,t,rt("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(tt(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),G(tt(n*.7,.04,.16,rt(go,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),G(tt(n+.016,.09,t+.016,rt("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=rt("#d9d4cb",{rough:.9}),a=rt(hs,{rough:.6}),l=new Ne;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(G(tt(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(tt(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=rt(vn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),d=G(tt(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(G(tt(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},Ga=Object.keys(Ep);function cM(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function uM(n){const t=new Ne;for(const e of n){const i=Ep[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=is.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const Zl=n=>n==null?[]:Array.isArray(n)?n:[n],Jl=n=>n.split(".")[1]||"",dM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),hM={s:1,sec:1,min:60,h:3600};function Kh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function fM(n){const t=Xe(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>Zl(p).map(f).filter(Boolean),v=(p,g)=>{const S=p.action??p.service;return typeof S=="string"&&/\.turn_off$/.test(S)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const S=Zl(g.actions??g.action).filter(P=>P&&P.enabled!==!1);for(const P of Zl(g.triggers??g.trigger)){if(!P||P.enabled===!1)continue;const y=P.trigger??P.platform;if(y==="state"&&String(P.to)==="on"||y==="device"&&P.type==="turned_on")for(const L of m(P.entity_id)){const B=S.findIndex(b=>v(b,L));if(B<0)continue;const w=Kh(P.for);let x=null;if(w)x={mode:"for",delay:w};else{const b=S.slice(0,B).filter(k=>k.delay!=null).reduce((k,O)=>k+(Kh(O.delay)??NaN),0);b>0&&(x={mode:"delay",delay:b})}x&&l.set(L,[...l.get(L)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const S=r(g),P=Jl(g),y=(b,k)=>S.find(O=>a(O)===b)||(i[k]?k:null),C={entity:g,autos:l.get(g)||[]},L=y("auto_off_at",`sensor.${P}_auto_off_at`);L&&(C.tplink={at:L,enabled:y("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:y("auto_off_minutes",`number.${P}_turn_off_in`)});const B=S.filter(b=>b.startsWith("number.")&&/timer|countdown/i.test(`${b} ${s[b]?.name||""}`)),w=(b,k)=>{let O=0;for(;O<b.length&&b[O]===k[O];)O++;return O},x=B.sort((b,k)=>w(Jl(k),P)-w(Jl(b),P))[0];x&&(C.countdown=x),(C.tplink||C.countdown||C.autos.length)&&e.set(p.id,C)}return e}function pM(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!dM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],u=Number(l?.state)*(hM[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>e&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=t[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function Tp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function mM(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function jl(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function gM(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await fM(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Xe()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=pM(f,c,Date.now(),o);m&&h.set(d,m)}e?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const ua=128,vM=.024;function _M(){const n=document.createElement("canvas");n.width=n.height=ua;const t=n.getContext("2d"),e=new vs(n);e.colorSpace=an;const i=new vr(new To({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(vM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=Tp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=ua/2;return t.clearRect(0,0,ua,ua),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const Yo=[[2200,new Qt("#ff9438")],[3e3,new Qt("#ffbd7a")],[4200,new Qt("#ffe2c2")],[6500,new Qt("#dfe9ff")]];function xM(n,t=new Qt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<Yo.length-1;i++){const[s,o]=Yo[i],[r,a]=Yo[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(Yo[Yo.length-1][1])}function Pa(n,t=new Qt){return n.color?t.set(n.color):xM(n.temp,t)}const Yi="#23262e";function Le(){return new xi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function vo(n,t){const e=new pp(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function rn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new el(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const yM={ceiling(n,t){const e=n.y??t-.14;return{parts:[G(ae(.012,.012,t-e-.05,rt(Yi),8),0,e+.05,0)],glow:[G(ae(.27,.27,.055,Le(),40),0,e,0)],lights:[vo(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new he(new Ri(.17,32,20),Le());return i.position.set(0,e,0),{parts:[G(ae(.006,.006,t-e-.15,rt(Yi),6),0,e+.15,0),G(ae(.04,.05,.05,rt(Yi,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[vo(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>G(ae(.055,.045,.1,Le(),20),s,e-.05,0));return{parts:[G(tt(.95,.03,.05,rt(Yi,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[vo(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=ae(.14,.19,.3,Le(),32);return{parts:[G(ae(.15,.16,.025,rt(Yi,{rough:.4,metal:.5})),0,0,0),G(ae(.011,.011,1.3,rt(Yi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(t,0,1.28,0)],lights:[rn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[G(ae(.065,.075,.02,rt(Yi,{rough:.4,metal:.5})),0,t,0),G(ae(.01,.01,.18,rt(Yi,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[G(ae(.085,.125,.17,Le(),28),0,t+.18,0)],lights:[rn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(rn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(tt(e,.022,.022,Le(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=rt("#c9a25a",{rough:.28,metal:.85}),s=Le(),o=[G(ae(.008,.008,t-e-.12,i,8),0,e+.12,0),G(ae(.07,.03,.06,i,20),0,t-.06,0),G(new he(new Ri(.075,24,16),i),0,e+.05,0),G(ae(.02,.05,.12,i,16),0,e-.1,0)],r=new he(new fi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,e-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=tt(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,e+.03,0)),o.push(G(ae(.028,.02,.05,i,14),h,e+.03,d));const m=new he(new Ri(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,e+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new he(new id(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[rn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=rt("#b8925a",{rough:.35,metal:.75});return{parts:[G(tt(.07,.16,.02,e,{r:.006}),0,t-.08,.11),G(tt(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[G(ae(.05,.05,.2,Le(),24),0,t-.1,.2)],lights:[rn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),rn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(rn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(tt(e,.045,.04,rt("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[G(tt(e-.02,.014,.012,Le(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=rt("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(tt(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(ae(.008,.008,.05,s,8),h,e-.085,0)),r.push(G(ae(.035,.04,.12,s,18),h,e-.2,0)),a.push(G(ae(.03,.03,.006,Le(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=vo((n.intensity??18)/l,e-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(rn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(tt(i,.02,.07,rt("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[G(tt(i-.02,.008,.05,Le(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(rn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(tt(i,.1,.035,rt("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),G(tt(i,.02,.16,rt("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[G(tt(i-.04,.012,.012,Le(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=rt("#2b2e33",{rough:.55,metal:.35});return{parts:[G(ae(.05,.06,.5,e,20),0,t,0),G(ae(.075,.075,.025,e,24),0,t+.58,0)],glow:[G(ae(.052,.052,.08,Le(),20),0,t+.5,0)],lights:[rn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[G(ae(.065,.065,.012,rt("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[G(ae(.047,.047,.006,Le(),24),0,e-.017,0)],lights:[vo(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=rt("#b8925a",{rough:.3,metal:.8}),s=tt(.02,.02,.14,i,{r:.006});return{parts:[G(tt(.06,.08,.015,i,{r:.006}),0,t-.04,.11),G(s,0,t-.01,.18),G(tt(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[G(tt(e-.04,.006,.03,Le(),{r:.002}),0,t-.021,.255)],lights:[rn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[G(tt(.12,.07,.015,rt("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[G(tt(.09,.012,.01,Le(),{r:.003}),0,t-.026,.118)],lights:[rn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[G(ae(.075,.075,.012,rt("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[G(ae(.055,.055,.014,Le(),24),0,t+.001,0)],lights:[rn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=rt("#1f2125",{rough:.5,metal:.4}),i=ae(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[G(tt(.06,.16,.02,e,{r:.006}),0,t-.08,.11),G(tt(.03,.03,.1,e,{r:.006}),0,t+.02,.16),G(tt(.17,.02,.17,e,{r:.004}),0,t-.3,.27),G(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(tt(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[G(tt(.13,.22,.13,Le(),{r:.01}),0,t-.27,.27)],lights:[rn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=rt("#1d1f24",{rough:.5}),s=[G(ae(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Le(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(G(ae(.004,.004,t-m-.07,i,6),d,m+.07,f)),o.push(G(new he(new Ri(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[rn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new he(new fi(i,.022,12,96),Le());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(ae(.003,.003,t-e,rt("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,e,0)],lights:[rn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=rt("#2a2c30",{rough:.45,metal:.5}),i=new Ne;i.add(G(tt(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(G(tt(.2,.13,.01,Le(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=vo(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(tt(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=rt("#eceef0",{rough:.35}),i=rt("#18191d",{rough:.6}),s=new he(new fi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new he(new fi(.045,.008,8,40),Le());return{parts:[G(tt(.24,.36,.1,e,{r:.03}),0,t-.18,.16),G(tt(.19,.3,.004,i,{r:.02}),0,t-.15,.211),G(s,.17,t-.06,.16),G(tt(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[G(o,0,t+.02,.215)],lights:[rn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return SM(n);const t=rt(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=rt("#1b2633",{rough:.08,metal:.4}),i=rt("#141518",{rough:.8}),s=rt("#b9bdc3",{rough:.3,metal:.85}),o=[G(tt(1.86,.5,4.6,t,{r:.16}),0,.2,0),G(tt(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),G(tt(1.5,.06,2,t,{r:.03}),0,1.11,-.3),G(tt(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),G(tt(1.66,.12,.04,rt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(tt(1.66,.06,.04,rt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=ae(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const h=ae(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,u*1.45))}o.push(G(tt(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=tt(.02,.09,.14,Le(),{r:.01}),a=tt(1.2,.015,.02,Le(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[rn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=rt(n.color||"#d8cbb8",{rough:.95}),o=ae(.014,.014,e+.2,rt("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ne,h=8,d=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(G(tt(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=rt("#e6e4df",{rough:.5}),o=rt("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ne;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=G(tt(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=G(tt(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(tt(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),G(tt(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),G(tt(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=e-.18-d*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[G(tt(.085,.125,.012,rt("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[G(tt(.032,.062,.014,Le(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=rt("#3a3d44",{rough:.6});return{parts:[G(tt(.075,.12,.012,rt("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),G(tt(.03,.028,.004,e,{r:.003}),0,t+.014,.118),G(tt(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[G(tt(.012,.012,.006,Le(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=rt("#9aa0a8",{rough:.35,metal:.7}),s=new Ne;for(let o=0;o<4;o++){const r=G(tt(.62,.012,.13,rt("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ne;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[G(ae(.012,.012,t-e-.12,i,8),0,e+.12,0),G(ae(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[G(new he(new Ri(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Le()),0,e+.04,0)],lights:n.hasLight===!1?[]:[rn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=rt("#1c1e22",{rough:.55}),o=rt("#2c3036",{rough:.45,metal:.3}),r=(v,p,g,S,P)=>{const y=new he(v,p);return y.position.set(g,S,P),y},a=(v,p,g,S=o)=>r(new fi(v,p,6,48),S,0,e,g),l=r(new $n(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ri;const u=v=>Array.from({length:8},(p,g)=>{const S=r(new $n(.0025,.0025,i*2-.01,4),o,0,e,v);return S.rotation.z=g*Math.PI/8,S}),c=r(new $n(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new $n(.035,.035,.008,24),rt("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new Ne;for(let v=0;v<3;v++){const p=new Ne;p.add(G(tt(.12,.075,.006,rt("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=v*Math.PI*2/3,d.add(p)}d.position.set(0,e,.012);const f=v=>G(tt(.022,e-t+.01,.035,s,{r:.008}),v,t+.02,0),m=v=>{const p=r(new $n(.026,.026,.02,20),o,v,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(tt(.38,.035,.2,s,{r:.016}),0,t,-.01),G(ae(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=rt(Yi,{rough:.5,metal:.3}),e=new Ne;for(let i=0;i<3;i++){const s=new Ne;s.add(G(tt(.16,.06,.01,rt("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[G(ae(.16,.18,.03,t,24),0,0,0),G(ae(.015,.015,.97,t,8),0,.03,0),G(ae(.07,.07,.12,t,20),0,1,0),G(new he(new fi(.2,.008,6,40),t),0,1.05,.09),e],glow:[G(tt(.02,.02,.01,Le()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new xi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new ol;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(tt(e+.03,e*.58,.04,rt("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[G(tt(.3,.02,.18,rt("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),G(tt(.06,.03,.03,rt("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[G(tt(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[rn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[G(tt(e,.065,.12,rt("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),G(tt(e-.04,.045,.004,rt("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[G(tt(.05,.008,.004,Le(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=rt("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(ae(.11,.12,.02,e,20),0,0,0),G(ae(.012,.012,t-.1,e,8),0,.02,0)],G(tt(.14,.2,.13,e,{r:.015}),0,t-.1,0),G(ae(.045,.045,.006,rt("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),G(ae(.018,.018,.006,rt("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[G(tt(.012,.012,.004,Le()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Zh(n,"#9cc8ff")},fridge(){const n=rt("#c5c9d0",{rough:.35,metal:.5}),t=rt("#70747c",{metal:.7,rough:.3});return{parts:[G(tt(.7,1.92,.68,n,{r:.025}),0,0,0),G(tt(.66,.008,.005,rt("#7c8088"),{r:0}),0,1.25,.34),G(tt(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),G(tt(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[G(tt(.06,.02,.006,Le(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Zh(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[G(tt(.07,.05,.025,rt("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[G(tt(.012,.012,.004,Le(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},bike(){const n=rt("#2b3038",{rough:.35,metal:.6}),t=rt("#15171b",{rough:.8}),e=rt("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,B,w=.022,x=n)=>{const b=new q(0,L[0],L[1]),k=new q(0,B[0],B[1]),O=new he(new $n(w,w,b.distanceTo(k),12),x);return O.position.copy(b).add(k).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new q(0,1,0),k.clone().sub(b).normalize()),O},a=L=>{const B=[],w=new he(new fi(i,.03,10,48),t),x=new he(new fi(i-.035,.011,8,48),e);for(const k of[w,x])k.rotation.y=Math.PI/2,k.position.set(0,s,L),B.push(k);for(let k=0;k<8;k++){const O=new he(new $n(.003,.003,(i-.04)*2,4),e);O.rotation.x=k*Math.PI/8,O.position.set(0,s,L),B.push(O)}const b=new he(new $n(.03,.03,.1,16),e);return b.rotation.z=Math.PI/2,b.position.set(0,s,L),B.push(b),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new he(new $n(.075,.075,.07,24),rt("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new he(new $n(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const v=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(v)*.06,-Math.cos(v)*.06],S=new he(new Hn(.09,.4,.085),rt("#1d2026",{rough:.45}));S.rotation.x=v,S.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const P=new he(new Hn(.094,.16,.012),Le());P.rotation.x=v,P.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const y=G(tt(.15,.05,.26,t,{r:.02}),0,.93,-.28),C=new he(new $n(.014,.014,.62,12),t);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,S,y,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[G(tt(t,t,t,rt("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[G(tt(.03,.03,.006,Le()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Zh(n,t){const o=rt("#eef0f2",{rough:.45}),r=rt("#b9bec7",{rough:.25,metal:.8}),a=rt("#2a2e36",{rough:.5}),l=new Ne,u=new xi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=G(new he(new ed(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=G(tt(.025,.1,.01,rt("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ne;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new he(new fi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(tt(.6,.85,.6,o,{r:.03}),0,0,0),G(tt(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(ae(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(tt(.03,.012,.006,Le(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Ko=null;function MM(){if(Ko)return Ko;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),Ko=new vs(n),Ko.userData.shared=!0,Ko}const Jh=new Qt,jh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class bM{constructor(t,e){this.cfg=t,this.id=t.id;const i=yM[t.type](t,e);this.group=new Ne,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=is.degToRad(t.rot||0),this.model=new Ne,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new vr(new To({map:MM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],jh[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,jh[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new he(new Hn(s,o,r),new li),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Qt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,Pa(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=_M(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const i of this.lights)i.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Jh.set("#5b6b93")),s.color.copy(Jh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function SM(n){const t=rt(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=rt("#141c26",{rough:.06,metal:.45}),i=rt("#121316",{rough:.85}),s=rt("#2a2c31",{rough:.6}),o=rt("#c3c7cd",{rough:.28,metal:.85}),r=[G(tt(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(tt(1.94,.62,4.74,t,{r:.12}),0,.42,0),G(tt(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),G(tt(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),G(tt(1.86,.05,1.55,t,{r:.03}),0,1,1.55),G(tt(1.86,.08,.05,rt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(tt(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(tt(1.8,.07,.04,rt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(tt(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(tt(.1,.08,.22,t,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=ae(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,u*.86,.4,c*1.5));const d=ae(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(tt(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=tt(.02,.09,.14,Le(),{r:.01}),l=tt(1.4,.015,.02,Le(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[rn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Qh=new _i,da=new q;class Ap extends Pg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new De(t,3)),this.setAttribute("uv",new De(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new fu(e,6,1);return this.setAttribute("instanceStart",new Ii(i,3,0)),this.setAttribute("instanceEnd",new Ii(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new fu(e,6,1);return this.setAttribute("instanceColorStart",new Ii(i,3,0)),this.setAttribute("instanceColorEnd",new Ii(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new gg(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Qh.setFromBufferAttribute(e),this.boundingBox.union(Qh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)da.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(da)),da.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(da));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Yt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new le},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:ks.merge([Yt.common,Yt.fog,Yt.line]),vertexShader:`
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
		`};class Cp extends gn{constructor(t){super({type:"LineMaterial",uniforms:ks.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Ql=new Ke,tf=new q,ef=new q,bn=new Ke,Sn=new Ke,Ei=new Ke,tc=new q,ec=new Ze,wn=new kg,nf=new q,ha=new _i,fa=new Po,Ti=new Ke;let Pi,Us;function sf(n,t,e){return Ti.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Ti.multiplyScalar(1/Ti.w),Ti.x=Us/e.width,Ti.y=Us/e.height,Ti.applyMatrix4(n.projectionMatrixInverse),Ti.multiplyScalar(1/Ti.w),Math.abs(Math.max(Ti.x,Ti.y))}function wM(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(o,a),wn.applyMatrix4(e);const u=new q,c=new q;Pi.distanceSqToSegment(wn.start,wn.end,c,u),c.distanceTo(u)<Us*.5&&t.push({point:c,pointOnLine:u,distance:Pi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function EM(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Pi.at(1,Ei),Ei.w=1,Ei.applyMatrix4(t.matrixWorldInverse),Ei.applyMatrix4(i),Ei.multiplyScalar(1/Ei.w),Ei.x*=o.x/2,Ei.y*=o.y/2,Ei.z=0,tc.copy(Ei),ec.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(bn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(u,d),bn.w=1,Sn.w=1,bn.applyMatrix4(ec),Sn.applyMatrix4(ec),bn.z>h&&Sn.z>h)continue;if(bn.z>h){const P=bn.z-Sn.z,y=(bn.z-h)/P;bn.lerp(Sn,y)}else if(Sn.z>h){const P=Sn.z-bn.z,y=(Sn.z-h)/P;Sn.lerp(bn,y)}bn.applyMatrix4(i),Sn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),Sn.multiplyScalar(1/Sn.w),bn.x*=o.x/2,bn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,wn.start.copy(bn),wn.start.z=0,wn.end.copy(Sn),wn.end.z=0;const v=wn.closestPointToPointParameter(tc,!0);wn.at(v,nf);const p=is.lerp(bn.z,Sn.z,v),g=p>=-1&&p<=1,S=tc.distanceTo(nf)<Us*.5;if(g&&S){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(u,d),wn.start.applyMatrix4(r),wn.end.applyMatrix4(r);const P=new q,y=new q;Pi.distanceSqToSegment(wn.start,wn.end,y,P),e.push({point:y,pointOnLine:P,distance:Pi.origin.distanceTo(y),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class of extends he{constructor(t=new Ap,e=new Cp({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)tf.fromBufferAttribute(e,r),ef.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+tf.distanceTo(ef);const o=new fu(s,2,1);return t.setAttribute("instanceDistanceStart",new Ii(o,1,0)),t.setAttribute("instanceDistanceEnd",new Ii(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Pi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Us=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),fa.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Us*.5;else{const h=Math.max(s.near,fa.distanceToPoint(Pi.origin));u=sf(s,h,l.resolution)}if(fa.radius+=u,Pi.intersectsSphere(fa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ha.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Us*.5;else{const h=Math.max(s.near,ha.distanceToPoint(Pi.origin));c=sf(s,h,l.resolution)}ha.expandByScalar(c),Pi.intersectsBox(ha)!==!1&&(i?wM(this,e):EM(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Ql),this.material.uniforms.resolution.value.set(Ql.z,Ql.w))}}const kn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},nc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},TM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Rp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},pa=72,AM=2.5,rf=.02;class CM{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Rp[t.wall];const e=new Ne;e.position.z=.1+.105;const i=rt("#f3f4f6",{rough:.35});this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=tt(.8,.012,.075,rt("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ne,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new vs(this.canvas),this.tex.colorSpace=an;const s=rt("#fbfbfc",{rough:.18}),o=rt("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(tt(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new he(new Fi(.1,.0375),new li({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(G(tt(.94,.29,.21,i,{r:.05}),0,-.145,0),G(tt(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(tt(.82,.03,.09,rt("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(tt(.94,.006,.012,rt("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(tt(.115,.05,.004,rt("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(tt(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new el(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new Ap;if(l.setPositions(new Float32Array(pa*6)),l.setColors(new Float32Array(pa*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(hu),this.flowCol.setUsage(hu),this.flow=new of(l,new Cp({linewidth:2.4,vertexColors:!0,blending:Ia,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=rf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ne;c.rotation.y=u*Math.PI/2;const h=new of(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=rf-(t.y+this.flow.position.y),this.seeds=Array.from({length:pa},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new he(new Hn(1.2,.6,.6),new li),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Qt(kn.cool),this.goalColor=this.color.clone(),this.speed=nc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=rt("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(G(tt(.64,.035,.64,s,{r:.012}),0,-.035,0),G(tt(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(tt(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=tt(.46,.006,.05,r,{r:.004}),u=new Ne;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(G(tt(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(tt(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(G(tt(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(G(tt(.52,1.76,.3,i,{r:.05}),0,0,0),G(tt(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(tt(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(tt(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Qt(kn[t.mode]||kn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(kn[t.mode]||kn.cool),this.speed=nc[t.fan]??nc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:TM[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=is.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=is.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=AM*h,v=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,S=Math.max(0,this.floorY-g);d[f]=c.u*(v+S*.5)+p,d[f+1]=g+S,d[f+2]=o*m+S*.6};for(let c=0;c<pa;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,c*6),u(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class RM{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Rp[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new vs(this.canvas),this.tex.colorSpace=an;const e=new Ne;e.position.z=.11,this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(G(tt(.11,.14,.022,rt("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new he(new Fi(.084,.105),new li({map:this.tex,toneMapped:!1})),0,.008,.0125),G(tt(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new el(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new he(new Hn(.45,.45,.4),new li),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Qt(kn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Qt(kn[t.mode]||kn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(kn[t.mode]||kn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const PM=n=>n.type==="thermostat"?new RM(n):new CM(n),Va=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Ln=.04,LM=1/0,DM=.45,af=.6;function lf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const u=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[u+h];for(let h=0;h<t;h++)r[u+h]=c/s,h+i+1<t&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<t;l++){let u=0;for(let c=0;c<=i&&c<e;c++)u+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=u/s,c+i+1<e&&(u+=r[(c+i+1)*t+l]),c-i>=0&&(u-=r[(c-i)*t+l])}}return o}const cf=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function IM(n,t,e){const i=new Ne,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,u=Math.max(1,Math.ceil((a-o)/Ln)),c=Math.max(1,Math.ceil((l-r)/Ln)),h=n.roomParts.filter(C=>C.level===e.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const L=d.indexOf(C.id),B=Math.max(0,Math.floor((C.x-o)/Ln)),w=Math.min(u,Math.ceil((C.x+C.w-o)/Ln)),x=Math.max(0,Math.floor((C.z-r)/Ln)),b=Math.min(c,Math.ceil((C.z+C.d-r)/Ln));for(let k=x;k<b;k++)f.fill(L,k*u+B,k*u+w)}const m=new Set(t.flatMap(C=>C.members)),v=n.lights.filter(C=>C.level===e.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!v.length)return{group:i,meshes:s};const p=v.map(C=>d.indexOf(C.room)),g=d.map((C,L)=>v.map((B,w)=>w).filter(B=>p[B]===L)),S=new Int16Array(u*c).fill(-1),P=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const L=r+(C+.5)*Ln;for(let B=0;B<u;B++){const w=f[C*u+B];if(w<0)continue;const x=o+(B+.5)*Ln;let b=1/0,k=-1;for(const O of g[w]){const $=x-v[O].pos[0],V=L-v[O].pos[1],R=$*$+V*V;R<b&&(b=R,k=O)}S[C*u+B]=k,P[C*u+B]=Math.sqrt(b)}}const y=Math.max(1,Math.round(DM/Ln));return t.forEach((C,L)=>{const B=new Set(v.map((K,nt)=>C.members.includes(K.id)?nt:-1).filter(K=>K>=0));if(!B.size)return;const w=new Set([...B].map(K=>d.indexOf(v[K].room)));let x=0;const b=[...B];for(let K=0;K<b.length;K++)for(let nt=K+1;nt<b.length;nt++)x=Math.max(x,Math.hypot(v[b[K]].pos[0]-v[b[nt]].pos[0],v[b[K]].pos[1]-v[b[nt]].pos[1]));const k=Math.max(af+.3,Math.min(LM,1.05*x/2)),O=new Float32Array(u*c);for(let K=0;K<u*c;K++)B.has(S[K])&&P[K]<k&&w.has(f[K])&&(O[K]=1);for(const K of B){const[nt,St]=v[K].pos,Zt=Math.ceil(af/Ln),Lt=Math.round((nt-o)/Ln),te=Math.round((St-r)/Ln);for(let Oe=Math.max(0,te-Zt);Oe<Math.min(c,te+Zt+1);Oe++)for(let fe=Math.max(0,Lt-Zt);fe<Math.min(u,Lt+Zt+1);fe++)(fe-Lt)**2+(Oe-te)**2<=Zt*Zt&&w.has(f[Oe*u+fe])&&(O[Oe*u+fe]=1)}const $=new Float32Array(u*c);for(let K=0;K<u*c;K++)w.has(f[K])&&($[K]=1);const V=lf(O,u,c,y),R=lf($,u,c,y),F=new Float32Array(u*c);for(let K=0;K<u*c;K++)F[K]=$[K]&&R[K]>.001?V[K]/R[K]:0;const M=document.createElement("canvas");M.width=u,M.height=c;const U=M.getContext("2d"),A=U.createImageData(u,c),N=new Qt(C.color||Va[L%Va.length]),[I,et,at]=[N.r*255,N.g*255,N.b*255];for(let K=0;K<u*c;K++){const nt=F[K],St=cf(.4,.5,nt),Zt=St*(1-cf(.5,.62,nt)),Lt=St*.32+Zt*.68;A.data[K*4]=I,A.data[K*4+1]=et,A.data[K*4+2]=at,A.data[K*4+3]=Math.round(Lt*255)}U.putImageData(A,0,0);const ft=new vs(M);ft.colorSpace=an;const At=new he(new Fi(u*Ln,c*Ln),new li({map:ft,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));At.rotation.x=-Math.PI/2,At.position.set(o+u*Ln/2,.008+(t.length-L)*.002,r+c*Ln/2),At.renderOrder=2+t.length-L;const Xt=new Uint8Array(u*c);for(let K=0;K<u*c;K++)Xt[K]=F[K]>.45?1:0;At.userData={kind:"zone",id:C.id,level:0,goal:0,mask:Xt,W:u,H:c},i.add(At),s.set(C.id,At)}),{group:i,meshes:s}}const UM=4;function NM(){const n=new xi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new he(new td(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new he(new Ri(.12,20,14),n);e.position.y=1.08+.12;const i=new Ne;i.add(t,e);const s=new he(new sd(.22,.3,40),new li({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ri}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ne;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function OM(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=NM();t(l.level)?.add(u.g),e.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new q,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,S)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(S.pos[0]-c.pos[0],S.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=is.degToRad(p.rot||0),!0}l.lying=!1;const d=is.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let v=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),S=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),P=Math.hypot(g-f,S-m);(!v||P<v.d)&&(v={d:P,cx:g,cz:S})}return v&&(f=v.cx,m=v.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,u){const c=e.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of e.values()){const h=1-Math.exp(-l*UM);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const Pp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],FM=n=>Pp.some(t=>n[t]),kM=n=>n.userData?.live===!0;function Lp(n){return!kM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function BM(n){return Lp(n)?["bake",n.type,...Pp.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function ic(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Ze;for(const d of o){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const v=m.index?m.toNonIndexed():m.clone();l.push(v),v.attributes.normal||v.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),v.applyMatrix4(u);const p=u.determinant()<0,g=v.attributes.position.count,S=[].concat(d.material),P=Array.isArray(d.material)&&v.groups.length?v.groups:[{start:0,count:g,materialIndex:0}];let y=!1;for(const C of P){const L=S[C.materialIndex];if(!L)continue;const B=Math.min(C.count,g-C.start);if(B<=0)continue;const w=`${BM(L)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(w)||x.set(w,{mat:L,bake:Lp(L),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(w).parts.push({g:v,start:C.start,count:B,color:L.color,vc:L.vertexColors,flip:p}),y=!0}y&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const v=m.parts.reduce((x,b)=>x+b.count,0),p=FM(m.mat),g=new Float32Array(v*3),S=new Float32Array(v*3),P=p?new Float32Array(v*2):null,y=m.bake?new Float32Array(v*3):null;let C=0;for(const x of m.parts){const b=x.g.attributes.position,k=x.g.attributes.normal,O=x.g.attributes.uv,$=x.g.attributes.color;for(let V=0;V<x.count;V++){let R=x.start+V;if(x.flip){const M=V%3;M&&(R+=M===1?1:-1)}const F=C+V;if(g[F*3]=b.getX(R),g[F*3+1]=b.getY(R),g[F*3+2]=b.getZ(R),S[F*3]=k.getX(R),S[F*3+1]=k.getY(R),S[F*3+2]=k.getZ(R),P&&(P[F*2]=O?O.getX(R):0,P[F*2+1]=O?O.getY(R):0),y){let M=x.color.r,U=x.color.g,A=x.color.b;x.vc&&$&&(M*=$.getX(R),U*=$.getY(R),A*=$.getZ(R)),y[F*3]=M,y[F*3+1]=U,y[F*3+2]=A}}C+=x.count}const L=new on;L.setAttribute("position",new zn(g,3)),L.setAttribute("normal",new zn(S,3)),P&&L.setAttribute("uv",new zn(P,2)),y&&L.setAttribute("color",new zn(y,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let B=m.mat;m.bake&&(B=m.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),h.push(B));const w=new he(L,B);w.castShadow=m.cast,w.receiveShadow=m.recv,w.renderOrder=m.order,w.layers.mask=m.layers,w.userData.batched=!0,m.mat.colorWrite===!1&&(w.userData.blocker=!0),w.matrixAutoUpdate=!1,d.add(w),c.push(w)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const sc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,zM=`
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
}`,HM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,GM=`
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
}`,ma=(n,t,e={})=>new An(Math.max(1,n),Math.max(1,t),{type:Un,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...e});class VM{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=ma(4,4,{depthBuffer:!0,samples:o}),this.sceneB=ma(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:ma(4,4),b:ma(4,4)})),this.down=new gn({uniforms:{tex:{value:null},texel:{value:new le},threshold:{value:i},knee:{value:s}},vertexShader:sc,fragmentShader:zM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new gn({uniforms:{tex:{value:null},dir:{value:new le}},vertexShader:sc,fragmentShader:HM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new gn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:sc,fragmentShader:GM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new rl(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let vu=null;const _u={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},uf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function WM(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(uf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,u=a+uf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function $M({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(vu)return;vu={lightCull:n,oneTapLampShadows:t};const e=Ee;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=WM(i,r,a,l);u?(i=u,_u[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,_u.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const XM=()=>vu,xu="house3d.quality",qM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function YM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function KM(){try{const n=localStorage.getItem(xu);return n==="low"||n==="high"?n:null}catch{return null}}function ZM(n){try{n==="low"||n==="high"?localStorage.setItem(xu,n):localStorage.removeItem(xu)}catch{}}function JM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&ZM(n==="auto"?null:n);const t=YM(),e=KM();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:qM.test(t)||i,source:"auto",gpu:t}}const ts=JM();console.info(`[house3d] quality: ${ts.low?"low":"high"} (${ts.source}; GPU: ${ts.gpu||"unknown"})`);const Dp="house3d:layout",cd="house3d.gfx",Ip=n=>{try{return localStorage.getItem(n)}catch{return null}},ud=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function Up(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=Ip(Dp);return t==="split"||t==="stack"?t:null}function jM(n){ud(Dp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Np={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Op={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},QM=ts.low?{...Np}:{...Op},yu={low:{...Np},full:{...Op}};function dd(){try{return JSON.parse(Ip(cd)||"{}")||{}}catch{return{}}}const Qn=()=>({...QM,...dd()});function Mu(n){return ud(cd,JSON.stringify({...dd(),...n})),Qn()}function tb(){return ud(cd,null),Qn()}const Fp=()=>Object.keys(dd()).length>0;function Wa(){document.documentElement.classList.toggle("lowpower",!!Qn().flatUI)}const eb="#0a0e1a",On=is.degToRad,ga=is.clamp,nb=6,ib=89,sb=.3,ob=1.2,va=1,rb=.35;function kp(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=eb,renderer:d=null,graphics:f=null}){const m={...Qn(),...f};$M({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const v=XM(),p=d||new Oy({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,S=(D,Y,ot={})=>n.addEventListener(D,Y,{...ot,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=Ja,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=ir,p.shadowMap.autoUpdate=!1;const P=new ig;P.background=new Qt(h);const y=new qn(24,1,.5,120),{minX:C,minZ:L,maxX:B,maxZ:w}=t.bounds,x=new q((C+B)/2,0,(L+w)/2),b=Math.max(B-C,w-L),k=new Map(t.levels.map(D=>[D.id,D]));let O=k.get(c)||t.levels[0];const $=t.camera.azimuth,V=t.camera.elevation,R=[];let F=null,M=3,U=!1;const A=new Map,N=new Map;let I=null;const et=.15;for(const D of t.levels){const Y=new Ne;Y.position.y=D.elevation;const ot=aM(t,D),ct=uM(t.furniture.filter(_t=>_t.level===D.id));Y.add(ot.group,ct),P.add(Y),A.set(D.id,{group:Y,house:ot}),m.batch&&(R.push(ic(ot.group,{isScope:_t=>_t.parent===ot.group&&_t.isGroup})),R.push(ic(ct)))}const at=R.flatMap(D=>D.made.filter(Y=>Y.userData.blocker));for(const D of at)D.visible=!1;const ft=new Map,At=OM(t,D=>A.get(D)?.group),Xt=[],K=[];for(const D of t.lights){const Y=new bM(D,k.get(D.level).wallHeight);ft.set(D.id,Y),A.get(D.level).group.add(Y.group);for(const ot of Y.lights)ot.userData.canShadow&&(ot.shadow.autoUpdate=!1,Xt.push(ot.shadow),K.push(ot))}const nt=[...ft.values()].filter(D=>D.movie);ol.onReady=()=>qe(2);const St={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Zt=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),Lt=()=>m.lampShadows?Math.max(0,Math.min(Zt,m.lampShadowCap??Zt)):0,te=D=>D.lights.some(Y=>Y.intensity>0);function Oe(D){if(m.shadowMix!==!1)return null;if(F?.castShadow)return"SpotLight";for(const Y of D){const ot=Y.lights.find(ct=>ct.userData.canShadow);if(ot)return ot.type}return null}const fe=(D,Y)=>D.lights.some(ot=>ot.userData.canShadow&&(!Y||ot.type===Y));let we=null;const He=(D,Y)=>D.lights.find(ot=>ot.userData.canShadow&&(!Y||ot.type===Y))?.type;function xe(D=!1){const Y=[...ft.values()].filter(qt=>qt.cfg.level===O.id).sort((qt,Ht)=>(m.lightBudget?te(Ht)-te(qt):0)||(St[qt.cfg.type]??9)-(St[Ht.cfg.type]??9)),ot=Oe(Y);if(D&&we&&we.level===O.id&&we.only===ot){const qt={...we.counts},Ht=new Set,Jt=new Set,ye=Ce=>{const bi=He(Ce,ot);bi&&qt[bi]>0&&!Ht.has(Ce)&&(Ht.add(Ce),qt[bi]--,Jt.add(Ce.cfg.room))};for(const Ce of Y)Jt.has(Ce.cfg.room)||ye(Ce);for(const Ce of Y)ye(Ce);for(const Ce of ft.values()){const bi=Ht.has(Ce);for(const hl of Ce.lights)hl.userData.canShadow&&(hl.castShadow=bi&&(!ot||hl.type===ot))}return}const ct=[],_t=new Set;for(const qt of Y){if(ct.length>=Lt())break;fe(qt,ot)&&!_t.has(qt.cfg.room)&&(ct.push(qt),_t.add(qt.cfg.room))}for(const qt of Y){if(ct.length>=Lt())break;fe(qt,ot)&&!ct.includes(qt)&&ct.push(qt)}for(const qt of ft.values()){const Ht=ct.includes(qt);for(const Jt of qt.lights)Jt.userData.canShadow&&(Jt.castShadow=Ht&&(!ot||Jt.type===ot))}const jt={PointLight:0,SpotLight:0};for(const qt of ct){const Ht=He(qt,ot);Ht in jt&&jt[Ht]++}we={level:O.id,only:ot,counts:jt}}const _e=new Map;for(const D of t.acs){const Y=PM(D);_e.set(D.id,Y),A.get(D.level).group.add(Y.group)}if(m.batch){const D=Y=>Y.userData?.anim===!0;for(const Y of[...ft.values(),..._e.values()])R.push(ic(Y.group,{isScope:D}))}let Ae=[];function cn(){for(const[D,{group:Y}]of A)Y.visible=k.get(D).elevation<=O.elevation;for(const D of[...ft.values(),..._e.values()])D.group.visible=D.cfg.level===O.id;Ae=[...[...ft.values()].filter(D=>D.group.visible).map(D=>D.hit),...[..._e.values()].filter(D=>D.group.visible).map(D=>D.hit),...A.get(O.id).house.floors],xe(),Q.target.position.set(x.x,O.elevation,x.z),I?.(),M=3}function Ge(D){const Y=On($),ot=Math.sin(Y)*3.2+1.5,ct=Math.cos(Y)*3.2-1.5,_t=On(D-$),jt=Math.cos(_t),qt=Math.sin(_t);Q.position.set(x.x+ot*jt+ct*qt,O.elevation+10,x.z+ct*jt-ot*qt)}const Je=new Tg(9348863,724503,.42);P.add(Je);const Q=new ch(11124991,.6);Q.castShadow=!1,Q.shadow.mapSize.set(2048,2048);const Qe=Q.shadow.camera;Qe.left=Qe.bottom=-b*.85,Qe.right=Qe.top=b*.85,Qe.near=1,Qe.far=30,cn(),Q.shadow.bias=-8e-4,Q.shadow.normalBias=.04,Q.shadow.radius=4,P.add(Q,Q.target);const Re=On(t.north||0),X=new q(Math.sin(Re),0,-Math.cos(Re)),T=new q(Math.cos(Re),0,Math.sin(Re)),st=new ch(16771010,0);st.castShadow=!0,F=st,st.shadow.mapSize.setScalar(m.sunDetail),Object.assign(st.shadow.camera,{left:-b*.85,bottom:-b*.85,right:b*.85,top:b*.85,near:1,far:40}),st.shadow.bias=-8e-4,st.shadow.normalBias=.04,st.shadow.radius=3,P.add(st,st.target);const lt=new Map;for(const D of t.openings){if(D.type!=="window")continue;const Y=D.from[1]===D.to[1],ot=Math.abs(Y?D.to[0]-D.from[0]:D.to[1]-D.from[1]),ct=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],_t=(jt,qt)=>t.roomParts.find(Ht=>Ht.level===D.level&&jt>Ht.x&&jt<Ht.x+Ht.w&&qt>Ht.z&&qt<Ht.z+Ht.d);for(const jt of[1,-1]){const qt=Y?0:jt,Ht=Y?jt:0,Jt=_t(ct[0]-qt*.15,ct[1]-Ht*.15);!Jt||_t(ct[0]+qt*.15,ct[1]+Ht*.15)||(lt.has(Jt.id)||lt.set(Jt.id,[]),lt.get(Jt.id).push({nx:qt,nz:Ht,area:ot*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:ct,len:ot,sill:D.sill??.85,head:D.head??2.1}))}}const pt=[];for(const[D,Y]of lt){const ot=t.roomParts.filter(ye=>ye.id===D),ct=Math.min(...ot.map(ye=>ye.x)),_t=Math.max(...ot.map(ye=>ye.x+ye.w)),jt=Math.min(...ot.map(ye=>ye.z)),qt=Math.max(...ot.map(ye=>ye.z+ye.d)),Ht=k.get(ot[0].level),Jt=new el(16773596,0,Math.max(_t-ct,qt-jt)*1.3,1.4);Jt.position.set((ct+_t)/2,Ht.elevation+Ht.wallHeight*.75,(jt+qt)/2),P.add(Jt),pt.push({light:Jt,wins:Y,level:Ht.id})}const Dt=[];for(const D of lt.values())for(const Y of D){const ot=k.get(Y.level),ct=ot.elevation+(Y.sill+Y.head)/2,_t=new pp(14674687,0,7,1.05,1,1.6);_t.position.set(Y.mid[0]+Y.nx*.25,ct,Y.mid[1]+Y.nz*.25),_t.target.position.set(Y.mid[0]-Y.nx*2.4,ot.elevation,Y.mid[1]-Y.nz*2.4),_t.castShadow=!1,_t.visible=m.windowLight,P.add(_t,_t.target),Dt.push({beam:_t,w:Y,level:ot.id})}const Bt=(D,Y=null)=>{const ot=document.createElement("canvas");ot.width=ot.height=128;const ct=ot.getContext("2d");if(Y)ct.fillStyle="rgba(10,14,24,.75)",ct.beginPath(),ct.arc(64,64,46,0,Math.PI*2),ct.fill(),ct.fillStyle=D,ct.font="bold 64px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText(Y,64,68);else{const jt=ct.createRadialGradient(64,64,0,64,64,64);jt.addColorStop(0,D),jt.addColorStop(.25,D),jt.addColorStop(1,"rgba(255,200,120,0)"),ct.fillStyle=jt,ct.fillRect(0,0,128,128)}const _t=new vs(ot);return _t.colorSpace=an,_t},ht=new vr(new To({map:Bt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));ht.scale.setScalar(b*.16),ht.visible=!1,P.add(ht);const mt=new vr(new To({map:Bt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));mt.scale.setScalar(.9),P.add(mt);const It=zy(P,{center:x,span:b,bounds:t.bounds,low:!!m.batch});let re=.42,Gt=0,Ft=null;function oe(){const D=new q(x.x,O.elevation,x.z);mt.position.copy(D).addScaledVector(X,b*.5+.45).setY(O.elevation+.35);const Y=Ft?On(Ft.elevation):-1,ot=Math.max(0,Math.sin(Y)),ct=Math.min(1,Math.max(0,Ft?Ft.elevation/25:0)),_t=Ft?On(Ft.azimuth):0,jt=X.clone().multiplyScalar(Math.cos(_t)).addScaledVector(T,Math.sin(_t)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();st.position.copy(D).addScaledVector(jt,18),st.target.position.copy(D);const qt=It.overcast;st.intensity=(ot>0?.6+2.6*ct:0)*(1-.7*qt);for(const Ht of pt){let Jt=0,ye=0;for(const Ce of Ht.wins)Jt+=Ce.area,ye+=Ce.area*Math.max(0,Ce.nx*jt.x+Ce.nz*jt.z);Ht.light.intensity=ot>0&&Ht.level===O.id?ct*(.2*Jt+.8*ye*(1-.8*qt)):0,Ht.light.color.set("#dfe9ff").lerp(new Qt("#ffe2b8"),Math.min(1,ye/Math.max(Jt,.01)))}st.color.set("#ff9a52").lerp(new Qt("#fff3dc"),ct),Q.intensity=.6*(1-ct),re=.42+.3*ct-.08*qt*ct,Je.intensity=re;for(const{beam:Ht,w:Jt,level:ye}of Dt){const Ce=Math.max(0,Jt.nx*jt.x+Jt.nz*jt.z)*Math.cos(Y);Ht.intensity=ot>0&&ye===O.id?ct*Jt.area*(2.2+9*Ce*(1-.85*qt)):0,Ht.color.set("#dfeaff").lerp(new Qt("#ffd7a0"),Math.min(1,Ce*1.5))}for(const Ht of A.values()){const Jt=Ht.house.glass;Jt&&(Jt.emissive.set("#3d5fae").lerp(new Qt("#e6f0ff"),ct),Jt.emissiveIntensity=.5+1.1*ct,Jt.opacity=.22+.25*ct)}Je.color.set("#8ea6ff").lerp(new Qt("#bcd4ff"),ct).lerp(new Qt("#b9bfca"),.6*qt*ct),ht.visible=ot>0&&qt<.7,It.place(O,ct),ht.position.copy(D).addScaledVector(jt,b*1.15),ht.material.color.set("#ffb36b").lerp(new Qt("#ffffff"),ct)}oe(),I=oe;let ue=null,ne=null;function it(){if(ne){for(const D of ne.passes)D.dispose?.();ne.dispose(),ue?.dispose(),ne=null,ue=null}}function Vt(){ne||(ue=new An(4,4,{type:Un,samples:4}),ne=new qy(p,ue),ne.addPass(new Yy(P,y)),ne.addPass(new Co(new le(4,4),.34,.5,1)),ne.addPass(new Zy),ne.setPixelRatio(p.getPixelRatio()),bt&&yt&&ne.setSize(bt,yt))}let ut=null;const Nt=new le;function Wt(){ut||(ut=new VM(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(Nt),ut.setSize(Nt.x,Nt.y))}const gt={PointLight:3,SpotLight:2},ie=4,ee=8,Ie={PointLight:0,SpotLight:0},Fe=new Set(Dt.map(D=>D.beam));let un=null,Cn=!1,ki="";const _s=D=>{for(let Y=D.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function Gs(){if(un||(un=[],P.traverse(D=>{(D.isPointLight||D.isSpotLight)&&un.push(D)})),!m.lightBudget){if(Cn){for(const D of un)D.visible=Fe.has(D)?m.windowLight:!0;Cn=!1}return}if(Cn=!0,m.shadowMix===!1&&F){const D=!!m.sunShadows&&F.intensity>0;F.castShadow!==D&&(F.castShadow=D,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const D=[...ft.values()].filter(Y=>Y.cfg.level===O.id&&te(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!F?.castShadow}`;if(D!==ki){ki=D;const Y=new Map(K.map(ct=>[ct,ct.castShadow]));xe(!0);let ot=!1;for(const[ct,_t]of Y)ct.castShadow!==_t&&(ct.shadow.needsUpdate=!0,ot=!0);ot&&(p.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Y=[],ot=[];for(const _t of un)if(_t.type===D){if(Fe.has(_t)&&!m.windowLight){_t.visible=!1;continue}_s(_t)&&(_t.intensity>0||_t.castShadow?Y:ot).push(_t)}Y.length>Ie[D]&&(Ie[D]=Math.min(ee,Math.max(gt[D],Math.ceil(Y.length/ie)*ie))),Ie[D]=Math.max(Ie[D],gt[D]),Y.sort((_t,jt)=>jt.castShadow-_t.castShadow||jt.intensity-_t.intensity);let ct=Ie[D];for(const _t of Y)_t.visible=ct>0,ct--;for(const _t of ot)_t.visible=ct>0,ct--}}let Gn=null,xs=[];const Bi={calls:0,tris:0},yi=p.getContext();let ei=0,Mi=0,zi=null;function Hi(){P.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,M=3}function ss(D){if(D<ei)return;ei=D+2e3;const Y=yi.getError();for(let ot=0;ot<8&&yi.getError()!==yi.NO_ERROR;ot++);if(Y!==yi.INVALID_OPERATION&&Y!==yi.OUT_OF_MEMORY){Mi=0;return}Mi++,Mi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&ne&&it(),Hi()):Mi===4&&m.lampShadows&&(zi=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${zi}`),m.lampShadows=!1,ki="",xe(),Hi())}const ys=D=>{const Y=Gn?performance.now():0;Gn&&xs.push(Y),Gn&&p.info.reset(),Vn(D),ss(performance.now()),Gn&&(Gn.push(performance.now()-Y),Bi.calls=p.info.render.calls,Bi.tris=p.info.render.triangles)},Vn=D=>{Gs();const Y=at.length>0&&p.shadowMap.needsUpdate;if(Y)for(const ot of at)ot.visible=!0;if(m.glow?m.glowLite?(Wt(),ut.render(P,y)):(Vt(),ne.render(D)):p.render(P,y),Y)for(const ot of at)ot.visible=!1};let z=0;const W={az:$,el:V,dist:30,target:x.clone(),goal:{az:$,el:V,dist:30,target:x.clone()},zoom:1,focus:null,pan:new q,framed:x.clone()},dt={az:$,el:V,zoom:1,pan:new q},Ut=(D,Y)=>Y+((D-Y)%360+540)%360-180;let bt=1,yt=1,Ct=0,E=0,H=0;const j=new q,Z=new q,J=new q,vt=new q;function wt(D,Y){const ot=On(D),ct=On(Y);vt.set(-Math.sin(ot)*Math.cos(ct),-Math.sin(ct),-Math.cos(ot)*Math.cos(ct)),Z.set(Math.cos(ot),0,-Math.sin(ot)),J.crossVectors(Z,vt)}function Et(D,Y,ot,ct){wt(Y,ot);const _t=D.getCenter(new q),jt=Math.max(.3,(yt-Ct-E)/yt),qt=Math.tan(On(y.fov/2))*ct*jt,Ht=Math.max(.4,(bt-H)/bt),Jt=Math.tan(On(y.fov/2))*y.aspect*ct*Ht;let ye=0;for(let Ce=0;Ce<8;Ce++){j.set(Ce&1?D.max.x:D.min.x,Ce&2?D.max.y:D.min.y,Ce&4?D.max.z:D.min.z).sub(_t);const bi=j.dot(vt);ye=Math.max(ye,Math.abs(j.dot(Z))/Jt-bi,Math.abs(j.dot(J))/qt-bi)}return{dist:ye,center:_t}}function Pt(){const D=W.focus;let Y,ot=.96;const ct=O.elevation,_t=O.wallHeight;if(D?.kind==="room"){const Jt=t.rooms.find(ye=>ye.id===D.id);Y=new _i(new q(Jt.x,ct,Jt.z),new q(Jt.x+Jt.w,ct+_t*.75,Jt.z+Jt.d)),ot=.84}else if(D?.kind==="ac"){const Jt=_e.get(D.id),ye=Jt.group.getWorldPosition(new q),Ce=new q(0,0,1).applyQuaternion(Jt.group.quaternion);Y=new _i().setFromCenterAndSize(new q(ye.x+Ce.x*1.3,ct+1.25,ye.z+Ce.z*1.3),new q(3.6,2.6,3.6)),ot=.92}else{const Jt=O.bounds;Y=new _i(new q(Jt.minX,ct,Jt.minZ),new q(Jt.maxX,ct+_t*.8,Jt.maxZ))}const{dist:jt,center:qt}=Et(Y,W.goal.az,W.goal.el,ot);W.goal.dist=jt*W.zoom,W.framed.copy(qt);const Ht=O.bounds;W.goal.target.copy(qt).add(W.pan),W.goal.target.x=ga(W.goal.target.x,Ht.minX-va,Ht.maxX+va),W.goal.target.z=ga(W.goal.target.z,Ht.minZ-va,Ht.maxZ+va),W.pan.subVectors(W.goal.target,qt)}function zt(D,Y,ot){const ct=On(W.goal.az),_t=2*ot*Math.tan(On(y.fov/2))/yt,jt=-Y*_t/Math.max(rb,Math.sin(On(W.goal.el)));return{x:Math.cos(ct)*D*_t-Math.sin(ct)*jt,z:-Math.sin(ct)*D*_t-Math.cos(ct)*jt}}let ce=!1;function xt(){const D=Math.abs(Ut(W.goal.az,$)-$)>1||Math.abs(W.goal.el-V)>1||Math.abs(W.zoom-1)>.01||W.pan.lengthSq()>.01;D!==ce&&(ce=D,l(D))}function kt(){W.focus?.kind!=="ac"&&(dt.az=W.goal.az,dt.el=W.goal.el),W.focus||(dt.zoom=W.zoom,dt.pan.copy(W.pan)),xt()}function de(D,Y=!1){const ot=je||hn||performance.now()<br,ct=Y?1:1-Math.exp(-D*(ot?28:5.5)),_t=W.goal,jt=Math.abs(_t.az-W.az)+Math.abs(_t.el-W.el)+Math.abs(_t.dist-W.dist)*2+W.target.distanceTo(_t.target)*4,qt=yt/(2*Math.tan(On(y.fov)/2)),Ht=b*.5;z=(On(Math.abs(_t.az-W.az)+Math.abs(_t.el-W.el))*ct*Ht/W.dist+Math.abs(_t.dist-W.dist)*ct/W.dist*(Ht/W.dist)+W.target.distanceTo(_t.target)*ct/W.dist)*qt,W.az+=(_t.az-W.az)*ct,W.el+=(_t.el-W.el)*ct,W.dist+=(_t.dist-W.dist)*ct,W.target.lerp(_t.target,ct),wt(W.az,W.el),y.position.copy(W.target).addScaledVector(vt,-W.dist),y.up.set(0,1,0),y.lookAt(W.target);const Jt=On(W.az);for(const{house:ye}of A.values())ye.view(Math.sin(Jt),Math.cos(Jt));return Ge(W.az),jt>.002}function Pe(D){let Y=!1;for(const{house:ot}of A.values()){const ct=ot.update(D);ct&&(Y=!0),ct==="stopped"&&(U=!0)}return Y}function Kt(D={}){let Y=0;for(const[ot,ct]of ft)ct.apply(e.state.lights[ot],{...D,delay:D.stagger?.25+Y++*.06:0});for(const[ot,ct]of _e)ct.apply(e.state.acs[ot],D);qe()}const se=e.on(D=>{D.type!=="tick"&&(D.type==="light"?ft.get(D.id).apply(e.state.lights[D.id]):D.type==="ac"?_e.get(D.id).apply(e.state.acs[D.id]):Kt(),qe())}),Tt=new Ng,Mt=new le;let $t=null,Ot=null;function Ve(D,{zones:Y=!1}={}){const ot=n.getBoundingClientRect();Mt.set((D.clientX-ot.left)/ot.width*2-1,-((D.clientY-ot.top)/ot.height)*2+1),Tt.setFromCamera(Mt,y);const ct=Tt.intersectObjects(Ae,!1),_t=ct.find(jt=>jt.object.userData.kind!=="room");if(_t)return _t.object.userData;if(Y){const jt=[...N].filter(([Ht])=>Ht.startsWith(`${O.id}|`)).map(([,Ht])=>Ht);let qt=null;for(const Ht of Tt.intersectObjects(jt,!1)){const Jt=Ht.object.userData;if(!Jt.mask||!Ht.uv)continue;const ye=Math.min(Jt.W-1,Math.floor(Ht.uv.x*Jt.W)),Ce=Math.min(Jt.H-1,Math.floor((1-Ht.uv.y)*Jt.H));Jt.mask[ye+Ce*Jt.W]&&(!qt||Ht.object.renderOrder>qt.renderOrder)&&(qt=Ht.object)}if(qt)return{kind:"group",id:qt.userData.id,x:D.clientX-ot.left,y:D.clientY-ot.top}}return ct.length?ct[0].object.userData:null}const dn=36;function be(D){const Y=n.getBoundingClientRect(),ot=D.clientX-Y.left,ct=D.clientY-Y.top;Mt.set(ot/Y.width*2-1,-(ct/Y.height)*2+1),Tt.setFromCamera(Mt,y);const _t=new Map;for(const jt of Tt.intersectObjects(Ae,!1)){const qt=jt.object.userData;qt.kind!=="room"&&_t.set(`${qt.kind}|${qt.id}`,{kind:qt.kind,id:qt.id,d:0})}for(const jt of[...ft.values(),..._e.values()]){if(!jt.group.visible||(jt.anchor(j).project(y),j.z>1))continue;const qt=Math.hypot((j.x*.5+.5)*bt-ot,(-j.y*.5+.5)*yt-ct),Ht=jt.hit.userData,Jt=`${Ht.kind}|${Ht.id}`;qt<dn&&(!_t.has(Jt)||_t.get(Jt).d>qt)&&_t.set(Jt,{kind:Ht.kind,id:Ht.id,d:qt})}return[..._t.values()].sort((jt,qt)=>jt.d-qt.d)}function Te(D){return D?.kind==="light"?ft.get(D.id):D?.kind==="ac"?_e.get(D.id):null}function me(D){const Y=Te(D);return Y?(Y.anchor(j).project(y),{x:(j.x*.5+.5)*bt,y:(-j.y*.5+.5)*yt}):null}function ke(D,Y){for(const[ot,ct]of N)ot.endsWith(`|${D}`)&&(ct.userData.goal=Y?1:et)}function en(D){if($t?.kind===D?.kind&&$t?.id===D?.id)return;const ot=Te($t);ot&&(ot.hoverGoal=0),$t?.kind==="group"&&ke($t.id,!1),$t=D&&D.kind!=="room"?D:null;const ct=Te($t);ct&&(ct.hoverGoal=1),$t?.kind==="group"&&ke($t.id,!0),n.style.cursor=$t?"pointer":Ot?.moved?"grabbing":"grab",i($t?{...$t,...me($t)}:null),qe()}const pe=new Map;let je=null,hn=null,Wn=null,os=0,br=0;const ze=()=>{const[D,Y=D]=pe.values();return[D,Y]},fn=()=>{const[D,Y]=ze();return Math.max(1,Math.hypot(D.x-Y.x,D.y-Y.y))},ni=(D,Y)=>{const ot=n.getBoundingClientRect();return{x:D-ot.left-bt/2+H/2,y:Y-ot.top-yt/2-(Ct-E)/2}},Vs=()=>{const[D,Y]=ze();return ni((D.x+Y.x)/2,(D.y+Y.y)/2)},Ms=D=>{const Y=zt(D.x,D.y,W.goal.dist);return{x:W.goal.target.x+Y.x,z:W.goal.target.z+Y.z}};function Ws(D,Y){const ot=zt(Y.x,Y.y,W.goal.dist);W.pan.set(D.x-ot.x-W.framed.x,0,D.z-ot.z-W.framed.z),Pt(),kt(),qe()}function bs(D,Y,ot){W.zoom=ga(D,sb,ob),Pt(),Ws(Y,ot)}function al(){je={fingers:Math.min(2,pe.size),spread:fn(),zoom:W.zoom,spot:Ms(Vs())}}const t0=()=>bs(je.zoom*je.spread/fn(),je.spot,Vs());S("pointerdown",D=>{n.setPointerCapture(D.pointerId),pe.set(D.pointerId,{x:D.clientX,y:D.clientY});const Y=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(pe.size===2||Y){al(),Ot=null,en(null),Y&&(n.style.cursor="grabbing");return}if(pe.size>2)return;Ot={x:D.clientX,y:D.clientY,az:W.goal.az,el:W.goal.el,moved:!1};const ot=o?Ve(D,{zones:!0}):null,ct=r?be(D):[];if(ot&&ot.kind!=="room"||ct.length>1){const _t=Ot,jt={x:D.clientX,y:D.clientY};_t.hold=setTimeout(()=>{Ot!==_t||_t.moved||(_t.held=!0,ct.length>1?r(ct,jt,"hold"):(Te(ot)?.bump?.(),o(ot)),qe())},450)}}),S("pointermove",D=>{if(pe.has(D.pointerId)&&pe.set(D.pointerId,{x:D.clientX,y:D.clientY}),je){pe.size>=je.fingers&&t0();return}if(Ot){const Y=D.clientX-Ot.x,ot=D.clientY-Ot.y;!Ot.moved&&Math.hypot(Y,ot)>5&&(Ot.moved=!0,clearTimeout(Ot.hold),en(null),n.style.cursor="grabbing"),Ot.moved&&(W.goal.az=Ot.az-Y*.35,W.goal.el=ga(Ot.el+ot*.3,nb,ib),Pt(),kt(),qe());return}en(Ve(D,{zones:!0}))}),S("pointerup",D=>{if(pe.delete(D.pointerId),je){pe.size?pe.size>=2&&al():(je=null,n.style.cursor="grab");return}if(!Ot)return;const Y=Ot.moved||Ot.held;if(clearTimeout(Ot.hold),Ot=null,n.style.cursor="grab",Y)return;if(r){const ct=be(D);if(ct.length>1){r(ct,{x:D.clientX,y:D.clientY},"tap"),qe();return}}const ot=Ve(D);if(!ot){s(null);return}ot.kind==="light"&&ft.get(ot.id).bump(),s(ot),qe()}),S("pointercancel",D=>{pe.delete(D.pointerId),pe.size?je&&pe.size>=2&&al():(je=null,n.style.cursor="grab"),Ot&&clearTimeout(Ot.hold),Ot=null}),S("contextmenu",D=>D.preventDefault()),S("pointerleave",()=>{Ot||en(null)}),S("wheel",D=>{D.preventDefault();const Y=D.ctrlKey||D.metaKey,ot=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-os>160&&(Wn=ot?"zoom":"pan"),os=D.timeStamp,br=performance.now()+200;const ct=D.deltaMode===1?16:1;if(Y||Wn==="zoom"){const jt=ni(D.clientX,D.clientY);bs(W.zoom*Math.exp(D.deltaY*ct*(Y?.0075:.0015)),Ms(jt),jt);return}const _t=zt(D.deltaX*ct,D.deltaY*ct,W.goal.dist);W.pan.x+=_t.x,W.pan.z+=_t.z,Pt(),kt(),qe()},{passive:!1}),S("gesturestart",D=>{if(pe.size)return;D.preventDefault();const Y=ni(D.clientX,D.clientY);hn={zoom:W.zoom,spot:Ms(Y),m:Y}}),S("gesturechange",D=>{hn&&(D.preventDefault(),bs(hn.zoom/D.scale,hn.spot,hn.m))}),S("gestureend",()=>{hn=null}),n.style.cursor="grab";let ci=0,ll=0,$s=0,Uo=!1,pd=$;function qe(D=2){$s=Math.max($s,D),Uo&&!ci&&(ll=performance.now(),wr=0,ci=requestAnimationFrame(ul))}let Sr=0,wr=0;function e0(D){if(!(m.maxFps>0))return!1;const Y=1e3/m.maxFps;return Sr+=wr?D-wr:Y,wr=D,Sr<Y-1.5?!0:(Sr=Math.min(Sr-Y,Y),!1)}const cl=.08,n0=.5,No=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),md=()=>m.motionPixelRatio>0?Math.min(No(),m.motionPixelRatio):No();let Er=cl,Xs=0;function gd(D,Y=!1,ot=!1){return!Y&&D===Xs?!1:(Xs=D,p.setPixelRatio(D),p.setSize(bt,yt,!1),ne?.setPixelRatio(D),ne?.setSize(bt,yt),ut&&(p.getDrawingBufferSize(Nt),ut.setSize(Nt.x,Nt.y,ot)),!0)}function ul(D){if(ci=0,e0(D)){Uo&&(ci=requestAnimationFrame(ul));return}const Y=Math.min(.05,(D-ll)/1e3);ll=D;let ot=de(Y);Er=ot&&z>=n0||Ot?0:Er+Y;const ct=nt.some(Ht=>Ht.movie.playing),_t=It.animating;_t&&(Gt+=Y,Gt>=1/Fy-.004&&(It.update(Gt)&&(ot=!0),Je.intensity=re+It.flash*1.8,Gt=0));const jt=Er<cl||ct||_t&&m.batch?md():No(),qt=jt>Xs&&Xs>0&&m.sharpFade>0&&!!ut&&m.glow&&m.glowLite;gd(jt,!1,qt)&&(ot=!0,qt&&ut.startFade(m.sharpFade)),ut?.fading&&(ot=!0),ot=Pe(Y)||ot;for(const Ht of ft.values())ot=Ht.update(Y)||ot;for(const Ht of _e.values())ot=Ht.update(Y)||ot;ot=At.update(Y)||ot;for(const Ht of N.values()){const Jt=Ht.material.opacity,ye=Ht.userData.goal;Math.abs(Jt-ye)>.005?(Ht.material.opacity=Jt+(ye-Jt)*(1-Math.exp(-Y*8)),ot=!0):Jt!==ye&&(Ht.material.opacity=ye,ot=!0)}if(M>0||!ot&&(U||Math.abs(W.az-pd)>1)){if(M>0||U)for(const Ht of Xt)Ht.needsUpdate=!0;p.shadowMap.needsUpdate=!0,M=Math.max(0,M-1),U=!1,pd=W.az,ot=!0}(ot||$s>0)&&(ys(Y),i0(D),$s=Math.max(0,$s-1),$t&&ot&&i({...$t,...me($t)})),Uo&&(ot||$s>0||It.animating||Xs!==No()&&!nt.some(Ht=>Ht.movie.playing))&&(ci=requestAnimationFrame(ul))}let vd=0,_d=!u;const dl=[];function i0(D){if(_d)return;const Y=D-vd;if(vd=D,Y>0&&Y<1e3&&dl.push(Y),dl.length<60)return;_d=!0;const ot=[...dl].sort((ct,_t)=>ct-_t)[30];ot>50&&u(Math.round(1e3/ot))}function Tr(){const D=n.getBoundingClientRect();!D.width||!D.height||(bt=D.width,yt=D.height,gd(Er<cl?md():No(),!0),y.aspect=bt/yt,y.setViewOffset(bt,yt,H/2,-(Ct-E)/2,bt,yt),y.updateProjectionMatrix(),Pt(),qe(3))}const Ar={lights:ft,acs:_e,zoneMeshes:N,setInsets(D,Y,ot=0){Ct=D,E=Y,H=ot,Tr()},resize:Tr,get level(){return O.id},setLevel(D){const Y=k.get(D);!Y||Y===O||(O=Y,cn(),W.focus&&yd(W.focus)!==O.id&&(W.focus=null),Ge(W.az),Pt(),kt(),qe(4),a(O.id))},focus(D){const Y=D&&yd(D);Y&&Y!==O.id&&Ar.setLevel(Y),W.focus=D,W.zoom=D?1:dt.zoom,D?W.pan.set(0,0,0):W.pan.copy(dt.pan),W.goal.az=Ut(D?.kind==="ac"?xd(_e.get(D.id).cfg):dt.az,W.goal.az),W.goal.el=D?.kind==="ac"?30:dt.el,Pt(),xt(),qe()},setTimers(D){let Y=!1;for(const[ot,ct]of ft)Y=ct.setTimer(D.get(ot)||null)||Y;Y&&qe(2)},setPresence(D,Y){At.set(D,Y),ft.get(D)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),qe(3)},setGraphics(D){const Y=m.batch;if(Object.assign(m,D),("pixelRatio"in D||"motionPixelRatio"in D)&&Tr(),("glow"in D||"glowLite"in D)&&m.glow&&(m.glowLite?Wt():Vt()),"glowSamples"in D&&ut&&(ut.dispose(),ut=null),m.glowLite&&ne&&it(),"shadowMix"in D&&m.shadowMix!==!1&&(st.castShadow=m.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){ki="",xe();for(const ot of Xt)ot.needsUpdate=!0}if("sunShadows"in D&&(st.castShadow=m.sunShadows),"sunDetail"in D&&(st.shadow.mapSize.setScalar(m.sunDetail),st.shadow.map?.dispose(),st.shadow.map=null),"windowLight"in D)for(const{beam:ot}of Dt)ot.visible=m.windowLight;return M=3,p.shadowMap.needsUpdate=!0,qe(4),"antialias"in D&&D.antialias!==p.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Y||"fastShaders"in D&&!!D.fastShaders!==v.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==v.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(bt),Math.round(yt)],fault:zi}},measure(D=3){return new Promise(Y=>{const ot=W.goal.az;let ct=0;const _t=performance.now(),jt=qt=>{ct++,W.goal.az=ot+(qt-_t)/1e3*40,Pt(),qe(2),qt-_t<D*1e3?requestAnimationFrame(jt):(W.goal.az=ot,Pt(),qe(3),Y(Math.round(ct/(qt-_t)*1e4)/10))};requestAnimationFrame(jt)})},bench(D=4){return new Promise(Y=>{const ot=W.goal.az;Gn=[],xs=[],p.info.autoReset=!1;const ct=performance.now(),_t=(qt,Ht)=>{const Jt=[...qt].sort((ye,Ce)=>ye-Ce);return Jt.length?Math.round(Jt[Math.min(Jt.length-1,Math.floor(Jt.length*Ht))]*10)/10:null},jt=qt=>{if(W.goal.az=ot+(qt-ct)/1e3*40,Pt(),qe(2),qt-ct<D*1e3){requestAnimationFrame(jt);return}const Ht=Gn,Jt=xs,ye=Jt.slice(1).map((Ce,bi)=>Ce-Jt[bi]);Gn=null,p.info.autoReset=!0,W.goal.az=ot,Pt(),qe(3),Y({fps:Math.round(Jt.length/((qt-ct)/1e3)*10)/10,frameMed:_t(ye,.5),frameP90:_t(ye,.9),frameP99:_t(ye,.99),maxFps:m.maxFps||0,cpuMed:_t(Ht,.5),cpuP90:_t(Ht,.9),calls:Bi.calls,tris:Bi.tris,programs:p.info.programs?.length,lights:un?.filter(Ce=>Ce.visible&&_s(Ce)).length??null,fastShaders:{..._u},renderPixelRatio:Xs,graphics:Ar.graphics})};requestAnimationFrame(jt)})},setWeather(D){It.set(D),oe(),qe(3)},setSun(D){Ft=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,oe(),M=2,qe(3)},setGroups(D){for(const Y of N.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();N.clear();for(const Y of t.levels){const{group:ot,meshes:ct}=IM(t,D,Y);A.get(Y.id).group.add(ot);for(const[_t,jt]of ct)jt.userData.goal=et,jt.material.opacity=et,N.set(`${Y.id}|${_t}`,jt)}qe(3)},showGroup(D,Y){for(const[ot,ct]of N)ot.endsWith(`|${D}`)&&(ct.userData.goal=Y?1:et);qe()},highlight(D,Y){const ot=ft.get(D);return ot?(ot.cfg.level!==O.id&&Ar.setLevel(ot.cfg.level),ot.highlight(Y),qe(),!0):!1},resetView(){dt.az=$,dt.el=V,dt.zoom=1,dt.pan.set(0,0,0),W.zoom=1,W.pan.set(0,0,0),W.goal.az=Ut(W.focus?.kind==="ac"?xd(_e.get(W.focus.id).cfg):$,W.goal.az),W.goal.el=W.focus?.kind==="ac"?30:V,Pt(),xt(),qe()},intro(){Kt({instant:!0});for(const D of ft.values())D.level=0,D.write();for(const D of _e.values())D.power=0;Kt({stagger:!0}),Pt(),W.az=W.goal.az-16,W.el=W.goal.el+9,W.dist=W.goal.dist*1.28,W.target.copy(W.goal.target),qe(4)},setRunning(D){Uo=D,D?qe(4):ci&&(cancelAnimationFrame(ci),ci=0)},renderer:p,dispose({keepRenderer:D=!1}={}){se(),g.abort(),Uo=!1,ci&&cancelAnimationFrame(ci),ci=0,it(),ue?.dispose(),ut?.dispose();for(const ct of R)ct.dispose();if(!D){p.dispose(),p.forceContextLoss();return}const Y=new Set,ot=ct=>{ct&&!Y.has(ct)&&(Y.add(ct),ct.dispose())};P.traverse(ct=>{ot(ct.geometry);for(const _t of[].concat(ct.material||[]))if(!Jy(_t)){for(const jt of Object.values(_t))jt?.isTexture&&!jt.userData.shared&&ot(jt);ot(_t)}ct.isLight&&ct.shadow?.map&&ct.shadow.dispose()}),P.environment?.isTexture&&ot(P.environment),P.background?.isTexture&&ot(P.background)},settle(D=6){for(let Y=0;Y<D;Y+=.05){de(.05),Pe(.05);for(const ot of ft.values())ot.update(.05);for(const ot of _e.values())ot.update(.05)}for(const Y of Xt)Y.needsUpdate=!0;p.shadowMap.needsUpdate=!0,ys(0)}},xd=D=>$+(ab[D.wall]??0);function yd(D){return D.kind==="room"?t.rooms.find(Y=>Y.id===D.id)?.level:(D.kind==="ac"?_e:ft).get(D.id)?.cfg.level}return Kt({instant:!0}),Tr(),de(0,!0),Ar}const ab={north:-14,west:14,south:0,east:0};function _(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Bn=(n,t,e)=>Math.min(e,Math.max(t,n));function er({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const u=_("div.slider-fill"),c=_("div.slider-thumb"),h=_("div.slider-track",{vars:{"--gradient":s}},u,c),d=_(`div.slider${o?".compact":""}`,h,r?_("div.slider-scale",_("span",r[0]),_("span",r[1])):null);let f=i;const m=S=>{f=S,v(),a(f)},v=()=>{d.style.setProperty("--p",String(Bn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=S=>{const P=h.getBoundingClientRect(),y=P.height,C=Bn((S.clientX-P.left-y/2)/(P.width-y),0,1),L=n+C*(t-n);return Bn(Math.round(L/e)*e,n,t)};h.addEventListener("pointerdown",S=>{h.setPointerCapture(S.pointerId),d.classList.add("dragging");const P=p(S);P!==f&&m(P)}),h.addEventListener("pointermove",S=>{if(!d.classList.contains("dragging"))return;const P=p(S);P!==f&&m(P)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),v(),{el:d,set(S){S!==f&&!d.classList.contains("dragging")&&(f=S,v())}}}function lb(n,t,e,{onClose:i}={}){const s=_("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(_("hr"));continue}s.append(_(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},_("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=Bn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const v=Bn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${v}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function cb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function oc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const rc=.12;function ub({value:n,onInput:t}){const e=_("div.pad-thumb"),i=_("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=u=>{const c=u&&cb(u);if(!c){i.classList.add("empty");return}o(c.h/360,Bn((1-c.s)/(1-rc),0,1),oc(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=Bn((u.clientX-c.left)/c.width,0,1),d=Bn((u.clientY-c.top)/c.height,0,1),f=oc(Math.min(359.9,h*360),1-d*(1-rc),1);o(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=Bn((parseFloat(e.style.left)||0)/100+c[0],0,1),d=Bn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=oc(Math.min(359.9,h*360),1-d*(1-rc),1);o(h,d,f),t(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=Bp(s);i.appendChild(o)}),i},hb=(n,t={})=>{const i={...db,...t};return Bp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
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
 */const mf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],_f={wxCloud:Wb,wxCloudSun:Vb,wxCloudMoon:zb,wxRain:Hb,wxDrizzle:Ob,wxStorm:Bb,wxSnow:Gb,wxFog:Fb,wxHail:kb,wxArrow:RS,wxGauge:sS,wxWind:u2,pin:SS,power:FS,sun:gf,sofa:jS,film:jb,moon:CS,door:Yb,ceiling:uS,pendant:mS,spots:df,floor:hS,table:dS,strip:mf,chandelier:oS,sconce:pS,track:t2,linear:hf,cove:DS,mirror:kS,garden:tS,downlight:Ub,pictureLight:iS,stepLight:nS,uplight:r2,lantern:fS,cluster:mb,ring:d2,flood:gf,utensils:g2,pencil:US,wand:x2,car:Eb,evCharger:Jb,curtain:LS,shutter:bb,cool:JS,heat:Qb,dry:Zb,fan:lc,auto:zS,wind:y2,leaf:_S,down:Ab,back:Cb,plus:OS,minus:hf,thermo:l2,sliders:KS,check:Tb,home:aS,settings:$S,ac:pb,folder:eS,plug:ff,dim:o2,bright:s2,tv:f2,bed:yb,palette:PS,sparkles:mf,close:M2,shield:XS,link:xS,copy:Xb,chat:TS,book:Sb,terminal:a2,rotate:HS,globe:rS,laptop:gS,clock:Nb,box:ac,download:Kb,undo:p2,activity:fb,key:cS,external:_b,camera:wb,stop:i2,homeassistant:lS,phone:ZS,radar:pf,ok:Ib,alert:Db,next:Rb,unlink:m2,spinner:MS,bridge:VS,bulb:df,list:yS,trash:h2,fit:WS,redo:BS,map:wS,opening:qb,furniture:vb,layers:vS,stairs:Lb,rotateCw:GS,zoomIn:b2,zoomOut:S2,split:n2,duplicate:$b,window:gb,room:e2,switch:c2,outlet:ff,ceilingFan:lc,speaker:QS,soundbar:xb,appliance:ac,washer:vf,dryer:vf,fridge:ac,maximize:ES,minimize:AS,lock:bS,presence:pf,bike:Mb,floorFan:lc,volume:v2,muted:_2,play:NS,pause:IS,skipBack:qS,skipFwd:YS,up:Pb};function Rt(n,t=18,e=1.8){const i=hb(_f[n]||_f.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const bu="house3d:kiosk",Su="house3d-kiosk",w2=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,E2=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function zp(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function xf(n,t){if(!n||n.getElementById(Su))return!!n;const e=document.createElement("style");return e.id=Su,e.textContent=t,n.appendChild(e),!0}function yf(n){n?.getElementById(Su)?.remove()}const hd=()=>{try{return localStorage.getItem(bu)==="1"}catch{return!1}};function Hp(){const{main:n,root:t}=zp(),e=xf(n,w2),i=xf(t,E2);return e&&i}function Gp(){const{main:n,root:t}=zp();yf(n),yf(t)}function T2(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function A2(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function C2(){const n=!hd();try{n?localStorage.setItem(bu,"1"):localStorage.removeItem(bu)}catch{}return n?(T2(),{on:n,ok:Hp()}):(Gp(),A2(),{on:n,ok:!0})}function R2(){if(hd()){let n=0;const t=setInterval(()=>{(Hp()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",Gp)}const sn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),cc="house3d_auto_",P2=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],uc=n=>String(Math.abs(n)).padStart(2,"0"),xr=n=>JSON.parse(JSON.stringify(n??null)),Ye=n=>n==null?[]:Array.isArray(n)?n:[n],Ki=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let vi=null,_a=null;function wu(){return vi?Promise.resolve(vi):_a||(_a=(async()=>{const n=Xe(),t=v=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(S=>{g||(g=!0,p(S))},{type:v}).then(S=>setTimeout(()=>S(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async v=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:v}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),u=v=>l[`component.${v}.title`]||Ki(v),c={...o,...r,...a},h=(v,p,g)=>{const[S,P]=p.split(".");return c[`component.${S}.${v}.${P}.${g}`]},d=Object.entries(i).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:h("triggers",v,"name")||Ki(v.split(".")[1]),desc:h("triggers",v,"description")||"",def:p,field:g=>h("triggers",v,`fields.${g}.name`)||Ki(g)})),f=Object.entries(s).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:h("conditions",v,"name")||Ki(v.split(".")[1]),desc:h("conditions",v,"description")||"",def:p,field:g=>h("conditions",v,`fields.${g}.name`)||Ki(g)})),m=[];for(const[v,p]of Object.entries(n.services))for(const[g,S]of Object.entries(p)){const P=`${v}.${g}`;m.push({key:P,kind:"service",group:u(v),name:h("services",P,"name")||S.name||Ki(g),desc:h("services",P,"description")||S.description||"",def:S,field:y=>h("services",P,`fields.${y}.name`)||S.fields?.[y]?.name||Ki(y)})}return vi={triggers:d,conditions:f,actions:m,domainName:u},vi})(),_a)}function fd(){const n=Xe(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const $a=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function Vp(n){const t=Ye(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ye(i.domain).includes(e.domain))&&(!i.device_class||Ye(i.device_class).includes(e.dc))):()=>!0}function Mr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=fd().filter(i);let r=e?Ye(n):n||null;const a=_("input.rt-input",{type:"search",placeholder:s}),l=_("div.au-menu"),u=_("div.au-chips"),c=()=>{sn(u,...(e?r:r?[r]:[]).map(d=>_("span.au-chip",$a(o.find(f=>f.id===d))||d,_("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==d):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);sn(l,...f.map(m=>_("button.au-opt",{onmousedown:v=>v.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),t(r)}},_("b",m.name),_("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),_("div.au-picker",u,a,l)}const In=(n,t,e)=>{const i=_("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>_(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},es=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>_("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Ls=(n,t,e="",i=!1)=>i?_("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):_("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function Xa(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const L2=n=>`${n<0?"-":""}${uc(Math.floor(Math.abs(n)/3600))}:${uc(Math.floor(Math.abs(n)%3600/60))}:${uc(Math.abs(n)%60)}`;function ar(n,t,{signed:e=!1}={}){const i=Xa(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(L2((s?-1:1)*(r.h*3600+r.m*60+r.s)));return _("div.au-line",e?In([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,es(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),_("span","h"),es(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),_("span","min"),es(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),_("span","s"))}function yr(n,t,e=3){const i=_("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function qa(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return _("div.au-line",es(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?_("span",o.unit_of_measurement):null);case"boolean":return In([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Ls(t(),e,"",!!o.multiline);case"time":return _("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return _("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return _("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return ar(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ye(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Ki(a)]);if(o.multiple){const a=()=>Ye(t()),l=_("div.disp-seg"),u=()=>sn(l,...r.map(([c,h])=>_(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();e(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?In(r,t,e):_("select.rt-input",{onchange:a=>e(a.target.value||void 0)},_("option",{value:""},"—"),r.map(([a,l])=>_("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?In([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):In([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Mr(t(),e,{multi:!!o.multiple,filter:Vp(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ye(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return _("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;e([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return _("div.au-line",es(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),_("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ye(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),_("div.au-line",In([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),es(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?In(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):_("span",r[0]||""))}case"constant":return _("span.au-note",String(o.label||o.value));default:return yr(t(),e)}}function D2(n,t,e){const i=_("div.au-fields"),s=[],o=(r,a)=>_("div.au-field",_("label",e(r),a.required?null:_("small"," optional")),qa(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=xr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=_("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=_("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Rt("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const Wp=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],$p=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Xp=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],I2={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function U2(n,t){const e=n==="trigger"?vi.triggers:n==="condition"?vi.conditions:vi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?Wp:n==="condition"?$p:Xp).map(p=>({...p,group:i,kind:"classic"})),...e],r=I2[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=_("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=_("div.au-groups"),h=_("div.au-cat");let d=null;const f=p=>{d.remove(),t(p)},m=p=>_("button.au-cat-item",{onclick:()=>f(p)},_("b",p.name),_("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),v=()=>{const p=u.value.trim().toLowerCase();sn(c,_(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,v()}},"Popular"),a.map(S=>_(`button.pill${l===S?".on":""}`,{onclick:()=>{l=S,u.value="",v()}},S)));const g=p?o.filter(S=>`${S.name} ${S.desc} ${S.group} ${S.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(S=>S.group===l):r;sn(h,g.length?g.map(m):_("div.au-note","Nothing found"))};u.addEventListener("input",v),d=_("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},_("div.au-dialog",_("div.au-dialog-head",_("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),_("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Rt("close",15))),u,c,h)),v(),document.body.append(d),u.focus()}function N2(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=xr(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function O2(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=vi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:Xp.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?vi.triggers:vi.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ye(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?Wp:$p).find(o=>o.key===e)?.name||Ki(e),sub:"Classic",classic:e}}const xa=new WeakSet,F2=n=>{const t=Ye(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Xe()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function pi(n,t){const e=_("div.au-steps"),i=(o,r)=>{const a=O2(n,o),l=o.enabled===!1,u=xa.has(o),c=F2(o),h=()=>{u?xa.delete(o):xa.add(o),s()};return _(`div.au-step${l?".off":""}${u?".folded":""}`,_("div.au-step-head",_("button.au-fold",{title:u?"Open":"Fold",onclick:h},Rt(u?"down":"up",13)),_("div.au-step-title",{onclick:h},_("b",a.title),_("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),_("div.au-step-tools",r>0?_("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},Rt("up",13)):null,_("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Rt(l?"ok":"power",13)),_("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,xr(o)),s()}},Rt("duplicate",13)),_("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Rt("close",13)))),u?null:qp(n,o,a))};function s(){sn(e,t.map(i),_("button.pill.au-add",{onclick:async()=>{await wu(),U2(n,o=>{t.forEach(a=>xa.add(a));const r=N2(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Rt("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function k2(n,t){return n.target||={entity_id:[]},_("div.au-field",_("label","Devices"),Mr(Ye(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:Vp(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const Ya=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function qp(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return _("div.au-fields",e.it.def.target?k2(t,e.it.def.target):null,D2(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return _("div.au-field",_("label","At"),qa({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return _("div.au-line",_("span","Every"),In([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return _("div.au-fields",_("div.au-field",_("label","Devices"),Mr(Ye(t.entity_id),i=>{t.entity_id=i},{multi:!0})),_("div.au-line",_("span","From"),Ls(t.from,i=>{i?t.from=i:delete t.from},"any"),_("span","To"),Ls(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),_("div.au-field",_("label","For at least"),ar(t.for,i=>{Xa(i)?t.for=i:delete t.for})));case"numeric_state":return Yp(t);case"conversation":return _("div.au-field",_("label","Sentences (one per line)"),Ls(Ye(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return In([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return _("div.au-field",_("label","Template"),Ls(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return yr(t,i=>Ya(t,i),4)}if(n==="condition"||e.block==="condition")return B2(t);switch(e.block){case"delay":return _("div.au-field",_("label","Wait for"),ar(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return _("div.au-fields",_("div.au-sub","Until"),pi("trigger",t.wait_for_trigger=Ye(t.wait_for_trigger)),_("div.au-field",_("label","Give up after"),ar(t.timeout,i=>{Xa(i)?t.timeout=i:delete t.timeout})),_("div.au-field",_("label","If it gives up"),In([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return _("div.au-fields",_("div.au-sub","If"),pi("condition",t.if=Ye(t.if)),_("div.au-sub","Then"),pi("action",t.then=Ye(t.then)),_("div.au-sub","Else (optional)"),pi("action",t.else=Ye(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=_("div"),r=()=>sn(o,s()==="count"?_("div.au-line",_("span","Times"),es(i.count,a=>{i.count=a||1},{min:1,width:70})):pi("condition",i[s()]=Ye(i[s()])));return r(),_("div.au-fields",In([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,_("div.au-sub","Do"),pi("action",i.sequence=Ye(i.sequence)))}case"parallel":return pi("action",t.parallel=Ye(t.parallel));case"stop":return _("div.au-field",_("label","Reason (optional)"),Ls(t.stop,i=>{t.stop=i}));default:return yr(t,i=>Ya(t,i),4)}}function Yp(n){return _("div.au-fields",_("div.au-field",_("label","Sensor"),Mr(Ye(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),_("div.au-line",_("span","Above"),es(n.above,t=>{t===void 0?delete n.above:n.above=t}),_("span","Below"),es(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function B2(n){const t=n.condition;if(t==="state"&&Ye(n.entity_id)[0]==="sun.sun")return _("div.au-note","After sunset and before sunrise.");if(t==="state")return _("div.au-fields",_("div.au-field",_("label","Devices"),Mr(Ye(n.entity_id),i=>{n.entity_id=i},{multi:!0})),_("div.au-field",_("label","Is"),In([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),_("div.au-field",_("label","For at least"),ar(n.for,i=>{Xa(i)?n.for=i:delete n.for})));if(t==="numeric_state")return Yp(n);if(t==="time"){const i=()=>Ye(n.weekday),s=_("div.disp-seg"),o=()=>sn(s,...P2.map(([r,a])=>_(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),_("div.au-fields",_("div.au-line",_("span","After"),qa({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),_("span","Before"),qa({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),_("div.au-field",_("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return pi("condition",n.conditions=Ye(n.conditions));if(t==="template")return _("div.au-field",_("label","Template"),Ls(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return _("div.au-line",_("span","After"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),_("span","Before"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=vi.conditions.find(i=>i.key===t);return e?qp("condition",n,{it:e}):yr(n,i=>Ya(n,i),4)}function z2(){const n=fd(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Xe()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${$a(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${$a(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Kp=()=>Object.keys(Xe()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function H2(n){const t=Xe(),e=Kp();if(!e)throw new Error("no-ai");const i=fd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${$a(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function G2(n,t){const e=Xe();if(!e?.callApi||!e.user?.is_admin){sn(n,_("div.sheet-note","Automations need Home Assistant and an admin user."));return}wu();function i(){sn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(cc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(cc)),l=_("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=_("button.pill.primary",{onclick:()=>h()},Rt("sparkles",14),"Make it"),c=_("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!Kp()){sn(c,Rt("alert",14),_("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,sn(c,Rt("spinner",14),_("span","Thinking…"));try{const m=await H2(f);sn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,Rt("alert",14),_("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const v=f.state==="on",p=f.attributes.id;return _("div.rt-row",_("span.rt-ic",Rt("wand",17)),_("div.rt-txt",_("b",f.attributes.friendly_name),_("small",v?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),_("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},Rt("play",15)),_(`button.round${v?".on":""}`,{title:v?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",v?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Rt("power",15)),p?_("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},Rt("pencil",15)):null,m?_("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},Rt("trash",15)):null)};sn(n,_("div.au-ai",l,_("div.au-ai-row",u,_("button.pill",{onclick:()=>s(null,null)},Rt("plus",14),"Build step by step"))),c,_("div.field-label",_("span","Ideas")),_("div.au-ideas",z2().map(f=>_("button.au-idea-btn",{onclick:()=>s(xr(f.cfg),null)},Rt("wand",14),f.title))),_("div.field-label",_("span",`Made here (${r.length})`)),r.length?_("div.rt-list",r.map(f=>d(f,!0))):_("div.sheet-note","None yet."),a.length?_("div.field-label",_("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?_("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){sn(n,_("div.au-note",Rt("spinner",14)," Loading Home Assistant’s triggers and actions…")),await wu();const a=o?xr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ye(a.triggers??a.trigger),delete a.trigger,a.conditions=Ye(a.conditions??a.condition),delete a.condition,a.actions=Ye(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=_("div.au-editor");let c=!1;const h=()=>{if(c){sn(u,yr(a,P=>Ya(a,P),18),_("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=_("div.field-label.au-sec",_("span","1 · When")),m=_("div.field-label.au-sec",_("span","2 · And if (optional)")),v=_("div.field-label.au-sec",_("span","3 · Then do")),p=P=>P.scrollIntoView({block:"start",behavior:"smooth"}),g=_("div.au-jump"),S=()=>sn(g,_("button.pill",{onclick:()=>p(f)},"When"),_("button.pill",{onclick:()=>p(m)},"And if"),_("button.pill",{onclick:()=>p(v)},"Then do"));S(),u.addEventListener("au-changed",S),sn(u,g,f,pi("trigger",a.triggers),m,pi("condition",a.conditions),v,pi("action",a.actions),_("div.field-label",_("span","If it starts again while still running")),In([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,P=>{a.mode=P}))};async function d(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const v=r||`${cc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${v}`,{...a,id:v,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,_("div.field-label",_("span","Name")),l,_("div.au-line.au-view",_("span","View"),In([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,_("div.rt-actions",_("button.pill",{onclick:()=>i()},"Cancel"),_("button.pill.primary",{onclick:d},Rt("check",15),"Save"))),sn(t.headSlot,_("button.pill.primary.rt-save-top",{onclick:d},Rt("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const dc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),V2=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Eu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],W2=[-60,-30,-15,0,15,30,60],$2=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Zp(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":Eu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function X2(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Kn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function q2(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Mf(n,t,{remove:e=!1}={}){const i=Xe();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=X2(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=q2(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Zp(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function bf(){return structuredClone(await kf()||await Du())}function Y2(n,t,e,{tab:i="scenes"}={}){const s=_("div.rt-body"),o=_("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=_("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=_("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,y])=>_(`button.pill${l===P?".on":""}`,{onclick:()=>{l=P,c(),h()}},y))),h=()=>l==="autos"?G2(s,{toast:e.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!Kn(P))),m=new Map(n.rooms.map(P=>[P.id,P.name])),v=new Map;for(const P of f)v.has(P.room)||v.set(P.room,[]),v.get(P.room).push(P);function p(){r.replaceChildren();const P=n.scenes;dc(s,_("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Rt("plus",15),"New scene"),P.length?_("div.rt-list",P.map(y=>_("div.rt-row",_("span.rt-ic",Rt(y.icon,18)),_("div.rt-txt",_("b",y.name),_("small",y.routine?Zp(y.routine.when):"Button only")),_("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(y.id),e.toast(`${y.name} on`)}},Rt("play",15)),_("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(y)},Rt("pencil",15)),_("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>S(y)},Rt("trash",15))))):null,_("div.sheet-note",Rt("sparkles",16),_("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(P){const y=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=y.routine.when;C.days||=Eu.map(([U])=>U),C.at||="22:30",C.offset??=0;const L=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:y.name,oninput:U=>{y.name=U.target.value}}),B=_("div.disp-seg"),w=()=>B.replaceChildren(...V2.map(U=>_(`button.pill.rt-icon${y.icon===U?".on":""}`,{onclick:()=>{y.icon=U,w()}},Rt(U,16)))),x=_("div.rt-devices"),b=()=>x.replaceChildren(...[...v].map(([U,A])=>_("div.rt-room",_("div.rt-room-head",_("b",m.get(U)||U),_("button.pill",{onclick:()=>{for(const N of A)y.lights[N.id]={on:!0,...N.capabilities.includes("brightness")?{brightness:1}:{}};b()}},"All on"),_("button.pill",{onclick:()=>{for(const N of A)y.lights[N.id]={on:!1};b()}},"All off"),_("button.pill",{onclick:()=>{for(const N of A)delete y.lights[N.id];b()}},"Not in scene")),A.map(N=>{const I=y.lights[N.id],et=I?I.on?"on":"off":"skip",at=At=>{At==="skip"?delete y.lights[N.id]:At==="off"?y.lights[N.id]={on:!1}:y.lights[N.id]={on:!0,...N.capabilities.includes("brightness")?{brightness:I?.brightness??1}:{}},b()},ft=et==="on"&&N.capabilities.includes("brightness")?er({min:5,max:100,step:1,value:Math.round((I.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:At=>{y.lights[N.id].brightness=At/100}}).el:null;return _(`div.rt-dev${et!=="skip"?".picked":""}`,{"data-id":N.id},_("div.rt-dev-top",_("span.rt-dev-ic",Rt(N.type,15)),_("span.rt-dev-name",N.name,Kn(N)?null:_("small"," · not linked")),_("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([At,Xt])=>_(`button.pill${et===At?".on":""}`,{onclick:()=>at(At)},Xt)))),ft)})))),k=_("div.disp-seg"),O=_("div.rt-when"),$=()=>{k.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([A,N])=>_(`button.pill${C.kind===A?".on":""}`,{onclick:()=>{C.kind=A,$()}},N)));const U=_("div.disp-seg",Eu.map(([A,N])=>_(`button.pill${C.days.includes(A)?".on":""}`,{onclick:()=>{C.days=C.days.includes(A)?C.days.filter(I=>I!==A):[...C.days,A],C.days.length||(C.days=[A]),$()}},N)));dc(O,C.kind==="time"?_("input.rt-input.rt-time",{type:"time",value:C.at,oninput:A=>{C.at=A.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?_("div.disp-seg",W2.map(A=>_(`button.pill${C.offset===A?".on":""}`,{onclick:()=>{C.offset=A,$()}},A===0?"On time":`${A>0?"+":"−"}${Math.abs(A)} min`))):null,C.kind!=="none"?_("div.field-label",_("span","Days")):null,C.kind!=="none"?U:null)},V=new Set(f.map(U=>U.id)),R=t.on(U=>{if(!x.isConnected){R();return}if(U.type!=="light"||!V.has(U.id))return;const A=f.find(et=>et.id===U.id),N=t.state.lights[U.id];y.lights[U.id]=N.on?{on:!0,...A.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}}:{on:!1},b();const I=x.querySelector(`[data-id="${CSS.escape(U.id)}"]`);I&&(I.scrollIntoView({block:"nearest",behavior:"smooth"}),I.classList.add("flash"),setTimeout(()=>I.classList.remove("flash"),900))}),F=_("button.pill.primary",{onclick:()=>M()},Rt("check",15),"Save");async function M(){if(!y.name.trim()){e.toast("Give the scene a name"),L.focus();return}if(!Object.keys(y.lights).length){e.toast("Pick at least one light (On or Off)");return}F.disabled=!0;try{const U=await bf();U.scenes||=[],y.name=y.name.trim(),y.id||=`${$2(y.name)}_${Math.random().toString(36).slice(2,6)}`;const A={id:y.id,name:y.name,icon:y.icon,lights:y.lights,routine:{when:{...C}}};C.kind==="none"&&(A.routine.when={kind:"none"});const N=U.scenes.findIndex(et=>et.id===y.id);N>=0?U.scenes[N]={...U.scenes[N],...A}:U.scenes.push(A);const I=await Mf(A,t);await Sc(U),e.toast(I.skipped?"Saved in House 3D (Home Assistant automations need an admin)":I.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${I.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){F.disabled=!1,e.toast(`Could not save: ${U?.message||U}`)}}dc(s,_("div.field-label",_("span","Name")),L,_("div.field-label",_("span","Icon")),B,_("div.field-label",_("span","Lights")),_("div.rt-tip",Rt("sparkles",14),_("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),_("div.disp-seg",_("button.pill",{onclick:()=>{y.lights={};for(const U of f){const A=t.state.lights[U.id];A?.on&&(y.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&A.brightness!=null?{brightness:A.brightness}:{}})}b(),e.toast(Object.keys(y.lights).length?`${Object.keys(y.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),_("button.pill",{onclick:()=>{for(const U of f)y.lights[U.id]={on:!1};b()}},"Everything off"),_("button.pill",{onclick:()=>{y.lights={},b()}},"Clear")),x,_("div.field-label",_("span","When")),k,O,_("div.rt-actions",_("button.pill",{onclick:()=>p()},"Cancel"),F)),r.replaceChildren(_("button.pill.primary.rt-save-top",{onclick:()=>M()},Rt("check",15),"Save")),w(),b(),$(),L.focus()}async function S(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const y=await bf();y.scenes=(y.scenes||[]).filter(C=>C.id!==P.id),await Mf(P,t,{remove:!0}),await Sc(y),e.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(y){e.toast(`Could not delete: ${y?.message||y}`)}}return c(),h(),{nodes:d,update(){}}}const hc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},K2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},Z2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Sf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],J2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",wf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",j2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",fc=new Qt("#17274f"),Ps=new Qt,pc=n=>`#${n.getHexString()}`;function mc(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function Q2(n,t){const e=Bn((n-t.min)/(t.max-t.min),0,1);return Ps.set("#1c4fc0").lerp(new Qt("#8a3d12"),e).clone()}function tw(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const u=new Map(t.rooms.map(z=>[z.id,z.name])),c=t.lights.filter(z=>!z.plate&&!z.dumb&&!z.device);let h=new Map,d=new Map;const f=[];function m(z,W){const dt=z.members.filter(Ut=>e.lightCfg.get(Ut)?.critical);if(!dt.length){g.toggle(z,W);return}for(const Ut of z.members)dt.includes(Ut)||e.setLight(Ut,{on:W});te(`${z.name}: left ${dt.map(Ut=>e.lightCfg.get(Ut).name).join(", ")} as it is (critical)`)}let v=0;const p=z=>(z?.link?.id||"").startsWith("media_player.");let g=null,S=new Map;const P=new Map(t.rooms.map(z=>[z.id,z.level])),y=t.levels.length>1,C=_("canvas",{tabindex:-1}),L=_("div.tooltip"),B=_("div.home-sub"),w=_("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:mt},Rt("power",21,2.2)),x=_("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},Rt("settings",17)),b=_("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(b,"scan")},Rt("camera",17)),k=_("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(k,"kiosk")},Rt(hd()?"minimize":"maximize",17)),O=_("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>gt({kind:"routines",tab:"autos"})},Rt("wand",17)),$={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},V=_("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function R(z){const[W,dt]=$[z]||$.auto;V.title=dt,V.dataset.mode=z,V.replaceChildren(Rt(W,17))}R("auto");const F=_("div.weather",{hidden:!0}),M={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},U={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},A=["N","NE","E","SE","S","SW","W","NW"],N=(z,W=0)=>Number.isFinite(Number(z))?Number(z).toFixed(W):null;function I(z){if(!z||t.showWeather===!1){F.hidden=!0;return}F.hidden=!1;const W=N(z.temperature),dt=N(z.windSpeed),Ut=Number.isFinite(Number(z.windBearing))?A[Math.round(Number(z.windBearing)/45)%8]:"",bt=Rt("wxArrow",12,2.2);Ut&&(bt.style.transform=`rotate(${(Number(z.windBearing)+180)%360}deg)`);const yt=(t.city||z.city||"").trim(),Ct=[yt?_("span.wx-city",{title:"City"},Rt("pin",13),yt):null,_("span.wx-now",Rt(M[z.condition]||"wxCloud",17),_("b",W!=null?`${W}°`:"–"),_("span.wx-cond",U[z.condition]||z.condition)),dt!=null?_("span.wx-item",{title:"Wind"},Rt("wind",14),`${dt} ${z.windUnit}`,Ut?_("span.wx-dir",bt,Ut):null):null,N(z.humidity)!=null?_("span.wx-item",{title:"Humidity"},Rt("dry",14),`${N(z.humidity)}%`):null].filter(Boolean);F.replaceChildren(...Ct),F.title=z.name?`Weather: ${z.name}`:"Weather"}const et=_("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(et,"layout")},Rt("split",17)),at=_("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(at,"agent")},Rt("sparkles",13,2.2),_("span","AI")),ft=_("div.scenes"),At=_("div.groups");At.style.display="none";const Xt=_("div.rooms"),K=_("span.title"),nt=_("div.grid"),St=_("section.panel",ft,At,Xt,_("div.list-head",K,_("button.pill",{onclick:()=>ht(!0)},"All on"),_("button.pill",{onclick:()=>ht(!1)},"All off")),_("div.devices",nt));t.hideRoomList&&St.classList.add("no-list");const Zt=_("section.sheet.hidden");Zt.inert=!0;const Lt=_("div.panel-toast");function te(z,W=null){Lt.replaceChildren(...W?[_("span.toast-ai",Rt("sparkles",13,2.2),W),_("span",z)]:[z]),Lt.classList.toggle("ai",!!W),Lt.classList.add("show"),clearTimeout(Lt.timer),Lt.timer=setTimeout(()=>Lt.classList.remove("show"),3200)}const Oe=_("div.confirm.hidden"),fe=_("div.ring.hidden"),we=new Map,He=_("div.floors",{role:"group","aria-label":"Floors",hidden:!y},t.levels.map(z=>{const W=_("span.count.zero","0"),dt=_("button.floor",{"aria-label":z.name,onclick:()=>{pt(z.id)}},_("span",z.name),W);return we.set(z.id,{b:dt,count:W}),dt})),xe=_("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Rt("fit",15,2)),_e=_("div.card-clip",_("div.stage",C,He,xe),_("div.tint"),_("header.top",_("div.home",_("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>X()},Rt("home",17)),_("div",_("div.home-name",t.name),B)),at,k,et,b,V,O,x,w),_("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),F,L,St,Zt,Lt,Oe,fe),Ae=_("div.card.booting",_("div.notch"),_e);n.replaceChildren(Ae);const cn=new Map;for(const z of t.scenes){const W=_("button.scene",{onclick:()=>{e.applyScene(z.id)}},Rt(z.icon,19),z.name);cn.set(z.id,W),ft.append(W)}ft.append(_("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{gt({kind:"routines"})}},Rt("plus",19),"New"));const Ge="house3d:room",Je=120*1e3,Q=()=>{try{return localStorage.getItem(Ge)||null}catch{return null}},Qe=z=>{try{z?localStorage.setItem(Ge,z):localStorage.removeItem(Ge)}catch{}};let Re=Date.now();for(const z of["pointerdown","keydown","wheel"])n.addEventListener(z,()=>{Re=Date.now()},{capture:!0,passive:!0});function X(){a.sheet&&ie(),a.room!=="all"&&lt("all"),l?.resetView()}function T(){const z=Q();z&&st.has(z)&&a.room!==z&&lt(z)}setInterval(()=>{!a.sheet&&Q()&&Date.now()-Re>Je&&T()},15e3);const st=new Map;for(const z of[{id:"all",name:"All"},...t.rooms.filter(W=>!W.hidden&&W.active!==!1)]){const W=_("span.count.zero","0"),dt=_("button.room",{onclick:()=>{lt(z.id)}},z.name,W);st.set(z.id,{b:dt,count:W}),Xt.append(dt)}function lt(z){z!=="all"&&!st.has(z)||(a.room===z&&(z="all"),a.room=z,Nt(),Vn(),st.get(z).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(z==="all"?null:{kind:"room",id:z}))}function pt(z){a.room!=="all"&&P.get(a.room)!==z&&(a.room="all",Nt()),l?.setLevel(z),Dt(z)}function Dt(z){a.level!==z&&(a.level=z,y&&a.room==="all"&&Nt(),Vn())}function Bt(z){return a.room==="all"||z.room===a.room}function ht(z){if(a.room==="all"){e.setAllLights(z);return}for(const W of c)W.room===a.room&&!W.critical&&e.setLight(W.id,{on:z})}function mt(){if(Object.values(r.lights).some(W=>W.on)||Object.values(r.acs).some(W=>W.on)){e.setAllLights(!1);for(const W of Object.keys(r.acs))e.acCfg.get(W).critical||e.setAC(W,{on:!1})}else e.setAllLights(!0)}const It=new Map;function re(z){const W=z.capabilities.includes("brightness"),dt=()=>z.capabilities.length>0||p(z)||h.has(z.id),Ut=_("div.tile-sub"),bt=Xn?null:_("button.tile-more",{"aria-label":`${z.name} settings`,onclick:H=>{H.stopPropagation(),gt({kind:"light",id:z.id})}},Rt("sliders",15)),yt=_(`div.tile${W?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":z.name},_("div.bubble",Rt(z.plate||z.device||z.capabilities.length?z.type:"plug",19)),_("div.tile-text",_("div.tile-name",z.name),Ut),z.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Rt("lock",14,2.2)):null,bt,_("div.tile-level"));let Ct=null;yt.addEventListener("pointerdown",H=>{if(H.target.closest(".tile-more")||H.button!==0)return;yt.setPointerCapture(H.pointerId);const j=r.lights[z.id];Ct={x:H.clientX,y:H.clientY,start:j.on?j.brightness:0,moved:!1,step:null},yt.classList.add("pressed"),Xn&&dt()&&(Ct.hold=setTimeout(()=>{!Ct||Ct.moved||(Ct=null,yt.classList.remove("pressed"),gt({kind:"light",id:z.id}))},420))}),yt.addEventListener("pointermove",H=>{if(!Ct)return;const j=H.clientX-Ct.x;if(Math.hypot(j,H.clientY-Ct.y)>8&&clearTimeout(Ct.hold),!Ct.moved&&W&&Math.abs(j)>6&&Math.abs(j)>Math.abs(H.clientY-Ct.y)&&(Ct.moved=!0,yt.classList.add("dragging")),Ct.moved){const Z=Bn(Ct.start+j/yt.clientWidth,0,1),J=Math.round(Z*20);J!==Ct.step&&(Ct.step,Ct.step=J),e.setLight(z.id,Z<.04?{on:!1}:{on:!0,brightness:Z})}});const E=H=>{if(!Ct)return;const j=!Ct.moved&&H.type==="pointerup";clearTimeout(Ct.hold),Ct=null,yt.classList.remove("pressed","dragging"),j&&ne(z.id)};return yt.addEventListener("pointerup",E),yt.addEventListener("pointercancel",E),yt.addEventListener("keydown",H=>{(H.key===" "||H.key==="Enter")&&(H.preventDefault(),ne(z.id))}),{el:yt,cfg:z,kind:"light",update(){const H=r.lights[z.id];yt.classList.toggle("on",H.on),yt.style.setProperty("--c",pc(Pa(H,Ps))),yt.style.setProperty("--level",H.on?String(H.brightness):"0");const j=d.get(z.id),Z=j?`${mc(z,H)} · off in ${Tp(j.left)}`:mc(z,H);Ut.textContent=a.room==="all"&&!Xn?`${Z} · ${u.get(z.room)}`:Z,yt.classList.toggle("timing",!!j),bt&&(bt.hidden=!dt())}}}function Gt(z){const W=_("div.tile-sub"),dt=_("div.value"),Ut=_("div.bubble"),bt=E=>H=>{H.stopPropagation();const j=r.acs[z.id];e.setAC(z.id,{on:!0,target:j.target+E})},yt=_("div.tile.ac",{role:"button",tabindex:0,"aria-label":z.name,onclick:()=>gt({kind:"ac",id:z.id})},Ut,_("div.tile-text",_("div.tile-name",z.name),W),z.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Rt("lock",14,2.2)):null,_("div.stepper",_("button",{"aria-label":"Cooler",onclick:bt(-1)},Rt("minus",15,2.2)),dt,_("button",{"aria-label":"Warmer",onclick:bt(1)},Rt("plus",15,2.2))),_("button.mini-power",{"aria-label":`${z.name} power`,onclick:E=>{E.stopPropagation();const H=!r.acs[z.id].on;ut(z,H,()=>{e.setAC(z.id,{on:H})})}},Rt("power",16,2.2)));yt.addEventListener("keydown",E=>{E.key==="Enter"&&gt({kind:"ac",id:z.id})});let Ct=null;return{el:yt,cfg:z,kind:"ac",update(){const E=r.acs[z.id];yt.classList.toggle("on",E.on),yt.classList.toggle("idle",E.on&&E.idle),yt.style.setProperty("--c",kn[E.mode]),Ct!==E.mode&&(Ut.replaceChildren(Rt(z.type==="thermostat"?"thermo":E.mode,19)),Ct=E.mode),dt.textContent=`${E.target}°`,W.textContent=`${E.on?E.idle?"Idle":hc[E.mode]:"Off"} · Room ${E.roomTemp.toFixed(Xn?0:1)}°`}}}for(const z of t.acs)It.set(z.id,Gt(z));const Ft=new Set(t.lights.filter(z=>Kn(z)).map(z=>z.id)),oe=new Set(t.lights.filter(z=>z.plate).map(z=>z.id)),ue=z=>z.plate?Ft.has(z.id):z.dumb?Ft.has(z.poweredBy)&&oe.has(z.poweredBy):!0;for(const z of t.lights)ue(z)&&It.set(z.id,re(z));function ne(z){const W=e.lightCfg.get(z);ut(W,!r.lights[z].on,()=>{l?.lights.get(z)?.bump(),e.toggleLight(z)})}const it=z=>["tv","soundbar"].includes(z?.type)||(z?.link?.id||"").startsWith("media_player."),Vt=(z,W)=>z?.confirm===!0||it(z)&&z?.confirm!==!1||!W&&z?.confirmOff===!0;function ut(z,W,dt){if(!Vt(z,W)){dt();return}const Ut=()=>{Oe.classList.add("hidden"),Oe.replaceChildren()};Oe.replaceChildren(_("div.confirm-box",_("div.confirm-title",`Turn ${z.name} ${W?"on":"off"}?`),_("div.confirm-actions",_("button.pill",{onclick:Ut},"Cancel"),_("button.pill.primary",{onclick:()=>{Ut(),dt()}},W?"Turn on":"Turn off")))),Oe.classList.remove("hidden"),Oe.onclick=bt=>{bt.target===Oe&&Ut()}}function Nt(){const z=[];let W=0;const dt=bt=>{bt.el.style.setProperty("--i",W++),z.push(bt.el)},Ut=[...t.levels].sort((bt,yt)=>(yt.id===a.level)-(bt.id===a.level));for(const bt of Ut){const yt=z.length;for(const Ct of t.rooms){if(Ct.level!==bt.id||a.room!=="all"&&Ct.id!==a.room)continue;const E=[...It.values()].filter(H=>H.cfg.room===Ct.id);E.length&&(a.room==="all"&&z.push(_("div.group-label",Ct.name)),E.filter(H=>H.kind==="ac").forEach(dt),E.filter(H=>H.kind==="light").forEach(dt))}y&&a.room==="all"&&z.length>yt&&z.splice(yt,0,_("div.level-label",bt.name))}z.length?Xn&&t.lights.some(bt=>bt.capabilities.length&&Bt(bt))&&z.push(_("div.grid-hint","Touch and hold a light for brightness and colour")):z.push(_("div.group-label","No devices in this room yet")),nt.replaceChildren(...z),nt.parentElement.scrollTop=0}let Wt=null;function gt(z){a.sheet=z,z.kind==="group"&&g?.show(S.get(z.id),!0),Wt=z.kind==="routines"?Y2(t,e,{sheetHead:ee,toast:te,close:ie},{tab:z.tab||"scenes"}):z.kind==="display"?un():z.kind==="ac"?Fe(z.id):z.kind==="group"?ei(z.id):p(e.lightCfg.get(z.id))?yi(z.id):zi(z.id),clearInterval(v),Wt.live&&(v=setInterval(()=>Wt?.update(),1e3)),Zt.replaceChildren(...Wt.nodes),St.classList.add("hidden"),Zt.classList.remove("hidden"),St.inert=!0,Zt.inert=!1,Ae.classList.add("detail"),Hi(),z.kind!=="display"&&z.kind!=="routines"&&i(z.kind==="ac"?z:{kind:"room",id:e.lightCfg.get(z.kind==="group"?S.get(z.id).members[0]:z.id).room}),Vn()}function ie(){return a.sheet?(clearInterval(v),a.sheet.kind==="group"&&g?.show(S.get(a.sheet.id),!1),a.sheet=null,Wt=null,Zt.classList.add("hidden"),St.classList.remove("hidden"),St.inert=!1,Zt.inert=!0,Ae.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),Vn(),!0):!1}function ee(z,W,dt){return _("div.sheet-head",_("button.round",{"aria-label":"Back",onclick:ie},Rt("back",19,2.2)),_("div.sheet-title",_("div.sheet-name",z),W),dt)}function Ie(z){const W=_("span.num"),dt=_("div.big",W,_("small",z));let Ut=null;return{el:dt,set(bt,yt){dt.classList.toggle("off",yt),bt!==Ut&&(Ut!==null&&(W.classList.remove("tick-up","tick-down"),W.offsetWidth,W.classList.add(bt>Ut?"tick-up":"tick-down")),W.textContent=bt,Ut=bt)}}}function Fe(z){const W=e.acCfg.get(z),dt=()=>r.acs[z],Ut=xt=>e.setAC(z,xt),bt=e.acCfg.get(z),yt=_("div.sheet-sub"),Ct=_("button.round.power",{"aria-label":"Power",onclick:()=>{const xt=!dt().on;ut(bt,xt,()=>{Ut({on:xt})})}},Rt("power",21,2.2)),E=Ie("°C"),H=_("button.toggle-chip",{onclick:()=>{Ut({eco:!dt().eco})}},Rt("leaf",17),"Eco Mode",_("span.switch")),j=er({min:W.min,max:W.max,value:dt().target,gradient:J2,labels:[`${W.min}°`,`${W.max}°`],onInput:xt=>Ut({on:!0,target:xt})}),Z=()=>e.acFeatures(z),J=(xt,kt,de,Pe,Kt)=>{const se=_("div.option-value");let Tt=_("span");const Mt=_("button.option",{onclick:()=>{Mt.classList.add("open"),lb(_e,Mt,Pe().map(Ot=>({label:de[Ot],selected:dt()[xt]===Ot,icon:dt()[xt]===Ot?Rt("check",16,2.4):null,action:()=>{Ut(xt==="mode"?{on:!0,mode:Ot}:{[xt]:Ot})}})),{onClose:()=>Mt.classList.remove("open")})}},Tt,_("span.corner",Rt("down",15,2.2)),_("div.option-label",kt),se);let $t=null;return{el:Mt,update(){se.textContent=de[dt()[xt]];const Ot=Kt||dt().mode;if($t!==Ot){const Ve=Rt(Ot,24,1.6);Tt.replaceWith(Ve),Tt=Ve,$t=Ot}}}},vt=J("mode","Mode",hc,()=>Z().modes,null),wt=J("fan",Xn?"Fan":"Fan speed",K2,()=>Z().fans,"fan"),Et=J("swing","Airflow",Z2,()=>H0,"wind"),Pt=_("div.option-value"),zt=_("button.option",{onclick:()=>{Ut({sleep:!dt().sleep})}},Rt("moon",24,1.6),_("span.corner.dot"),_("div.option-label","Sleep"),Pt),ce=_("div.options",vt.el,wt.el,zt,Et.el);return{nodes:[ee(W.name,yt,Ct),_("div.readout",E.el,H),_("div.slider-row",_("button.round",{"aria-label":"Cooler",onclick:()=>{Ut({on:!0,target:dt().target-1})}},Rt("minus",18,2.2)),j.el,_("button.round",{"aria-label":"Warmer",onclick:()=>{Ut({on:!0,target:dt().target+1})}},Rt("plus",18,2.2))),ce],update(){const xt=dt(),kt=Z(),de=[[vt.el,kt.modes.length>0],[wt.el,kt.fans.length>0],[zt,kt.sleep],[Et.el,kt.swing]];for(const[Pe,Kt]of de)Pe.hidden=!Kt;H.hidden=!kt.eco,ce.style.gridTemplateColumns=`repeat(${de.filter(([,Pe])=>Pe).length||1}, 1fr)`,Ct.classList.toggle("on",xt.on),yt.replaceChildren(Rt("thermo",14),"Room ",_("b",`${xt.roomTemp.toFixed(1)}°C`),_("span.live",{style:{background:xt.on?kn[xt.mode]:"rgba(255,255,255,.25)",boxShadow:xt.on&&!xt.idle?`0 0 8px ${kn[xt.mode]}`:"none"}})),E.set(xt.target,!xt.on),j.set(xt.target),H.classList.toggle("on",xt.eco),vt.update(),wt.update(),Et.update(),zt.classList.toggle("active",xt.sleep),Pt.textContent=xt.sleep?"On":"Off"}}}function un(){const z=_("div.sheet-sub"),W=()=>l?l.graphics:Qn();let dt=null;const Ut=Tt=>{Mu(Tt),Wa(),l?.setGraphics(Tt)&&te("This one takes effect after a refresh (button below)"),se.update()},bt=(Tt,Mt,$t)=>{const Ot=_("div.disp-seg");return{el:Ot,draw:()=>Ot.replaceChildren(...Tt.map(([dn,be])=>_(`button.pill${Mt()===dn?".on":""}`,{onclick:()=>{$t(dn)}},be)))}},yt=(()=>{const Tt=_("button.disp-toggle",{onclick:()=>{Ut({maxFps:(W().maxFps||0)>0?0:60})}},_("span.disp-knob"),_("span",_("b","Lock to 60 fps"),_("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Tt,draw:()=>Tt.classList.toggle("on",(W().maxFps||0)>0)}})(),Ct=(Tt,Mt,$t)=>{const Ot=_("button.disp-toggle",{onclick:()=>{Ut({[Tt]:!W()[Tt]})}},_("span.disp-knob"),_("span",_("b",Mt),$t?_("small",$t):null));return{el:Ot,draw:()=>Ot.classList.toggle("on",!!W()[Tt])}},E=bt([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],Up,Tt=>{jM(Tt),se.update()}),H=bt([[null,"Whole home"],...[...st.keys()].filter(Tt=>Tt!=="all").map(Tt=>[Tt,u.get(Tt)])],Q,Tt=>{Qe(Tt),Tt&&T(),se.update()}),j=bt([["low","Low power"],["full","Full"],["device","Device default"]],()=>Fp()?Object.entries(yu).find(([,Tt])=>Object.entries(Tt).every(([Mt,$t])=>Qn()[Mt]===$t))?.[0]||null:"device",Tt=>{const Mt=Tt==="device"?tb():Mu(yu[Tt]);Wa(),l?.setGraphics({...Mt})&&te("This one takes effect after a refresh (button below)"),se.update()}),Z=bt([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>Qn().pixelRatio,Tt=>Ut({pixelRatio:Tt})),J=bt([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>Qn().motionPixelRatio>0?Qn().motionPixelRatio:null,Tt=>Ut({motionPixelRatio:Tt})),vt=bt([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>Qn().sharpFade??0,Tt=>Ut({sharpFade:Tt})),wt=bt([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>Qn().sunDetail,Tt=>Ut({sunDetail:Tt})),Et=bt([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>Qn().lampShadowCap,Tt=>Ut({lampShadowCap:Tt})),Pt=bt([[0,"Off"],[4,"4×"]],()=>Qn().glowSamples,Tt=>Ut({glowSamples:Tt})),zt=[yt,Ct("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Ct("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Ct("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Ct("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Ct("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],ce=[Ct("glow","Glow","bloom around lit lamps"),Ct("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Ct("sunShadows","Sun shadows"),Ct("windowLight","Window light","soft daylight beams"),Ct("antialias","Smooth edges","MSAA; after a refresh"),Ct("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],xt=_("span.disp-fps","—"),kt=_("p.timer-note.disp-note.disp-fault"),de=_("button.pill",{onclick:async()=>{l&&(de.disabled=!0,xt.textContent="measuring for 4 s…",dt=l.bench?await l.bench(4):{fps:await l.measure(3)},de.disabled=!1,se.update())}},Rt("activity",14),"Benchmark"),Pe=_("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Rt("rotate",14),"Refresh dashboard (load updates)"),se={nodes:[ee("Display",z,null),_("div.field-label",_("span","Layout")),E.el,_("div.field-label",_("span","Room on this device")),H.el,_("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),_("div.field-label",_("span","Graphics on this device")),j.el,_("div.field-label",_("span","Resolution when still (pixels per screen point)")),Z.el,_("div.field-label",_("span","Resolution while moving")),J.el,_("div.field-label",_("span","Sharpen after moving")),vt.el,_("div.disp-toggles",ce.map(Tt=>Tt.el)),_("div.field-label",_("span","Sun shadow detail")),wt.el,_("div.field-label",_("span","Performance")),_("div.disp-toggles",zt.map(Tt=>Tt.el)),_("div.field-label",_("span","Lamps casting shadows, at most")),Et.el,_("div.field-label",_("span","Glow smoothing (MSAA; costly on old tablets)")),Pt.el,_("div.disp-row",de,xt),kt,Pe,_("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Tt=W();E.draw(),H.draw(),j.draw(),Z.draw(),J.draw(),vt.draw(),wt.draw(),Et.draw(),Pt.draw();for(const Ot of[...ce,...zt])Ot.draw();z.replaceChildren(`${ts.gpu||"GPU unknown"} · started ${ts.low?"low power":"full"} (${ts.source})`),kt.hidden=!Tt.fault,kt.textContent=Tt.fault?`Graphics fallback: ${Tt.fault}. Refresh to try again.`:"";const Mt=Tt.size?`${Tt.size[0]}×${Tt.size[1]}`:"",$t=dt;xt.textContent=$t==null?`drawing ${Mt} at ${Tt.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${$t.fps} fps`,$t.frameP90!=null?`p90 ${$t.frameP90} ms`:null,$t.calls!=null?`${$t.calls} draws`:null,$t.cpuMed!=null?`CPU ${$t.cpuMed} ms`:null,$t.renderPixelRatio?`while moving at ${$t.renderPixelRatio}× (${Mt})`:`${Mt} at ${Tt.drawnPixelRatio}×`,$t.fastShaders?`fast shaders ${Object.values($t.fastShaders).filter(Boolean).length}/${Object.keys($t.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return se}const Cn={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},ki=z=>z?.tvColour?{...z.tvColour}:{...Cn},_s=z=>z?.tvColour?t.lights.find(W=>W.id===z.tvColour.light&&W.follow):t.lights.find(W=>W.follow),Gs=()=>t.lights.filter(z=>(z.capabilities||[]).includes("color")&&z.link?.service==="homeassistant"&&String(z.link.id||"").startsWith("light.")),Gn=z=>!!nn(`script.lamp_step_${String(z).split(".")[1]}`)||/KAJPLATS/i.test(Sd(z));function xs(z){let W=!1;for(const dt of t.lights){if(dt.type!=="tv")continue;const Ut=_s(dt),bt=nn(ki(dt).target)?.state;if(!(!Ut||!bt)){if(bt===z.link?.id)return Ut.follow;Ut.id===z.id&&(W=!0)}}return W?null:z.follow||null}function Bi(z){const W=ki(z);if(!nn(W.interval)&&!nn(W.band))return null;const dt=_s(z),Ut=(Kt,se)=>rs("input_number","set_value",{value:se},Kt).catch(Tt=>te(Tt.message||String(Tt))),bt=Kt=>t.lights.find(se=>se.link?.id===Kt)?.name||nn(Kt)?.attributes?.friendly_name||Kt,yt=()=>nn(W.target)?nn(W.target).state:null,Ct=_("b"),E=dt?_("button.disp-toggle",{onclick:Kt=>{Kt.currentTarget.classList.toggle("on"),rs("input_boolean","toggle",{},dt.follow).catch(se=>te(se.message||String(se)))}},_("span.disp-knob"),_("span",Ct,_("small","takes the colour of the top of the screen"))):null,H=async Kt=>{const se=nn(W.target)?.attributes?.options||[];try{se.includes(Kt)||await rs("input_select","set_options",{options:[...se,Kt]},W.target),await rs("input_select","select_option",{option:Kt},W.target)}catch(Tt){te(Tt.message||String(Tt))}},j=_("div.field-label",_("span","Light that follows")),Z=_("div.tv-target");let J=null;const vt=()=>{const Kt=yt();j.style.display=Z.style.display=Kt==null?"none":"";const se=Gs(),Tt=JSON.stringify([Kt,se.map($t=>[$t.id,$t.name])]);if(Kt==null||Tt===J)return;J=Tt;const Mt=se.filter(($t,Ot)=>se.findIndex(Ve=>Ve.link.id===$t.link.id)===Ot).map($t=>[$t.link.id,$t.name]);if(Mt.some(([$t])=>$t===Kt)||Mt.push([Kt,bt(Kt)]),Mt.length<=4)Z.replaceChildren(_("div.disp-seg",...Mt.map(([$t,Ot])=>_(`button.pill${$t===Kt?".on":""}`,{onclick:()=>{H($t)}},Ot))));else{const $t=_("select.media-select",{"aria-label":"Light that follows",onchange:()=>H($t.value)},...Mt.map(([Ot,Ve])=>_("option",{value:Ot},Ve)));$t.value=Kt,Z.replaceChildren($t)}},wt=(Kt,se)=>{const Tt=_("div.disp-seg");let Mt=null;return{row:Tt,draw:()=>{const Ot=Number(nn(Kt)?.state);Ot!==Mt&&(Mt=Ot,Tt.replaceChildren(...se.map(([Ve,dn])=>_(`button.pill${Ot===Ve?".on":""}`,{onclick:()=>{Ut(Kt,Ve)}},dn))))}}},Et=wt(W.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Pt=wt(W.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),zt=wt(W.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ce=_("div.field-label",_("span","Fade")),xt=_("p.timer-note","This lamp can’t fade; steps only."),kt=_("span"),de=_("span");return{el:_("div.tv-colour",E,j,Z,_("div.field-label",_("span","Colour sampled every"),kt),Et.row,_("div.field-label",_("span","Top band of the picture"),de),Pt.row,_("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){E?.classList.toggle("on",nn(dt.follow)?.state==="on");const Kt=yt();E&&(Ct.textContent=`${Kt?bt(Kt):dt.name} follows the picture`),vt();const se=!!(Kt&&nn(W.fade)),Tt=se&&!Gn(Kt);ce.style.display=zt.row.style.display=Tt?"":"none",xt.style.display=se&&!Tt?"":"none",se&&!Tt&&(xt.textContent=/KAJPLATS/i.test(Sd(Kt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),Tt&&zt.draw(),Et.draw(),Pt.draw();const Mt=Number(nn(W.interval)?.state),$t=Number(nn(W.band)?.state);kt.textContent=Number.isFinite(Mt)?Mt===0?"as fast as it can":`${Mt} s + sampling`:"—",de.textContent=Number.isFinite($t)?`top ${$t} %`:"—"}}}function yi(z){const W=e.lightCfg.get(z),dt=W.link.id,Ut=()=>nn(dt),bt=(be,Te)=>Rr(dt,be,Te).catch(me=>te(`${W.name}: ${me.message||me.code||me}`)),yt=_("div.sheet-sub"),Ct=_("button.round.power",{"aria-label":"Power",onclick:()=>ne(z)},Rt("power",21,2.2)),E=Ie("%"),H=[ee(W.name,yt,Ct),_("div.readout",E.el)];let j=0;const Z=er({min:0,max:100,value:Math.round((Ut()?.attributes?.volume_level??0)*100),gradient:wf,detent:5,onInput:be=>{j=Date.now(),E.set(be,!1),clearTimeout(Z.t),Z.t=setTimeout(()=>bt("volume_set",{volume_level:be/100}),150)}}),J=_("button.round",{"aria-label":"Mute",onclick:()=>{bt("volume_mute",{is_volume_muted:!Ut()?.attributes?.is_volume_muted})}},Rt("speaker",18)),vt=_("div.slider-row",J,Z.el,_("button.round",{"aria-label":"Louder",onclick:()=>{bt("volume_up")}},Rt("plus",18))),wt=_("div.media-transport",_("button.round",{"aria-label":"Previous",onclick:()=>bt("media_previous_track")},Rt("skipBack",18,2.2)),_("button.round.play",{"aria-label":"Play or pause",onclick:()=>{bt("media_play_pause")}},Rt("play",20,2.2)),_("button.round",{"aria-label":"Next",onclick:()=>bt("media_next_track")},Rt("skipFwd",18,2.2))),Et=wt.children[1],Pt=_("select.media-select",{onchange:()=>bt("select_source",{source:Pt.value})}),zt=_("select.media-select",{onchange:()=>bt("select_sound_mode",{sound_mode:zt.value})}),ce=_("label.media-field",_("span","Input"),Pt),xt=_("label.media-field",_("span","Sound mode"),zt),kt=_("div.sheet-note");let de=null,Pe=null,Kt=null,se=null,Tt=null,Mt=null;if(W.remote||W.volumeScript){const be=ze=>rs("remote","send_command",{command:ze},W.remote).catch(fn=>te(`Remote: ${fn.message||fn.code||fn}`)),Te=ze=>(W.volumeScript?rs("script",W.volumeScript.replace(/^script\./,""),{steps:ze}):Rr(dt,ze>0?"volume_up":"volume_down")).catch(fn=>te(`Volume: ${fn.message||fn.code||fn}`)),me=(ze,fn,ni,Vs="")=>{let Ms=0;const Ws=()=>{clearInterval(Ms),Ms=0};return _(`button.round${Vs}`,{"aria-label":ze,onpointerdown:bs=>{bs.preventDefault(),ni(),Ws(),Ms=setInterval(ni,260)},onpointerup:Ws,onpointerleave:Ws,onpointercancel:Ws,oncontextmenu:bs=>bs.preventDefault()},fn)},ke=(ze,fn,ni,Vs="")=>_(`button.round${Vs}`,{"aria-label":ze,onclick:()=>{ni()}},fn);Pe=W.volumeScript?t.lights.find(ze=>ze.type==="soundbar"&&ze.room===W.room&&ze.link?.service==="homeassistant"&&ze.link.id.startsWith("media_player."))?.link.id||null:dt;const en=Pe;Kt=_("div.vol-track",_("i.vol-fill")),se=_("span.vol-pct",""),Tt=_("button.vol-mute",{"aria-label":"Mute",onclick:()=>{en&&Rr(en,"volume_mute",{is_volume_muted:!nn(en)?.attributes?.is_volume_muted}).catch(ze=>te(`Mute: ${ze.message||ze.code||ze}`))}},Rt("volume",20,2));let pe=null;const je=ze=>{const fn=Kt.getBoundingClientRect();return Bn(1-(ze.clientY-fn.top)/fn.height,0,1)},hn=ze=>{j=Date.now(),Kt.style.setProperty("--v",String(ze)),se.textContent=`${Math.round(ze*100)}%`};Kt.addEventListener("pointerdown",ze=>{!en||nn(en)?.attributes?.volume_level==null||(ze.preventDefault(),Kt.setPointerCapture(ze.pointerId),pe=!0,hn(je(ze)))}),Kt.addEventListener("pointermove",ze=>{pe&&hn(je(ze))});const Wn=ze=>{if(!pe)return;pe=null;const fn=je(ze);hn(fn),Rr(en,"volume_set",{volume_level:Math.round(fn*100)/100}).catch(ni=>te(`Volume: ${ni.message||ni.code||ni}`))};Kt.addEventListener("pointerup",Wn),Kt.addEventListener("pointercancel",()=>{pe=null});const os=W.remote?_("div.dpad-ring",me("Up",Rt("up",26,2.4),()=>be("DPAD_UP"),".arrow.up"),me("Left",Rt("back",26,2.4),()=>be("DPAD_LEFT"),".arrow.left"),me("Right",Rt("next",26,2.4),()=>be("DPAD_RIGHT"),".arrow.right"),me("Down",Rt("down",26,2.4),()=>be("DPAD_DOWN"),".arrow.down"),ke("OK",_("span","OK"),()=>be("DPAD_CENTER"),".ok")):null;Mt=W.remote?ke("Play or pause",Rt("play",20,2.2),()=>be("MEDIA_PLAY_PAUSE")):null;const br=W.remote?_("div.remote-keys",ke("Back",Rt("undo",20,2.2),()=>be("BACK")),ke("Home",Rt("home",20,2),()=>be("HOME")),Mt):null;de=_("div.remote-body",_("div.remote-main",os,br),_("div.vol-pill",Tt,me("Volume up",Rt("plus",20,2.4),()=>Te(1),".vol-key"),Kt,me("Volume down",Rt("minus",20,2.4),()=>Te(-1),".vol-key"),se))}const $t=W.type==="tv"?Bi(W):null,Ot=_("div.field-label",_("span","Volume")),Ve=_("div.field-label",_("span","Playback"));H.push(...de?[_("div.field-label",_("span","Remote")),de]:[],Ot,vt,Ve,wt,...$t?[_("div.field-label",_("span","Backlight from the picture")),$t.el]:[],ce,xt,kt);const dn=(be,Te,me)=>{const ke=JSON.stringify(Te);be.dataset.key!==ke&&(be.dataset.key=ke,be.replaceChildren(...Te.map(en=>_("option",{value:en},en)))),me!=null&&document.activeElement!==be&&(be.value=me)};return{nodes:H,live:!0,update(){const be=Ut(),Te=be?.attributes||{},me=r.lights[z].on;Ct.classList.toggle("on",me);const ke=[Te.app_name,Te.media_title].filter(Boolean).join(" · ");yt.replaceChildren(u.get(W.room)," · ",_("b",be?be.state==="unavailable"?"Offline":be.state[0].toUpperCase()+be.state.slice(1):"Not found"),ke?` · ${ke}`:"");const pe=Te.volume_level!=null&&!W.volumeScript&&!de;vt.style.display=Ot.style.display=pe?"":"none",pe&&Date.now()-j>2500&&(Z.set(Math.round(Te.volume_level*100)),E.set(Math.round(Te.volume_level*100),!me||Te.is_volume_muted)),pe||E.set(me?100:0,!me),H[1].style.display=de?"none":"",J.classList.toggle("on",!!Te.is_volume_muted);const je=be?.state==="playing";Et.replaceChildren(Rt(je?"pause":"play",20,2.2)),Mt?.replaceChildren(Rt(je?"pause":"play",20,2.2));const hn=["playing","paused","buffering"].includes(be?.state)||!!Te.media_title;if(Ve.style.display=wt.style.display=hn?"":"none",Kt){const Wn=Pe?nn(Pe)?.attributes||{}:{},os=Wn.volume_level!=null;Kt.classList.toggle("unknown",!os),os&&Date.now()-j>2500&&(Kt.style.setProperty("--v",String(Wn.volume_level)),se.textContent=Wn.is_volume_muted?"muted":`${Math.round(Wn.volume_level*100)}%`),os||(se.textContent=""),Tt.replaceChildren(Rt(Wn.is_volume_muted?"muted":"volume",20,2)),Tt.classList.toggle("on",!!Wn.is_volume_muted)}ce.style.display=Array.isArray(Te.source_list)&&Te.source_list.length?"":"none",Array.isArray(Te.source_list)&&dn(Pt,Te.source_list,Te.source),xt.style.display=Array.isArray(Te.sound_mode_list)&&Te.sound_mode_list.length?"":"none",Array.isArray(Te.sound_mode_list)&&dn(zt,Te.sound_mode_list,Te.sound_mode),kt.textContent=be?`${dt}${Te.source?` · input ${Te.source}`:""}`:`${dt} is not in Home Assistant right now`,$t?.update()}}}function ei(z){const W=S.get(z),dt=W.members.filter(yt=>r.lights[yt]),Ut=[...new Set(dt.flatMap(yt=>e.lightCfg.get(yt).capabilities))],bt=()=>r.lights[dt.find(yt=>r.lights[yt].on)||dt[0]];return zi(dt[0],{name:W.name,caps:Ut,s:bt,set:yt=>{for(const Ct of dt)e.setLight(Ct,yt)},toggle:()=>{const yt=!dt.some(Ct=>r.lights[Ct].on);m(W,yt)},sub:()=>{const yt=dt.filter(Ct=>r.lights[Ct].on).length;return[`Group · ${dt.length} lamps`," · ",_("b",yt?`${yt} on`:"Off")]}})}function Mi(z){const W=h.get(z);if(!W)return null;const dt=_("span.timer-text"),Ut=_("i"),bt=(Z,J,vt,wt)=>rs(Z,J,vt,wt).catch(Et=>te(Et.message||String(Et))),yt=[_("div.timer-line",Rt("clock",15,2.2),dt),_("div.timer-bar",Ut)];let Ct=null,E=null;const H=W.tplink;if(H?.enabled||H?.minutes){const Z=[];if(H.enabled&&(Ct=_("button.disp-toggle.timer-auto",{onclick:()=>{bt("switch","toggle",{},H.enabled)}},_("span.disp-knob"),_("span",_("b","Auto-off"),_("small","the plug switches itself off after a while"))),Z.push(Ct)),H.minutes){E=_("span.timer-mins");const J=vt=>()=>{const wt=nn(H.minutes),Et=wt?.attributes||{},Pt=Math.min(Et.max??1440,Math.max(Et.min??1,(Number(wt?.state)||0)+vt));bt("number","set_value",{value:Pt},H.minutes)};Z.push(_("div.timer-step",_("button.round",{"aria-label":"15 minutes less",onclick:J(-15)},Rt("minus",16,2.4)),E,_("button.round",{"aria-label":"15 minutes more",onclick:J(15)},Rt("plus",16,2.4))))}yt.push(...Z)}if(W.countdown){const Z=()=>nn(W.countdown),J=()=>({s:1,sec:1,min:60,h:3600})[Z()?.attributes?.unit_of_measurement]||1,vt=wt=>()=>{bt("number","set_value",{value:Math.round(wt/J())},W.countdown)};yt.push(_("div.timer-pills",_("span.timer-pre","Turn off in"),_("button.pill",{onclick:vt(1800)},"30 min"),_("button.pill",{onclick:vt(3600)},"1 h"),_("button.pill",{onclick:vt(2*3600)},"2 h"),_("button.pill",{onclick:vt(0)},"Cancel")))}for(const Z of W.autos)yt.push(_("p.timer-note",`“${Z.name}” switches it off ${jl(Z.delay)} after it comes on.`));const j=_("div.timer-box",...yt);return{el:j,update(){const Z=d.get(z);if(j.classList.toggle("running",!!Z),Z)dt.replaceChildren("Turns off in ",_("b",mM(Z.left)),_("span.timer-how",` · ${Z.how}`)),Ut.style.width=`${Math.max(0,Math.min(100,Z.left/Z.total*100))}%`;else{const J=H?.enabled?nn(H.enabled)?.state==="on":!!H,vt=Number(nn(H?.minutes)?.state);dt.replaceChildren(H&&J&&vt>0?`Auto-off ${jl(vt*60)} after it comes on`:W.autos.length?"Switched off by an automation after a while":H&&!J?"Auto-off is off":"No timer running"),Ut.style.width="0%"}if(Ct?.classList.toggle("on",nn(H.enabled)?.state==="on"),E){const J=Number(nn(H.minutes)?.state);E.textContent=Number.isFinite(J)?`after ${jl(J*60)}`:"—"}}}}function zi(z,W=null){const dt=W?{...e.lightCfg.get(z),name:W.name,capabilities:W.caps}:e.lightCfg.get(z),Ut=W?W.s:()=>r.lights[z],bt=W?W.set:xt=>e.setLight(z,xt),yt=dt.capabilities,Ct=_("div.sheet-sub"),E=_("button.round.power",{"aria-label":"Power",onclick:()=>W?W.toggle():ne(z)},Rt("power",21,2.2)),H=Ie("%"),j=[ee(dt.name,Ct,E),_("div.readout",H.el)],Z={};yt.includes("brightness")&&(Z.brightness=er({min:5,max:100,value:Math.round(Ut().brightness*100),gradient:wf,detent:5,onInput:xt=>bt({on:!0,brightness:xt/100})}),j.push(_("div.slider-row",_("button.round",{"aria-label":"Dimmer",onclick:()=>{bt({on:!0,brightness:Ut().brightness-.1})}},Rt("dim",18)),Z.brightness.el,_("button.round",{"aria-label":"Brighter",onclick:()=>{bt({on:!0,brightness:Ut().brightness+.1})}},Rt("bright",18)))));let J=null;yt.includes("temp")&&(J=_("span"),Z.temp=er({min:2200,max:6500,step:100,value:Ut().temp,gradient:j2,compact:!0,detent:500,onInput:xt=>bt({on:!0,temp:xt})}),j.push(_("div.field-label",_("span","Colour temperature"),J),_("div.slider-row",Z.temp.el)));let vt=null;const wt=W?null:xs(dt);wt&&(vt=_("button.disp-toggle.follow",{onclick:()=>{vt.classList.toggle("on"),rs("input_boolean","toggle",{},wt).catch(xt=>te(xt.message||String(xt)))}},_("span.disp-knob"),_("span",_("b",dt.followLabel||"Follow the TV picture"),_("small","its colour comes from the top of the TV screen"))),j.push(vt));const Et=W?null:Mi(z);Et&&j.push(Et.el);let Pt=[],zt=null,ce=null;return yt.includes("color")?(ce=_("span"),zt=ub({value:Ut().color,onInput:xt=>bt({on:!0,color:xt})}),Pt=Sf.map(xt=>_("button.swatch",{"aria-label":`Colour ${xt}`,vars:{"--sw":xt},onclick:()=>{bt({on:!0,color:xt})}})),j.push(_("div.field-label",_("span","Colour"),ce),zt.el,_("div.swatches",Pt))):j.push(_("div.sheet-note",Rt(dt.type,20),`${u.get(dt.room)} · drag across a light tile to dim it, or ${Xn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:j,live:!!vt,update(){const xt=Ut();E.classList.toggle("on",xt.on),vt&&vt.classList.toggle("on",nn(wt)?.state==="on"),Et?.update(),W?Ct.replaceChildren(...W.sub()):Ct.replaceChildren(u.get(dt.room)," · ",_("b",xt.on?"On":"Off")),H.set(yt.includes("brightness")?Math.round(xt.brightness*100):xt.on?100:0,!xt.on),Z.brightness?.set(Math.round(xt.brightness*100)),Z.temp?.set(xt.temp),J&&(J.textContent=xt.color?"—":`${xt.temp} K`),Pt.forEach((kt,de)=>kt.classList.toggle("selected",xt.color?.toLowerCase()===Sf[de])),zt?.set(xt.color),ce&&(ce.textContent=xt.color?xt.color.toUpperCase():"White")}}}function Hi(){L.classList.remove("show")}function ss(z){if(!z){Hi();return}let W,dt,Ut,bt;if(z.kind==="light"){const yt=e.lightCfg.get(z.id),Ct=r.lights[z.id];W=yt.name,dt=mc(yt,Ct),Ut=Ct.on,bt=pc(Pa(Ct,Ps))}else if(z.kind==="group"){const yt=S.get(z.id);if(!yt){Hi();return}const Ct=yt.members.filter(E=>r.lights[E]?.on).length;W=yt.name,dt=`${Ct}/${yt.members.length} on · hold for controls`,Ut=Ct>0,bt=yt.color||"#7fb0ff"}else{const yt=e.acCfg.get(z.id),Ct=r.acs[z.id];W=yt.name,dt=Ct.on?`${Ct.idle?"Idle":hc[Ct.mode]} ${Ct.target}°`:"Off",Ut=Ct.on&&!Ct.idle,bt=kn[Ct.mode]}L.replaceChildren(_("i.dot"),W,_("span",dt)),L.classList.toggle("on",Ut),L.style.setProperty("--dot",bt),L.style.left=`${Bn(z.x,70,Ae.clientWidth-70)}px`,L.style.top=`${Math.max(64,z.y)}px`,L.classList.add("show")}function ys(){if(a.sheet?.kind==="ac"){const dt=r.acs[a.sheet.id];return dt.on?dt.mode==="cool"||dt.mode==="heat"||dt.mode==="auto"?Q2(dt.target,e.acCfg.get(a.sheet.id)):new Qt(kn[dt.mode]).multiplyScalar(.38):fc.clone().multiplyScalar(.8)}const z=new Qt(0,0,0);let W=0;for(const dt of t.lights){const Ut=r.lights[dt.id];if(!Ut.on)continue;const bt=dt.capabilities.includes("brightness")?Ut.brightness:1;Pa(Ut,Ps),z.r+=Ps.r*bt,z.g+=Ps.g*bt,z.b+=Ps.b*bt,W+=bt}return W?(z.multiplyScalar(.42/W),fc.clone().lerp(z,Bn(W/3.5,.25,.8))):fc.clone()}function Vn(){const z=c.map(E=>r.lights[E.id]),W=z.filter(E=>E.on).length,dt=Object.values(r.acs).filter(E=>E.on),Ut=W>0||dt.length>0;B.replaceChildren(_("span.hs-count",_("span.live",{style:Ut?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),_("b",W?`${W} of ${z.length}`:"No")),_("span.hs-label",`lights on${dt.length?` · AC ${dt[0].target}°`:""}`)),w.classList.toggle("on",Ut);for(const[E,H]of cn)H.classList.toggle("active",e.sceneActive(E));for(const[E,{b:H,count:j}]of st){H.classList.toggle("active",a.room===E);const Z=c.filter(J=>(E==="all"||J.room===E)&&r.lights[J.id].on).length;j.textContent=Z,j.classList.toggle("zero",Z===0||E==="all")}for(const[E,{b:H,count:j}]of we){H.classList.toggle("active",a.level===E),H.setAttribute("aria-pressed",String(a.level===E));const Z=c.filter(J=>J.level===E&&r.lights[J.id].on).length;j.textContent=Z,j.classList.toggle("zero",Z===0)}const bt=c.filter(Bt),yt=bt.filter(E=>r.lights[E.id].on).length;K.replaceChildren(_("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${yt} of ${bt.length} on`);for(const E of It.values())E.update();for(const E of f)E();Wt?.update();const Ct=pc(ys());Ae.style.setProperty("--mood",Ct)}return e.on(()=>Vn()),window.addEventListener("keydown",z=>{z.key==="Escape"&&!ie()&&s(null,"escape")}),Nt(),Vn(),{canvas:C,card:Ae,attach(z){l=z,Ae.classList.remove("booting"),Dt(z.level),T()},setTimerSources(z){h=z;for(const W of z.keys())It.get(W)?.update()},setTimers(z){const W=new Set([...d.keys(),...z.keys()]);d=z;for(const dt of W)It.get(dt)?.update();a.sheet?.kind==="light"&&(W.has(a.sheet.id)||h.has(a.sheet.id))&&Wt?.update()},levelShown:Dt,viewMoved(z){xe.classList.toggle("show",z)},showTooltip:ss,openSheet:gt,closeSheet:ie,selectRoom:lt,toggleLight:ne,get room(){return a.room},setNotch(z){Ae.style.setProperty("--notch-x",`${z}px`)},setAgentLive(z){at.hidden=!z},relayout(){Ae.classList.remove("relayout"),Ae.offsetWidth,Ae.classList.add("relayout"),clearTimeout(Ae.relayoutTimer),Ae.relayoutTimer=setTimeout(()=>Ae.classList.remove("relayout"),600)},setGroups(z,W){f.length=0,g=W,S=new Map(z.map(dt=>[dt.id,dt])),At.replaceChildren(...z.map(dt=>{const Ut=_("span.group-dot",{style:{background:dt.color}}),bt=_("span.group-n");let yt=0,Ct=!1;const E=_("button.group",{title:`${dt.name}: ${dt.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Ct){Ct=!1;return}const H=!dt.members.some(j=>r.lights[j]?.on);m(dt,H),W.show(dt,!0),setTimeout(()=>W.show(dt,!1),1600)},onpointerdown:()=>{Ct=!1,yt=setTimeout(()=>{Ct=!0,gt({kind:"group",id:dt.id})},450)},onpointerup:()=>clearTimeout(yt),onpointercancel:()=>clearTimeout(yt),onpointerenter:()=>W.show(dt,!0),onpointerleave:()=>{clearTimeout(yt),a.sheet?.id!==dt.id&&W.show(dt,!1)},oncontextmenu:H=>H.preventDefault()},Ut,_("span.group-name",dt.name),bt);return f.push(()=>{const H=dt.members.filter(j=>r.lights[j]?.on).length;E.classList.toggle("on",H>0),bt.textContent=`${H}/${dt.members.length}`}),E})),At.style.display=z.length?"":"none",Vn()},confirmPower:ut,setKioskIcon(z){k.replaceChildren(Rt(z?"minimize":"maximize",17))},choose(z,W,dt,{onHover:Ut=()=>{}}={}){const bt=Ae.getBoundingClientRect(),yt=W.x-bt.left,Ct=W.y-bt.top,E=z.length,H=E<=2?62:E<=4?74:88,j=()=>{fe.classList.add("hidden"),fe.replaceChildren(),Ut(null)},Z=z.slice(0,8).map((J,vt)=>{const wt=J.kind==="ac"?e.acCfg.get(J.id):e.lightCfg.get(J.id),Et=-Math.PI/2+vt*2*Math.PI/Math.min(E,8),Pt=J.kind==="ac"?r.acs[J.id]?.on:r.lights[J.id]?.on,zt=(wt?.name||J.id).length>16?`${(wt?.name||J.id).slice(0,15)}…`:wt?.name||J.id;return _(`button.ring-item${Pt?".on":""}`,{style:{left:`${yt+Math.cos(Et)*H}px`,top:`${Ct+Math.sin(Et)*H}px`},onclick:ce=>{ce.stopPropagation(),j(),dt(J)},onpointerenter:()=>Ut(J),onpointerleave:()=>Ut(null)},_("span.ring-icon",Rt(J.kind==="ac"?wt?.type==="thermostat"?"thermo":"ac":wt?.type||"bulb",17)),_("span.ring-name",zt))});fe.replaceChildren(_("div.ring-dot",{style:{left:`${yt}px`,top:`${Ct}px`}}),...Z),fe.classList.remove("hidden"),fe.onpointerdown=J=>{J.target===fe&&j()}},toast:te,setSunMode:R,setWeather:I,anchorMenu:_e}}const Tu=["sun","sofa","film","moon","door","bed","tv","sparkles"],Au=["north","south","east","west"],ew=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Ef=["id","name","room","type","pos","y","rot","length","capabilities","color"],Tf=["id","name","room","wall","pos","y","min","max"];class Jp extends Error{}const ve=n=>{throw new Jp(n)},Zi=n=>typeof n=="number"&&Number.isFinite(n),Ka=n=>Array.isArray(n)&&n.length===2&&n.every(Zi),Ci=n=>Math.round(n*100)/100,lr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function nw(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(dr.some(s=>i[s])){for(const s of dr)delete i[s];i.linked=!0}return t}function iw(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,lr(s,dr)]));for(const s of n[e]||[]){delete s.linked;for(const o of dr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function La(n,t){(!n||typeof n!="object")&&ve(`${t}: a furniture item must be an object`),Ga.includes(n.type)||ve(`${t}: unknown furniture type "${n.type}". Use one of: ${Ga.join(", ")}`),Ka(n.pos)||ve(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=lr(n,ew);e.pos=e.pos.map(Ci),e.rot!=null&&(Zi(e.rot)||ve(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(Zi(e[i])&&e[i]>.1&&e[i]<12)&&ve(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(Ka(e.size)&&e.size.every(i=>i>.1&&i<15))&&ve(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&ve(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&ve(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function cr(n,[t,e],i){const s=Lu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const Cu=(n,t)=>t?.level??Lu(n)[0].id,gc=(n,t,e)=>Cu(n,t)===Cu(n,e);function Rs(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&ve(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function Af(n,t){return Array.isArray(n)&&n.length===4&&n.every(Zi)&&n[2]>.3&&n[3]>.3||ve(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ci)}function sw(n,t){(!Array.isArray(t)||!t.length)&&ve('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&ve(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&ve(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&ve(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Zi(c.outdoorTemp)||ve(`${d}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ve(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...lr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ve(`${d}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&ve(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!jo.includes(c.floor)&&ve(`${d}: "floor" must be one of ${jo.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:Af(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ve(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const p of e[v])p.level??="ground"}let m=e.levels.find(v=>v.id===c.id);f&&m&&ve(`${d}: a floor "${c.id}" already exists`),!f&&!m&&ve(`${d}: there is no floor "${c.id}". Floors: ${e.levels.map(v=>v.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ve(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[Rs(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=Af(c.rect,d),[v,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(v||p)){const g=S=>cr({rooms:[f]},S);for(const S of e.furniture)gc(e,S,f)&&g(S.pos)&&(S.pos=[Ci(S.pos[0]+v),Ci(S.pos[1]+p)]);for(const S of[...e.lights,...e.acs])S.room===f.id&&(S.pos=[Ci(S.pos[0]+v),Ci(S.pos[1]+p)])}f.rect=m}c.floor!=null&&(jo.includes(c.floor)||ve(`${d}: "floor" must be one of ${jo.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Rs(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Kn)&&ve(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const v=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&gc(e,p,v)&&cr({rooms:[v]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${v.name}`);break}case"furnish_room":{const f=e.rooms[Rs(e.rooms,c.room,"room")];Array.isArray(c.items)||ve(`${d}: "items" must be a list of furniture`),e.furniture.forEach((m,v)=>{v<i&&Array.isArray(m.pos)&&gc(e,m,f)&&cr({rooms:[f]},m.pos)?.id===f.id&&o.add(v)}),c.items.forEach((m,v)=>a.push(La(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${v+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,v)=>a.push(La(m,`${d}, item ${v+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);e.furniture[f]=La({...e.furniture[f],...c.set||{}},d),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||ve(`${d}: "type" must be door, window or open`),(!Ka(c.from)||!Ka(c.to))&&ve(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&ve(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Ci),to:c.to.map(Ci)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(Zi(c.sill)&&(m.sill=c.sill),Zi(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&ve(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,v=lr(c,f?Ef:Tf);(typeof v.id!="string"||!v.id)&&ve(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===v.id)&&ve(`${d}: id "${v.id}" is taken`),f&&!Tc.includes(v.type)&&ve(`${d}: "type" must be one of ${Tc.join(", ")}`),!f&&!Au.includes(v.wall)&&ve(`${d}: "wall" must be one of ${Au.join(", ")}`),m.push(v),l.push(`added ${f?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,v=Rs(m,c.id,f?"light":"AC"),p=lr(c.set,(f?Ef:Tf).filter(g=>g!=="id"));(dr.some(g=>c.set?.[g])||c.set?.linked!=null)&&ve(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[v],p),l.push(`changed ${m[v].name||m[v].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,v=Rs(m,c.id,f?"light":"AC");Kn(m[v])&&ve(`${d}: "${m[v].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(v,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[Rs(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&ve(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&ve(`${d}: "id" is required`),m.icon!=null&&!Tu.includes(m.icon)&&ve(`${d}: "icon" must be one of ${Tu.join(", ")}`);const v={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(v.lights))p!=="*"&&!e.lights.some(S=>S.id===p)&&ve(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&ve(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(v.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&ve(`${d}: unknown AC "${p}"`);f?e.scenes.push(v):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=v,l.push(`${f?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const f=Rs(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:ve(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:jp(e)}}function jp(n){try{Iu(structuredClone(n))}catch(e){ve(e.message)}const t=[];n.furniture.forEach((e,i)=>{Ga.includes(e.type)||ve(`Furniture #${i} has unknown type "${e.type}"`),cr(n,e.pos,Cu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&cr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function ow(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&ve('"plan" must be a floor plan object with a "rooms" list');const e=iw(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>La(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Kn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&ve(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:jp(e)}}const rw={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function vc(){return Ga.map(n=>{const[t,e]=cM({type:n});return{type:n,footprint:[Ci(t),Ci(e)],about:rw[n]||n}})}const Zo={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Jo={warm:2700,neutral:4e3,cool:6500},ya=(n,t,e)=>Math.min(e,Math.max(t,n)),Cf=n=>`${Math.round(n*100)}%`;class Ru extends Error{}const Dn=n=>{throw new Ru(n)};function aw({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(M=>[M.id,M.name]));function a(M){const U=M.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(M,U=o.lights[M.id]){if(!U.on)return"off";const A=["on"];return M.capabilities.includes("brightness")&&A.push(Cf(U.brightness)),U.color&&M.capabilities.includes("color")?A.push(`colour ${U.color}`):M.capabilities.includes("temp")&&A.push(`${U.temp} K`),A.join(", ")}function u(M,U=o.acs[M.id]){const A=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${A})`:`off (${A})`}const c=M=>({id:M.id,name:M.name,room:M.room,type:M.type,abilities:M.capabilities,real:Kn(M),...o.lights[M.id],brightness:Math.round(o.lights[M.id].brightness*100)}),h=M=>({id:M.id,name:M.name,room:M.room,real:Kn(M),min:M.min,max:M.max,modes:n.acFeatures(M.id).modes,fans:n.acFeatures(M.id).fans,on:o.acs[M.id].on,target:o.acs[M.id].target,mode:o.acs[M.id].mode,fan:o.acs[M.id].fan,roomTemp:o.acs[M.id].roomTemp});function d(){const M=t.lights.filter(I=>o.lights[I.id].on).length,U=t.acs.filter(I=>o.acs[I.id].on).length,A=t.scenes.find(I=>I.id===o.scene),N=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${M} on), ${t.acs.length} air conditioners (${U} running).${A?` Active scene: ${A.name}.`:""}`];for(const I of t.rooms){const et=t.lights.filter(ft=>ft.room===I.id),at=t.acs.filter(ft=>ft.room===I.id);if(!et.length&&!at.length){N.push("",`${I.name} [${I.id}] — no devices`);continue}N.push("",`${I.name} [${I.id}]`);for(const ft of et)N.push(`  • ${ft.name} [${ft.id}] — light (${ft.type}; ${a(ft)}): ${l(ft)}`);for(const ft of at)N.push(`  • ${ft.name} [${ft.id}] — air conditioner (${ft.min}–${ft.max}°C): ${u(ft)}`)}return t.scenes.length&&N.push("",`Scenes: ${t.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")}`),N.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(M=>({id:M.id,name:M.name,lights:t.lights.filter(U=>U.room===M.id).map(c),acs:t.acs.filter(U=>U.room===M.id).map(h)})),scenes:t.scenes.map(M=>({id:M.id,name:M.name}))}}const m=M=>String(M).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(M,U,A){M==null&&Dn(`Say which ${A} to change: ids, room ids, names, or "all".`);const N=Array.isArray(M)?M:[M];N.length||Dn(`The list of ${A} is empty.`);const I=new Set;for(const et of N){const at=m(et);if(at==="all"||at==="*"||at==="everything"){for(const nt of U)I.add(nt);continue}const ft=U.find(nt=>nt.id===et);if(ft){I.add(ft);continue}const At=t.rooms.find(nt=>nt.id===et||m(nt.name)===at);if(At){const nt=U.filter(St=>St.room===At.id);nt.length||Dn(`${At.name} has no ${A}.`);for(const St of nt)I.add(St);continue}const Xt=U.filter(nt=>m(nt.name)===at||m(`${r.get(nt.room)} ${nt.name}`)===at);if(Xt.length===1){I.add(Xt[0]);continue}const K=U.filter(nt=>m(`${r.get(nt.room)} ${nt.name} ${nt.id}`).includes(at));if((Xt.length>1||K.length>1)&&Dn(`"${et}" matches several ${A}: ${(Xt.length>1?Xt:K).map(nt=>`${nt.name} [${nt.id}]`).join(", ")}. Use an id.`),K.length===1){I.add(K[0]);continue}Dn(`No ${A.replace(/s$/,"")} matches "${et}". Known: ${U.map(nt=>`${nt.name} [${nt.id}]`).join(", ")}.`)}return[...I]}function p(M){const U=m(M);if(Zo[U])return Zo[U];const A=String(M).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(A)?A.toLowerCase():(Dn(`Colour "${M}" is not understood. Use #rrggbb or one of ${Object.keys(Zo).join(", ")}.`),null)}function g(M){const U=v(M.lights??M.targets??M.target,t.lights,"lights"),A=[],N=[];for(const I of U){const et=I.capabilities,at={};if(M.on!=null&&(at.on=!!M.on),M.brightness!=null){const ft=Number(M.brightness);Number.isFinite(ft)||Dn('"brightness" is a percentage, 1–100.'),et.includes("brightness")?(at.brightness=ya(ft>1||ft===0?ft/100:ft,.05,1),at.on??=!0):A.push(`${I.name} cannot dim.`)}M.white!=null&&M.color_temperature==null&&(M.color_temperature=Jo[m(M.white)]??Dn('"white" is warm, neutral or cool.')),M.color_temperature!=null&&(et.includes("temp")?(at.temp=ya(Number(M.color_temperature),2200,6500),at.color=null,at.on??=!0):A.push(`${I.name} has no adjustable white.`)),M.color!=null&&(et.includes("color")?(at.color=p(M.color),at.on??=!0):A.push(`${I.name} cannot change colour.`)),M.toggle&&(at.on=!o.lights[I.id].on),Object.keys(at).length&&(n.setLight(I.id,at),N.push(I))}return!N.length&&!A.length&&Dn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:N,notes:A}}function S(M){const U=v(M.acs??M.targets??M.target,t.acs,"air conditioners"),A=[],N=[];for(const I of U){const et=n.acFeatures(I.id),at={};if(M.temperature!=null){const ft=Math.round(Number(M.temperature));Number.isFinite(ft)||Dn('"temperature" is in °C.'),(ft<I.min||ft>I.max)&&A.push(`${I.name} goes from ${I.min} to ${I.max}°C; set to ${ya(ft,I.min,I.max)}.`),at.target=ya(ft,I.min,I.max)}M.mode!=null&&(et.modes.includes(M.mode)||Dn(`${I.name} modes: ${et.modes.join(", ")}.`),at.mode=M.mode),M.fan!=null&&(et.fans.includes(M.fan)||Dn(`${I.name} fan speeds: ${et.fans.join(", ")}.`),at.fan=M.fan),M.on!=null?at.on=!!M.on:Object.keys(at).length&&(at.on=!0),Object.keys(at).length&&(n.setAC(I.id,at),N.push(I))}return N.length||Dn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:N,notes:A}}function P(M){const U=m(M.scene??""),A=t.scenes.find(N=>N.id===M.scene||m(N.name)===U);return A||Dn(`No scene "${M.scene}". Scenes: ${t.scenes.map(N=>`${N.name} [${N.id}]`).join(", ")||"none"}.`),n.applyScene(A.id),A}function y(M,U,A){return[...M.map(I=>A==="light"?`${r.get(I.room)} · ${I.name}: ${l(I)}`:`${r.get(I.room)} · ${I.name}: ${u(I)}`),...U].join(`
`)}function C(M,U){const A=M.map(et=>et.name),N=A.length>3?`${A.length} ${U==="light"?"lights":"ACs"}`:A.join(", ");if(U==="light"){const et=M.filter(Xt=>o.lights[Xt.id].on).length,at=et===M.length?"On":et===0?"Off":"Set",ft=o.lights[M[0].id],At=M.length===1&&ft.on&&M[0].capabilities.includes("brightness")?` · ${Cf(ft.brightness)}`:"";return`${at}: ${N}${At}`}const I=o.acs[M[0].id];return I.on?`${N} → ${I.target}° ${I.mode}`:`Off: ${N}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:vc().map(M=>M.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},w=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Jo)},color:{type:"string",description:`#rrggbb or ${Object.keys(Zo).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const{changed:U,notes:A}=g(M);return{text:y(U,A,"light")||A.join(`
`),summary:U.length?C(U,"light"):A[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:zf},fan:{type:"string",enum:Hf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const{changed:U,notes:A}=S(M);return{text:y(U,A,"ac"),summary:C(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const U=P(M),A=t.lights.filter(N=>o.lights[N.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${A.map(N=>`${N.name} (${l(N)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const M=nw(e),U=(M.furniture||[]).map((A,N)=>({index:N,...A}));return{text:`${Rf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+vc().map(A=>`  ${A.type} — [${A.footprint.join(", ")}] — ${A.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...M,furniture:U},null,1)}`,data:{plan:{...M,furniture:U},catalogue:vc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:jo,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Tc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Au},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Tu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(M){const{plan:U,changes:A,warnings:N}=sw(e,M.operations);return{text:`Saved: ${A.join("; ")}. The 3D model on the user's screen is updating now.`+(N.length?`
Check: ${N.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:M.note||lw(A.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(M){const U=typeof M.plan=="string"?JSON.parse(M.plan):M.plan;for(const I of U?.furniture||[])delete I.index;const{plan:A,warnings:N}=ow(e,U);return{text:"Saved. The 3D model on the user's screen is updating now."+(N.length?`
Check: ${N.join("; ")}.`:""),summary:M.note||"Replaced the floor plan",savePlan:A}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(M){M.room&&!t.rooms.some(I=>I.id===M.room)&&Dn(`No room "${M.room}".`);const U=await i?.(M.room||null);U||Dn("The 3D view cannot draw right now.");const[A,N]=U.split(",");return{image:{data:N,mimeType:A.slice(5).split(";")[0]},text:`The 3D model${M.room?` of ${r.get(M.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(M,U)=>M.group==="read"||M.group==="control"&&U?.control!==!1||M.group==="edit"&&U?.edit!==!1;function b(M){return w.filter(U=>x(U,M)).map(({name:U,title:A,description:N,inputSchema:I,annotations:et})=>({name:U,title:A,description:N,inputSchema:I,annotations:et}))}async function k(M,U,A,N){const I=w.find(et=>et.name===M);if(!I)return O(`Unknown tool "${M}". Tools: ${b(A).map(et=>et.name).join(", ")}.`,`Unknown tool ${M}`);if(!x(I,A))return O(`The owner of this home has not allowed ${I.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${I.title}`);try{const et=await I.run(U||{});I.group==="control"&&s?.({client:N,summary:et.summary});const at=[];et.image&&at.push({type:"image",...et.image}),at.push({type:"text",text:et.text});const ft={content:at,isError:!1,summary:et.summary,quiet:et.quiet||!1};return et.data&&(ft.structuredContent=et.data),et.savePlan&&(ft.savePlan=et.savePlan),et.undo&&(ft.undo=!0),ft}catch(et){return!(et instanceof Ru)&&!(et instanceof Jp)&&!(et instanceof SyntaxError)&&console.error(et),O(et.message,`${I.title} failed: ${et.message.length>80?`${et.message.slice(0,78)}…`:et.message}`)}}function O(M,U){return{content:[{type:"text",text:`Error: ${M}`}],isError:!0,summary:U}}function $(M,U,A,N){const[I,et,at,ft]=M,At=(K,nt)=>({text:`${K}

${V(U)}`,summary:nt,ok:!0}),Xt=(K,nt=400)=>({text:`Not done: ${K}

The guide with every link: ${U}`,status:nt,ok:!1,summary:`Link refused: ${K}`});try{if(I==="state"||!I)return{text:`${d()}

${V(U)}`,summary:"Looked at the home",ok:!0};if(A?.control===!1)return Xt("the owner has not allowed controlling devices through this link.",403);let K;if(I==="light"){const nt={lights:[et]};if(at==="on"||at==="off")nt.on=at==="on";else if(at==="toggle")nt.toggle=!0;else if(at==="brightness")nt.brightness=Number(ft);else if(Jo[at])nt.color_temperature=Jo[at];else if(at==="kelvin")nt.color_temperature=Number(ft);else if(at==="color")nt.color=ft;else return Xt(`unknown light action "${at}".`);return K=g(nt),s?.({client:N,summary:C(K.changed,"light")}),At(`Done.
${y(K.changed,K.notes,"light")}`,C(K.changed,"light"))}if(I==="ac"){const nt={acs:[et]};if(at==="on"||at==="off")nt.on=at==="on";else if(at==="temp")nt.temperature=Number(ft);else if(at==="mode")nt.mode=ft;else if(at==="fan")nt.fan=ft;else return Xt(`unknown AC action "${at}".`);return K=S(nt),s?.({client:N,summary:C(K.changed,"ac")}),At(`Done.
${y(K.changed,K.notes,"ac")}`,C(K.changed,"ac"))}if(I==="scene"){const nt=P({scene:et});return s?.({client:N,summary:`Scene · ${nt.name}`}),At(`Done. Scene "${nt.name}" is on.`,`Scene · ${nt.name}`)}if(I==="room"||I==="all"){const nt=I==="room"?et:"all",[St,Zt]=I==="room"?[at,ft]:[et,at];if(I==="all"&&St==="off"){n.setAllLights(!1);for(const Lt of t.acs)n.setAC(Lt.id,{on:!1});return s?.({client:N,summary:"Everything off"}),At("Done. Every light and air conditioner is off.","Everything off")}if(St==="lights"&&(Zt==="on"||Zt==="off")){K=g({lights:[nt],on:Zt==="on"});const Lt=`${Zt==="on"?"On":"Off"}: ${nt==="all"?"all lights":`${r.get(nt)||nt} lights`}`;return s?.({client:N,summary:Lt}),At(`Done.
${y(K.changed,K.notes,"light")}`,Lt)}if(St==="acs"&&(Zt==="on"||Zt==="off")){K=S({acs:[nt],on:Zt==="on"});const Lt=`${Zt==="on"?"On":"Off"}: ${nt==="all"?"all ACs":`${r.get(nt)||nt} ACs`}`;return s?.({client:N,summary:Lt}),At(`Done.
${y(K.changed,K.notes,"ac")}`,Lt)}}return Xt(`"${M.join("/")}" is not an action link.`,404)}catch(K){return K instanceof Ru||console.error(K),Xt(K.message)}}const V=M=>`The home now:
${d()}

All actions: ${M}`;function R(M){const U=[M?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",M?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(M?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function F(M,U){const A=U?.control!==!1,N=U?.edit!==!1,I=[];if(I.push(`# House Control — ${t.name}`,""),I.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),I.push("## Rules",""),I.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),I.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),I.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),I.push("- Air conditioners may be infrared: the state below is what was last sent to them."),A||I.push("- The owner made this link read-only for devices: you can look, but not switch anything."),I.push(""),I.push("## How to act",""),I.push("Use the first of these that you can:",""),I.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${M}/mcp\` (Streamable HTTP, no sign-in). Tools: ${b(U).map(et=>et.name).join(", ")}.`),I.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${M}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${M}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${M}/api/tools\`; OpenAPI: \`${M}/openapi.json\`.`),I.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${M}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),I.push(""),I.push("## The home right now","","```",d(),"```",""),I.push(`Fresh state at any time: ${M}/do/state`,""),A){I.push("## Action links",""),I.push("### Everything"),I.push(`- All lights on: ${M}/do/all/lights/on`),I.push(`- All lights off: ${M}/do/all/lights/off`),t.acs.length&&I.push(`- Every air conditioner off: ${M}/do/all/acs/off`),I.push(`- Everything off (lights and air conditioners): ${M}/do/all/off`);for(const et of t.scenes)I.push(`- Scene "${et.name}": ${M}/do/scene/${encodeURIComponent(et.id)}`);for(const et of t.rooms){const at=t.lights.filter(At=>At.room===et.id),ft=t.acs.filter(At=>At.room===et.id);if(!(!at.length&&!ft.length)){I.push("",`### ${et.name}`),at.length>1&&I.push(`- All ${et.name} lights: on ${M}/do/room/${et.id}/lights/on · off ${M}/do/room/${et.id}/lights/off`);for(const At of at){const Xt=`${M}/do/light/${encodeURIComponent(At.id)}`,K=[`on ${Xt}/on`,`off ${Xt}/off`];if(At.capabilities.includes("brightness"))for(const nt of[10,30,50,75,100])K.push(`${nt}% ${Xt}/brightness/${nt}`);if(At.capabilities.includes("temp"))for(const nt of Object.keys(Jo))K.push(`${nt} white ${Xt}/${nt}`);if(At.capabilities.includes("color"))for(const nt of Object.keys(Zo))K.push(`${nt} ${Xt}/color/${nt}`);I.push(`- ${At.name} [${l(At)}]: ${K.join(" · ")}`)}for(const At of ft){const Xt=`${M}/do/ac/${encodeURIComponent(At.id)}`,K=n.acFeatures(At.id),nt=[];for(let St=Math.max(At.min,17);St<=Math.min(At.max,28);St++)nt.push(`${St}° ${Xt}/temp/${St}`);I.push(`- ${At.name} [${u(At)}]: on ${Xt}/on · off ${Xt}/off`),I.push(`  - temperature (switches it on): ${nt.join(" · ")}`),I.push(`  - mode: ${K.modes.map(St=>`${St} ${Xt}/mode/${St}`).join(" · ")}`),I.push(`  - fan: ${K.fans.map(St=>`${St} ${Xt}/fan/${St}`).join(" · ")}`)}}}I.push("")}if(N){I.push("## Changing the home itself (the 3D model)",""),I.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),I.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${M}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),I.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),I.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),I.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const et=t.rooms[0]?.id||"living";I.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${et}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),I.push(Rf,"")}return I.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),I.join(`
`)}return{async handle(M){const{op:U,permissions:A,base:N,client:I}=M;switch(U){case"tools":return{tools:b(A)};case"call":return k(M.tool,M.arguments,A,I);case"guide":return{text:F(N,A)};case"instructions":return{text:R(A)};case"link":return $(M.path||[],N,A,I);default:return{error:`Unknown request ${U}`}}}}}const lw=n=>n.charAt(0).toUpperCase()+n.slice(1),Rf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,cw=720,Pf=360,Lf=480,uw=600;function dw(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Lf,Math.max(Pf,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=cw&&n>t*.8){const s=Math.min(Lf,Math.max(Pf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=uw&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const hw=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function fw(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const pw=900;let _c=0,Df=0;function mw(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function If(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Uf(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const xc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function gw(){const n=mw();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(If(n)){Uf(n,t),_c=i+pw,xc(e);return}if(i<_c){xc(e);return}t!=="pointermove"&&i-Df>1e3&&(Df=i,Uf(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<_c||If(n))&&xc(e)},{capture:!0,passive:!1})}}Wa();const yc=[62,50],Mo=document.getElementById("app");Xn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Xn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Mc(){const n=document.body.appendChild(_("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function vw(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function _w(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function ur(n,t){console.error(t),Mo.replaceChildren(_("div.fatal",_("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",_("code",String(t?.message||t)))),String(t?.message||t)}async function xw(){let n,t;try{t=await Du(),n=Iu(structuredClone(t))}catch(A){ur("Could not open this home",A);return}const e=W0(n);v0(n);const i=[...n.lights,...n.acs].some(Kn);if(!e.restored&&!i){const A=n.scenes.find(N=>N.id==="cozy")||n.scenes[1]||n.scenes[0];A&&e.applyScene(A.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=tw(Mo,n,e,{onFocus:A=>s?.focus(A),onSunMode:()=>f(),onMenu:(A,N)=>{if(N!=="escape"){if(N!=="agent")if(N==="scan")vw("scan",o.room!=="all"?o.room:null);else if(N==="kiosk"){const{on:I,ok:et}=C2();o.setKioskIcon(I),o.toast(et?I?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else N==="layout"?o.openSheet({kind:"display"}):_w()}}});try{let A=function(I){if(I.kind==="ac"||I.kind==="group"){o.openSheet({kind:I.kind,id:I.id});return}const et=e.lightCfg.get(I.id);if(et.dumb||et.plate&&!Kn(et)){N(I);return}o.openSheet({kind:"light",id:I.id})},N=function(I){if(I)if(I.kind==="light"){const et=e.lightCfg.get(I.id);if(!n.explainSwitches&&(et.dumb||et.plate&&!Kn(et))){const at=et.dumb&&et.poweredBy?e.lightCfg.get(et.poweredBy):null,ft=at?at.id:I.id;o.confirmPower(e.lightCfg.get(ft),!e.state.lights[ft]?.on,()=>{e.toggleLight(ft);for(const At of n.lights)At.poweredBy===ft&&s.highlight(At.id,2)});return}if(et.dumb){const at=et.poweredBy&&e.lightCfg.get(et.poweredBy);at&&s.highlight(at.id),o.toast(at?`${et.name} is powered by ${at.name}${Kn(at)?"":" (a plain switch)"}`:`${et.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(et.plate&&!Kn(et)){s.highlight(et.id,2);const at=n.lights.filter(ft=>ft.poweredBy===et.id).map(ft=>ft.name);o.toast(`${et.name} is a plain switch${at.length?` for ${at.join(", ")}`:""}`);for(const ft of n.lights)ft.poweredBy===et.id&&s.highlight(ft.id,2);return}o.confirmPower(et,!e.state.lights[I.id].on,()=>{e.toggleLight(I.id);for(const at of n.lights)at.poweredBy===I.id&&s.highlight(at.id,2)})}else I.kind==="ac"?o.openSheet(I):I.kind==="room"&&o.selectRoom(I.id)};s=kp(o.canvas,n,e,{level:yw(n),onLevel(I){o.levelShown(I);try{localStorage.setItem(Qp(n),I)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:I=>{if(ts.low||ts.source==="pinned"||Fp())return;const et=Mu(yu.low);s?.setGraphics({...et}),Wa(),o.toast(`Switched to Low power for smooth motion on this device (${I} fps). Display settings change it back.`)},onPick:I=>N(I),onAmbiguous:(I,et,at)=>o.choose(I,et,ft=>at==="hold"?A(ft):N(ft),{onHover:ft=>{ft?.kind==="light"&&s.highlight(ft.id,1.2)}}),onHold:I=>A(I)})}catch(A){ur("3D view failed to start",A);return}o.attach(s),R2(),A0(n,(A,N)=>s.setPresence(A,N));let r=new Map;gM(n,{sources(A){o.setTimerSources(A);const N=new Map;for(const[I,et]of A)N.set(et.entity,[...N.get(et.entity)||[],I]);r=new Map;for(const I of N.values()){const et=I.filter(at=>!n.lights.find(ft=>ft.id===at)?.plate);for(const at of et.length?et:I)r.set(at,!0)}},tick(A){o.setTimers(A),s.setTimers(new Map([...A].filter(([N])=>r.has(N))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const A=localStorage.getItem(l);(A==="day"||A==="night")&&(c=A)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if((n.showWeather!==!1||n.weatherFx!==!1)&&T0(A=>{o.setWeather(A),n.weatherFx!==!1&&s.setWeather(A)},{entity:n.weather||null}),a){const[A,N]=a.split(",").map(Number);s.setSun({azimuth:A,elevation:N})}else w0(A=>{h=A,c==="auto"&&s.setSun(A)}),d();const m=b0(n).map((A,N)=>({...A,color:Va[N%Va.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(A,N)=>S0(A.id,N).catch(I=>o.toast(`${A.name}: ${I.message||I}`)),show:(A,N)=>s.showGroup(A.id,N)}));const v=document.documentElement,[p,g,S,P]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let y=window.__HOUSE_BOOT__?.fold||(P?{x:p,y:g,width:S,height:P}:null),C=null,L=innerWidth>=600;function B(){if(!Xn)return;const A=dw(innerWidth,innerHeight,y,Up()),N=innerWidth>=600;if(C&&N&&!L&&s.intro(),L=N,hw(C,A))return;const I=C&&C.kind!==A.kind;C=A,v.classList.toggle("split",A.kind==="split"),v.classList.toggle("table",A.kind==="table");for(const[et,at]of[["--split-start",A.start],["--split-end",A.end]])at==null?v.style.removeProperty(et):v.style.setProperty(et,`${Math.round(at)}px`);I&&(o.relayout(),$())}ii.setFold=A=>{y=A||null,B()},window.addEventListener("house3d:layout",B),window.addEventListener("resize",B),B();const w=n.levels.length>1?44:0,x=n.hideRoomList===!0;v.classList.toggle("no-list",x);const b=n.scenesDock;v.dataset.dock=b;let k=0;function O(){let A=0;try{const N=window.frameElement;if(N){const I=window.parent.visualViewport?.height||window.parent.innerHeight;A=Math.max(0,Math.min(innerHeight*.5,Math.round(N.getBoundingClientRect().bottom-I)))}}catch{}A!==k&&(k=A,document.documentElement.style.setProperty("--frame-cut",`${A}px`),$())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(O),{capture:!0,passive:!0})}catch{}function $(){const A=Xn?50+Mc():yc[0],N=innerWidth<600;x&&N?s.setInsets(Mc()+140,w+86+k):x&&b==="top"?s.setInsets(A+84,w):x&&b==="bottomRight"?s.setInsets(A,w+90):x?s.setInsets(A,w,b==="rail"?84:112):Xn?s.setInsets(50+Mc(),(C?.kind==="stack"?36:0)+w):s.setInsets(yc[0],yc[1]+w)}$(),O(),setTimeout(O,800),new ResizeObserver(()=>{O(),Xn?$():s.resize()}).observe(o.canvas);const V=()=>{s.setRunning(!0),s.intro()},R=()=>{s.setRunning(!1)};if(ii.shown=V,ii.hidden=()=>{R(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ii.setNotch=A=>o.setNotch(A),Xn){let A=null;window.addEventListener("pointerdown",N=>{const I=C?.kind==="split"?C.end:0;A=N.clientX>=I&&N.clientX-I<28?{x:N.clientX,y:N.clientY}:null},!0),window.addEventListener("pointerup",N=>{const I=A&&N.clientX-A.x>56&&Math.abs(N.clientY-A.y)<80;A=null,I&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{A=null},!0)}ii.applyRemote=A=>e.applyRemote(A),e.onSettled=x0,y0(A=>e.applyRemote(A)),ii.adopt=A=>e.adopt(A),ii.share=()=>e.share(),ii.widget=A=>{e.source="Widget";try{for(const N of[].concat(A))fw(e,n,N)}finally{e.source=null}},ii.openDevice=A=>{e.acCfg.has(A)?o.openSheet({kind:"ac",id:A}):e.lightCfg.has(A)?o.openSheet({kind:"light",id:A}):n.rooms.some(N=>N.id===A)&&(o.closeSheet(),o.selectRoom(A))};const F=aw({store:e,config:n,raw:t,render:A=>Mw(n,e,A),onAction:({client:A,summary:N})=>{N&&o.toast(N,A||"AI")}});ii.agent=async A=>{e.source=A.client||"AI";try{return JSON.stringify(await F.handle(A))}finally{e.source=null}},ii.agentLive=A=>o.setAgentLive(!!A),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ii.openAtLogin=A=>{},e.onDeviceError=(A,N)=>{const I=e.lightCfg.get(A)?.name||e.acCfg.get(A)?.name||A;o.toast(`${I}: ${N}`)};const M=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?R():M());for(const A of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(A,M,{passive:!0});const U=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(U)?o.openSheet({kind:"ac",id:U}):e.lightCfg.has(U)&&o.openSheet({kind:"light",id:U}),V(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const Qp=n=>`house.level:${n.name}`;function yw(n){try{return localStorage.getItem(Qp(n))}catch{return null}}async function Mw(n,t,e){const i=_("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=_("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=kp(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}gw();const Ma=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Ma==="editor"?(document.documentElement.classList.add("mode-editor"),Cr(()=>import("./editor-B8dIVCsT.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Mo)).catch(n=>ur("Editor failed to start",n))):Ma==="scan"?(document.documentElement.classList.add("mode-scan"),Cr(()=>import("./scan-DRPhTm-f.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Mo)).catch(n=>ur("Scan page failed to start",n))):Ma==="agent"?Cr(()=>import("./console-C6fSpHQ9.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Mo)).catch(n=>ur("AI Access failed to start",n)):Ma==="island"?(document.documentElement.classList.add("mode-island"),Cr(()=>import("./island-DTexlQfE.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Mo)).catch(n=>console.error(n))):xw();export{W0 as A,Pa as B,Qt as C,Ga as F,Sw as L,kn as M,ts as Q,Ed as R,ww as S,P0 as W,z0 as a,Tw as b,Bf as c,Du as d,Lu as e,Xn as f,Xe as g,_ as h,Rt as i,Kn as j,kp as k,k0 as l,cM as m,Iu as n,D0 as o,Bn as p,ii as q,I0 as r,F0 as s,Aw as t,Cw as u,KM as v,ZM as w,jo as x,Tc as y,Ew as z};

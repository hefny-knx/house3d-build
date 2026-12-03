const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-C0enNAtd.js","./editor-j_BiE2LQ.css","./scan-D7ifzdkP.js","./scan-DrPONqNR.css","./console-CIdESNaq.js","./console-keppEKOa.css","./island-C_OClHbc.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Fp="modulepreload",Op=function(n,e){return new URL(n,e).href},nd={},mr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=Op(c,i),c in nd)return;nd[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===c&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":Fp,f||(g.as="script"),g.crossOrigin="",g.href=c,u&&g.setAttribute("nonce",u),document.head.appendChild(g),f)return new Promise((v,p)=>{g.addEventListener("load",v),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},du="homeassistant";function cn(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const aa=(n,e,t)=>Math.min(t,Math.max(e,n)),kp=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(aa(i,0,255)).toString(16).padStart(2,"0")).join(""),Bp=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},Ua=n=>!n||n.state==="unavailable"||n.state==="unknown";function pf(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const zp=["auto","low","medium","high","turbo"],Hp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function mf(n=[]){const e={};for(const[t,i]of Object.entries(Hp)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function Gp(n){if(Ua(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:aa(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=aa(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=aa(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=kp(...e.rgb_color)),t}function Vp(n){if(Ua(n))return null;const e=n.attributes||{},t=pf(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=mf(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:zp.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function Wp(n){if(Ua(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const id="script.light_soft_fade",$p=.6;function Xp([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function qp(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=Xp(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function Yp(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,h={},g=o)=>[g,d,{...r,...h}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const h=Bp(e.color);if(h&&(d.rgb_color=h),!Object.keys(d).length&&e.on!==!0)return[];const g=Object.keys(d).length&&s?.[id]?qp(e,i,h,t):null;return g?[["script","turn_on",{entity_id:id,variables:{lights:n,to:g,seconds:$p}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=pf(l.hvac_modes),c=mf(l.fan_modes),f=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",h=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",g=e.mode||(d?h:t?.mode)||h,v=u[g]||Object.values(u)[0];v&&f.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(e.target)&&f.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&f.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&f.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&f.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return f}const Wo=new Map;function Kp(n){Wo.clear();const e=t=>t?.service===du&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Wo.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Wo.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function Zp({id:n,patch:e,state:t}){const i=Wo.get(n),s=cn();if(!i?.entity||!s)return;const o=Yp(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const gf=new Set,Jp=n=>{gf.add(n)};function jp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=cn();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of Wo){const f=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,h=t.get(u);if(gf.delete(u)||i||!h||h.s!==f||h.t!==d)if(t.set(u,{s:f,t:d}),c.kind==="light"){const p=Gp(f);p&&(a.lights[u]=p,l=!0)}else{const p=f?Vp(f):null,m=p?{...p.ac}:{},y=Wp(d);y!=null&&(m.roomTemp=y),Object.keys(m).length&&(a.acs[u]=m,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function Qp(){const n=cn();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:du,id:i,name:a.friendly_name||i,room:e(i),online:!Ua(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(f=>f!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(f=>["hs","xy","rgb","rgbw","rgbww"].includes(f))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const oc="house3d-data";async function vf(){const n=cn();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:oc}))?.house3d_plan||null}catch{return null}}async function rc(n){const e=cn();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:oc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:oc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function e0(n){const e=cn();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===du&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function t0(n,e){const t=cn();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function n0(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=cn()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const an=n=>cn()?.states?.[n]||null;function sd(n){const e=cn();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function gr(n,e,t={}){const i=cn();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function is(n,e,t={},i=null){const s=cn();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function i0(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=cn()?.states;if(l)for(const u of i){const c=l[u.distance];let f=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?f/=100:d==="mm"?f/=1e3:d==="ft"&&(f*=.3048);const h={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(f)?Math.round(f*20)/20:null,inBed:o(l[u.inBed])},g=JSON.stringify(h);s.get(u.id)!==g&&(s.set(u.id,g),e(u.id,h))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const ac=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],s0=["switch","outlet"],o0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],I2=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],r0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],a0=["curtain","shutter"],l0=n=>o0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),c0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},od=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],u0={switch:1.2,outlet:.3},vr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},d0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},h0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},rd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function f0([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in vr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??h0[o.type])+.04,a=d0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],f=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(f)>r/2||Math.abs(d)>a/2)continue;const h=typeof vr[o.type]=="function"?vr[o.type](o):vr[o.type];(!s||h>s.top)&&(s={type:o.type,top:h})}return s}function ad([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,f,d,h,[g,v],p]of u)for(let m=c+.1;m<=f-.1+1e-6;m+=a){const[y,R]=h==="x"?[m,d]:[d,m];if(s(y+g*.06,R+v*.06)||o(y,R))continue;const M=Math.hypot(n-y,e-R);(!r||M<r.d)&&(r={d:M,pos:[Math.round(y*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const ld=["north","south","east","west"];class lc extends Error{}const cc=ac,Qo=["tuya","link","sensor"];function p0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ai=n=>!!p0(n),U2={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},zo=["oak","walnut","tile","stone","marble","carpet","paving","grass"],va=.3;function hu(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function fu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await vf();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new lc(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new lc(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function N2(){return pu(await fu())}function mn(n,e){if(!n)throw new lc(e)}const _r=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function pu(n){mn(n&&typeof n=="object","Plan must be a JSON object"),mn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(x,b)=>{mn(typeof x=="string"&&x,`${b} is missing an "id"`),mn(!e.has(x),`Duplicate id "${x}"`),e.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=hu(n).map(x=>{mn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const b=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,T={id:x.id,name:x.name||x.id,wallHeight:b,elevation:o,wallColor:[x.wallColor,n.wallColor].find(I=>typeof I=="string"&&/^#[0-9a-f]{6}$/i.test(I))||null};return o+=b+va,T}),a=r[0].id,l=(x,b)=>x.level==null?a:(mn(s.has(x.level),`${b} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{t(x.id,"A room"),mn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[b,T,I,F]=x.rect;return mn(I>0&&F>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:b,z:T,w:I,d:F,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),f=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const b=x.partOf?f.get(x.partOf):x;mn(b,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:b.id,part:x.id,name:b.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?b.floor:x.floor,level:b.level,active:b.active,outdoor:b.outdoor})}const d=[...f.values()].map(x=>{const b=u.filter(D=>D.id===x.id),T=Math.min(...b.map(D=>D.x)),I=Math.min(...b.map(D=>D.z)),F=Math.max(...b.map(D=>D.x+D.w)),O=Math.max(...b.map(D=>D.z+D.d));return{id:x.id,name:x.name,x:T,z:I,w:F-T,d:O-I,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),h=new Set(d.map(x=>x.id)),g=new Map(c.map(x=>[x.id,x.partOf||x.id])),v=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,b)=>(mn(_r(x.from)&&_r(x.to),`Opening #${b+1} needs "from" and "to" points`),mn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${b+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${b+1}`)})),m=(n.lights||[]).map(x=>{const b={...x,room:g.get(x.room)??x.room};return t(b.id,"A light"),mn(h.has(b.room),`Light "${b.id}" refers to unknown room "${b.room}"`),mn(ac.includes(b.type),`Light "${b.id}" has unknown type "${b.type}" (use ${ac.join(", ")})`),mn(_r(b.pos),`Light "${b.id}" needs "pos": [x, z]`),{...b,name:b.name||b.id,rot:b.rot||0,capabilities:b.capabilities||[],level:v.get(b.room),...R(b)}}),y=new Set(m.map(x=>x.id));for(const x of m)mn(!x.poweredBy||y.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),mn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function R(x){const b=s0.includes(x.type),T=!!(x.link?.id||x.tuya?.deviceId),I=a0.includes(x.type),F={plate:b,dumb:!b&&!I&&!T&&(!!x.poweredBy||od.includes(x.type)),device:od.includes(x.type),poweredBy:x.poweredBy||null};if(b){F.capabilities=[];const O=ad(x.pos,u.filter(D=>D.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot),F.y=x.y??u0[x.type]}if(r0.includes(x.type)){const O=ad(x.pos,u.filter(D=>D.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot)}if((F.dumb||F.device)&&!I&&(F.capabilities=[]),I&&(F.cover=!0),x.type==="tv"&&(F.color=x.color||"#7fb0ff"),x.type==="washer"&&(F.color=x.color||"#9cc8ff"),x.type==="dryer"&&(F.color=x.color||"#ffb27a"),x.type==="bike"&&(F.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(F.color=x.color||"#4dff9a"),rd[x.type]&&x.ySnap!==!1){const O=f0(x.pos,n.furniture||[],x.level);O&&(F.surface=O,F.y=Math.round((O.top+rd[x.type](x))*1e3)/1e3)}return F}const M=(n.acs||[]).map(x=>{const b={...x,room:g.get(x.room)??x.room};t(b.id,"An AC"),mn(h.has(b.room),`AC "${b.id}" refers to unknown room "${b.room}"`),mn(_r(b.pos),`AC "${b.id}" needs "pos": [x, z]`),mn(ld.includes(b.wall),`AC "${b.id}" needs "wall": one of ${ld.join(", ")}`);const T=["thermostat","cassette","ducted","floor"].includes(b.type)?b.type:"ac",I=n.wallHeight??2.6,F={thermostat:1.5,cassette:I,ducted:I,floor:0,ac:2.2}[T];return{...b,name:b.name||b.id,type:T,y:b.y??F,min:b.min??16,max:b.max??30,level:v.get(b.room)}}),A=(n.scenes||[]).map(x=>(mn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),P=(n.furniture||[]).map((x,b)=>{const T=l(x,`Furniture #${b+1}`),I=r.find(F=>F.id===T).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:T,height:I+va}:{...x,level:T}}),B=x=>({minX:Math.min(...x.map(b=>b.x)),minZ:Math.min(...x.map(b=>b.z)),maxX:Math.max(...x.map(b=>b.x+b.w)),maxZ:Math.max(...x.map(b=>b.z+b.d))}),S=B(d);for(const x of r){const b=d.filter(T=>T.level===x.id);x.bounds=b.length?B(b):S}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:P,lights:m,acs:M,scenes:A,bounds:S}}const F2=!1,cd=new URLSearchParams(location.search),m0=cd.get("platform")||(cd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Zn=m0==="ios",_f=()=>!!cn();function O2(){}function k2(){}const li=window.house=window.house||{};async function g0(n,e={}){if(n==="command")return Zp(e);if(n==="services.info")return{homeassistant:{connected:_f(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Qp(),errors:{}};if(n==="savePlan")return await rc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const ud="house-control:state:v1",xf=["cool","heat","dry","fan","auto"],yf=["auto","low","medium","high","turbo"],v0=["swing","l1","l2","l3","l4","l5","off"],ja=(n,e,t)=>Math.min(t,Math.max(e,n));function _0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Mf=n=>!n.plate&&!n.dumb&&!n.device,Qa=n=>Mf(n)&&!n.critical;function x0(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function y0(n){const e=new Set,t=new Map(n.lights.map(D=>[D.id,D])),i=new Map(n.acs.map(D=>[D.id,D])),s={lights:{},acs:{},scene:null};for(const D of n.lights)s.lights[D.id]=_0(D);for(const D of n.acs)s.acs[D.id]=x0(D,n.outdoorTemp);const o={};let r=!1;try{const D=JSON.parse(localStorage.getItem(ud)||"null");if(D&&D.home===n.name){for(const[k,E]of Object.entries(D.lights||{}))s.lights[k]&&Object.assign(s.lights[k],E);for(const[k,E]of Object.entries(D.acs||{}))s.acs[k]&&Object.assign(s.acs[k],E);for(const[k,E]of Object.entries(D.features||{}))s.acs[k]&&(o[k]=E);s.scene=D.scene||null,r=!0}}catch{}for(const D of n.lights)l0(D)&&Object.assign(s.lights[D.id],c0(D));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(ud,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(D=>D.dumb&&D.poweredBy);function c(){for(const D of u)s.lights[D.id].on=!!s.lights[D.poweredBy]?.on}function f(D){c();for(const k of e)k(D);D.type!=="tick"&&(l(),F(),D.adopted||(s.lights,s.acs,s.scene,D.source??O.source,void 0))}const d={light:300,ac:900},h=new Map,g={light:2500,ac:6e3},v=new Map,p=D=>typeof D=="string"&&/^#[0-9a-f]{6}$/i.test(D)?[1,3,5].map(k=>parseInt(D.slice(k,k+2),16)):null,m=(D,k,E)=>{if(D===k)return!0;if(typeof D=="number"&&typeof k=="number")return Math.abs(D-k)<(E==="temp"?60:E==="target"?.5:.015);const U=p(D),N=p(k);return!!(U&&N&&U.every(($,z)=>Math.abs($-N[z])<=8))};function y(D,k){const E=v.get(D)||{want:{},timer:0};Object.assign(E.want,k),clearTimeout(E.timer),E.timer=0,v.set(D,E)}function R(D,k){const E=v.get(k);E&&(clearTimeout(E.timer),E.timer=setTimeout(()=>{v.get(k)===E&&v.delete(k),O.onSettled?.(k)},g[D]))}function M(D,k){const E=v.get(D);if(!E)return k;const U={};for(const[N,$]of Object.entries(k))N in E.want?m($,E.want[N],N)&&(delete E.want[N],U[N]=$):U[N]=$;return U}function A(D,k,E){if(!_f())return Promise.resolve();const U=D==="light"?s.lights[k]:s.acs[k],N=g0("command",{id:k,patch:E,state:{...U}});return Promise.race([N,new Promise($=>setTimeout($,2e4))])}function P(D,k,E,U){const N=h.get(k);if(N){N.pending={...N.pending,...E},N.before={...U,...N.before};return}const $={pending:null,before:null};h.set(k,$),B(D,k,E,U,$)}function B(D,k,E,U,N){const $=performance.now();A(D,k,E).catch(z=>S(D,k,E,U,N,z)).then(()=>setTimeout(()=>{if(!N.pending){h.delete(k),R(D,k);return}const[z,se]=[N.pending,N.before];N.pending=N.before=null,B(D,k,z,se,N)},Math.max(0,d[D]-(performance.now()-$))))}function S(D,k,E,U,N,$){const z=D==="light"?s.lights[k]:s.acs[k];let se=!1;for(const ae of $.detail?.failed||Object.keys(E))if(ae in E){if(N.pending&&ae in N.pending){N.before[ae]=U[ae];continue}z[ae]===E[ae]&&(z[ae]=U[ae],se=!0)}se&&f({type:D,id:k,reverted:!0}),O.onDeviceError?.(k,$.message)}function x(D,k){const E=t.get(D).capabilities,U={};return"on"in k&&(U.on=!!k.on),"brightness"in k&&E.includes("brightness")&&(U.brightness=ja(k.brightness,.05,1)),"temp"in k&&E.includes("temp")&&(U.temp=ja(k.temp,2200,6500),U.color=null),"color"in k&&E.includes("color")&&(U.color=k.color),U}function b(D,k,{remote:E=!1}={}){const U=s.lights[D];if(!U)return!1;const N=x(D,k),$=Object.fromEntries(Object.entries(N).filter(([se,ae])=>U[se]!==ae));if(!E&&t.get(D).tuya?.sceneSwitch&&"on"in N&&($.on=N.on),!Object.keys($).length)return!1;const z=Object.fromEntries(Object.keys($).map(se=>[se,U[se]]));return Object.assign(U,N),E||(y(D,$),P("light",D,$,z)),!0}function T(D,k,{remote:E=!1}={}){const U=s.acs[D],N=i.get(D);if(!U)return!1;const $={...k};"target"in $&&($.target=ja(Math.round($.target),N.min,N.max)),!E&&$.on===!0&&!U.on&&($.idle=!1);const z=Object.fromEntries(Object.entries($).filter(([qe,Y])=>U[qe]!==Y));if(!Object.keys(z).length)return!1;const se=Object.fromEntries(Object.keys(z).map(qe=>[qe,U[qe]]));Object.assign(U,$);const{roomTemp:ae,idle:Ee,...Ae}=z;return!E&&Object.keys(Ae).length&&(y(D,Ae),P("ac",D,Ae,se)),!0}function I(D,k="lights"){const E=D[k]||{},U=Object.keys(k==="lights"?s.lights:s.acs),N=$=>k==="lights"?Qa(t.get($))?E["*"]?.on:void 0:i.get($)?.critical?void 0:E["*"]?.on;return U.filter($=>(E[$]?.on??N($))===!0)}function F(){const D=Object.entries(s.lights).filter(([E])=>Mf(t.get(E))).map(([,E])=>E),k=Object.entries(s.acs).filter(([,E])=>E.on);return{lightsOn:D.filter(E=>E.on).length,lightsTotal:D.length,acOn:k.length,acTarget:k.length?k[0][1].target:null,acMode:k.length?k[0][1].mode:null}}const O={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:F,onDeviceError:null,source:null,acFeatures(D){return o[D]||{modes:xf,fans:yf,sleep:!0,eco:!0,swing:!0}},on(D){return e.add(D),()=>e.delete(D)},setLight(D,k){const E=t.get(D);if(E?.dumb){E.poweredBy&&"on"in k&&O.setLight(E.poweredBy,{on:k.on});return}b(D,k)&&(s.scene=null,f({type:"light",id:D}))},toggleLight(D){O.setLight(D,{on:!s.lights[D].on})},setAllLights(D){let k=!1;for(const E of Object.keys(s.lights))Qa(t.get(E))&&(k=b(E,{on:D})||k);k&&(s.scene=null,f({type:"bulk"}))},setAC(D,k){T(D,k)&&f({type:"ac",id:D})},sceneActive(D){const k=n.scenes.find(E=>E.id===D);return k?.toggle?I(k).some(E=>s.lights[E]?.on):s.scene===D},applyScene(D){const k=n.scenes.find(E=>E.id===D);if(k){if(k.toggle&&O.sceneActive(D)){for(const E of I(k))b(E,{on:!1});for(const E of I(k,"acs"))T(E,{on:!1});s.scene===D&&(s.scene=null),f({type:"bulk"});return}for(const E of Object.keys(s.lights)){if(t.get(E).dumb)continue;const U={...Qa(t.get(E))?k.lights["*"]||{}:{},...k.lights[E]||{}};!("color"in U)&&"temp"in U&&(U.color=null),b(E,U)}for(const E of Object.keys(s.acs)){const U={...i.get(E).critical?{}:k.acs["*"]||{},...k.acs[E]||{}};Object.keys(U).length&&T(E,U)}s.scene=D,f({type:"bulk",scene:D})}},share(){s.lights,s.acs,s.scene},adopt(D){let k=!1;for(const[U,N]of Object.entries(D.lights||{}))k=b(U,N,{remote:!0})||k;for(const[U,N]of Object.entries(D.acs||{}))k=T(U,N,{remote:!0})||k;const E=D.scene??null;E!==s.scene&&(s.scene=E,k=!0),k&&f({type:"bulk",remote:!0,adopted:!0,source:D.source||null})},applyRemote(D){let k=!1;for(const[E,U]of Object.entries(D.lights||{}))k=b(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(D.acs||{}))k=T(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(D.features||{}))!s.acs[E]||JSON.stringify(o[E])===JSON.stringify(U)||(o[E]=U,k=!0);k&&f({type:"bulk",remote:!0})}};return setInterval(()=>{let D=!1;for(const[k,E]of Object.entries(s.acs)){const U=i.get(k);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),$=E.on&&E.mode!=="fan"?E.target:N,z=E.on?.2:.1,se=Math.abs($-E.roomTemp)<=z?$:E.roomTemp+Math.sign($-E.roomTemp)*z;se!==E.roomTemp&&(E.roomTemp=Math.round(se*10)/10,D=!0)}if(D){for(const k of e)k({type:"tick"});l()}},3e3),O}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="186",M0=0,dd=1,S0=2,$o=1,b0=2,Ho=3,As=0,ei=1,di=2,Oi=0,Xo=1,_a=2,hd=3,fd=4,w0=5,oo=100,E0=101,T0=102,A0=103,C0=104,R0=200,P0=201,L0=202,D0=203,Sf=204,bf=205,I0=206,U0=207,N0=208,F0=209,O0=210,k0=211,B0=212,z0=213,H0=214,uc=0,dc=1,hc=2,er=3,fc=4,pc=5,mc=6,gc=7,wf=0,G0=1,V0=2,ki=0,gu=1,vu=2,_u=3,Na=4,xu=5,yu=6,Mu=7,Ef=300,Cs=301,ho=302,el=303,tl=304,Fa=306,xa=1e3,Zi=1001,vc=1002,Pn=1003,W0=1004,xr=1005,_n=1006,nl=1007,bs=1008,ri=1009,Tf=1010,Af=1011,tr=1012,Su=1013,Bi=1014,Ui=1015,Bn=1016,bu=1017,wu=1018,nr=1020,Cf=35902,Rf=35899,Pf=1021,Lf=1022,Mi=1023,es=1026,ws=1027,Df=1028,Eu=1029,Rs=1030,Tu=1031,Au=1033,la=33776,ca=33777,ua=33778,da=33779,_c=35840,xc=35841,yc=35842,Mc=35843,Sc=36196,bc=37492,wc=37496,Ec=37488,Tc=37489,ya=37490,Ac=37491,Cc=37808,Rc=37809,Pc=37810,Lc=37811,Dc=37812,Ic=37813,Uc=37814,Nc=37815,Fc=37816,Oc=37817,kc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,$c=36283,Xc=36284,Ma=36285,qc=36286,$0=3200,Yc=0,X0=1,ds="",vn="srgb",Sa="srgb-linear",ba="linear",Kt="srgb",il=7680,q0=519,Y0=512,K0=513,Z0=514,Cu=515,J0=516,j0=517,Ru=518,Q0=519,If=35044,pd=35048,md="300 es",Ni=2e3,ir=2001;function em(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){const n=wa("canvas");return n.style.display="block",n}const gd={};function Ea(...n){const e="THREE."+n.shift();console.log(e,...n)}function Uf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=Uf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Vt(...n){n=Uf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function co(...n){const e=n.join(" ");e in gd||(gd[e]=!0,xt(...n))}function nm(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const im={[uc]:dc,[hc]:mc,[fc]:gc,[er]:pc,[dc]:uc,[mc]:hc,[gc]:fc,[pc]:er};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vd=1234567;const qo=Math.PI/180,fo=180/Math.PI;function Ji(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function Pu(n,e){return(n%e+e)%e}function sm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function om(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function rm(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function am(n,e=1){return e-Math.abs(Pu(n,e*2)-e)}function lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function um(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dm(n,e){return n+Math.random()*(e-n)}function hm(n){return n*(.5-Math.random())}function fm(n){n!==void 0&&(vd=n);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(n){return n*qo}function mm(n){return n*fo}function gm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),f=o((e-i)/2),d=r((e-i)/2),h=o((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*f,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*f,a*u);break;case"ZXZ":n.set(l*f,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*h,a*u);break;case"YXY":n.set(l*h,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*h,a*c,a*u);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ts={DEG2RAD:qo,RAD2DEG:fo,generateUUID:Ji,clamp:At,euclideanModulo:Pu,mapLinear:sm,inverseLerp:om,lerp:Yo,damp:rm,pingpong:am,smoothstep:lm,smootherstep:cm,randInt:um,randFloat:dm,randFloatSpread:hm,seededRandom:fm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:vm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:xm,normalize:Zt,denormalize:yi};class at{static{at.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class go{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],d=o[r+0],h=o[r+1],g=o[r+2],v=o[r+3];if(f!==v||l!==d||u!==h||c!==g){let p=l*d+u*h+c*g+f*v;p<0&&(d=-d,h=-h,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){const y=Math.acos(p),R=Math.sin(y);m=Math.sin(m*y)/R,a=Math.sin(a*y)/R,l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a}else{l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a;const y=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=y,u*=y,c*=y,f*=y}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],f=o[r],d=o[r+1],h=o[r+2],g=o[r+3];return e[t]=a*g+c*f+l*h-u*d,e[t+1]=l*g+c*d+u*f-a*h,e[t+2]=u*g+c*h+a*d-l*f,e[t+3]=c*g-a*f-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),f=a(o/2),d=l(i/2),h=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"YXZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"ZXY":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"ZYX":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"YZX":this._x=d*c*f+u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f-d*h*g;break;case"XZY":this._x=d*c*f-u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f+d*h*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(o-u)*h,this._z=(r-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(c-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+u)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(o-u)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(r-s)/h,this._x=(o+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+l*u+r*f-a*c,this.y=i+l*c+a*u-o*f,this.z=s+l*f+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sl=new X,_d=new go;class bt{static{bt.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],R=s[4],M=s[7],A=s[2],P=s[5],B=s[8];return o[0]=r*v+a*y+l*A,o[3]=r*p+a*R+l*P,o[6]=r*m+a*M+l*B,o[1]=u*v+c*y+f*A,o[4]=u*p+c*R+f*P,o[7]=u*m+c*M+f*B,o[2]=d*v+h*y+g*A,o[5]=d*p+h*R+g*P,o[8]=d*m+h*M+g*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*r-a*u,d=a*l-c*o,h=u*o-r*l,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*u-c*i)*v,e[2]=(a*i-s*r)*v,e[3]=d*v,e[4]=(c*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=h*v,e[7]=(i*l-u*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(e,t)),this}rotate(e){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ol=new bt,xd=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){const n={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Kt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Kt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sa]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const Ft=ym();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fs;class Mm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=wa("canvas")),Fs.width=e.width,Fs.height=e.height;const s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ji(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sm=0;class Lu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(rl(s[r].image)):o.push(rl(s[r]))}else o=rl(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let bm=0;const al=new X;class Ln extends Ds{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=Zi,s=Zi,o=_n,r=bs,a=Mi,l=ri,u=Ln.DEFAULT_ANISOTROPY,c=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ji(),this.name="",this.source=new Lu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Ef;Ln.DEFAULT_ANISOTROPY=1;class en{static{en.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],h=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(u+1)/2,M=(h+1)/2,A=(m+1)/2,P=(c+d)/4,B=(f+v)/4,S=(g+p)/4;return R>M&&R>A?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=B/i):M>A?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=P/s,o=S/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=B/o,s=S/o),this.set(i,s,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-v)/y,this.z=(d-c)/y,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wm extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Ln(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends wm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nf extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Em extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class sn{static{sn.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p)}set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=u,m[6]=c,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),o=1/Os.setFromMatrixColumn(e,1).length(),r=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=h+g*u,t[5]=d-v*u,t[9]=-a*l,t[2]=v-d*u,t[6]=g+h*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d+v*a,t[4]=g*a-h,t[8]=r*u,t[1]=r*f,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d-v*a,t[4]=-r*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=v-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=g*u-h,t[8]=d*u+v,t[1]=l*f,t[5]=v*u+d,t[9]=h*u-g,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=v-d*f,t[8]=g*f+h,t[1]=f,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=h*f+g,t[10]=d-v*f}else if(e.order==="XZY"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+v,t[5]=r*c,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*c,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Am)}lookAt(e,t,i){const s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ss.crossVectors(i,ii),ss.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ss.crossVectors(i,ii)),ss.normalize(),yr.crossVectors(ii,ss),s[0]=ss.x,s[4]=yr.x,s[8]=ii.x,s[1]=ss.y,s[5]=yr.y,s[9]=ii.y,s[2]=ss.z,s[6]=yr.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],R=i[7],M=i[11],A=i[15],P=s[0],B=s[4],S=s[8],x=s[12],b=s[1],T=s[5],I=s[9],F=s[13],O=s[2],D=s[6],k=s[10],E=s[14],U=s[3],N=s[7],$=s[11],z=s[15];return o[0]=r*P+a*b+l*O+u*U,o[4]=r*B+a*T+l*D+u*N,o[8]=r*S+a*I+l*k+u*$,o[12]=r*x+a*F+l*E+u*z,o[1]=c*P+f*b+d*O+h*U,o[5]=c*B+f*T+d*D+h*N,o[9]=c*S+f*I+d*k+h*$,o[13]=c*x+f*F+d*E+h*z,o[2]=g*P+v*b+p*O+m*U,o[6]=g*B+v*T+p*D+m*N,o[10]=g*S+v*I+p*k+m*$,o[14]=g*x+v*F+p*E+m*z,o[3]=y*P+R*b+M*O+A*U,o[7]=y*B+R*T+M*D+A*N,o[11]=y*S+R*I+M*k+A*$,o[15]=y*x+R*F+M*E+A*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],h=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*h-u*d,R=a*h-u*f,M=a*d-l*f,A=r*h-u*c,P=r*d-l*c,B=r*f-a*c;return t*(v*y-p*R+m*M)-i*(g*y-p*A+m*P)+s*(g*R-v*A+m*B)-o*(g*M-v*P+p*B)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],h=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*a-i*r,R=t*l-s*r,M=t*u-o*r,A=i*l-s*a,P=i*u-o*a,B=s*u-o*l,S=c*v-f*g,x=c*p-d*g,b=c*m-h*g,T=f*p-d*v,I=f*m-h*v,F=d*m-h*p,O=y*F-R*I+M*T+A*b-P*x+B*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/O;return e[0]=(a*F-l*I+u*T)*D,e[1]=(s*I-i*F-o*T)*D,e[2]=(v*B-p*P+m*A)*D,e[3]=(d*P-f*B-h*A)*D,e[4]=(l*b-r*F-u*x)*D,e[5]=(t*F-s*b+o*x)*D,e[6]=(p*M-g*B-m*R)*D,e[7]=(c*B-d*M+h*R)*D,e[8]=(r*I-a*b+u*S)*D,e[9]=(i*b-t*I-o*S)*D,e[10]=(g*P-v*M+m*y)*D,e[11]=(f*M-c*P-h*y)*D,e[12]=(a*x-r*T-l*S)*D,e[13]=(t*T-i*x+s*S)*D,e[14]=(v*R-g*A-p*y)*D,e[15]=(c*A-f*R+d*y)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,f=a+a,d=o*u,h=o*c,g=o*f,v=r*c,p=r*f,m=a*f,y=l*u,R=l*c,M=l*f,A=i.x,P=i.y,B=i.z;return s[0]=(1-(v+m))*A,s[1]=(h+M)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(h-M)*P,s[5]=(1-(d+m))*P,s[6]=(p+y)*P,s[7]=0,s[8]=(g+R)*B,s[9]=(p-y)*B,s[10]=(1-(d+v))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Os.set(s[0],s[1],s[2]).length();const a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();o<0&&(r=-r),mi.copy(this);const u=1/r,c=1/a,f=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2*o/(t-e),f=2*o/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(l)g=o/(r-o),v=r*o/(r-o);else if(a===Ni)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===ir)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(l)g=1/(r-o),v=r/(r-o);else if(a===Ni)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===ir)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Os=new X,mi=new sn,Tm=new X(0,0,0),Am=new X(1,1,1),ss=new X,yr=new X,ii=new X,Md=new sn,Sd=new go;class hs{constructor(e=0,t=0,i=0,s=hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,h),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hs.DEFAULT_ORDER="XYZ";let Du=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0;const bd=new X,ks=new go,Hi=new sn,Mr=new X,Eo=new X,Rm=new X,Pm=new go,wd=new X(1,0,0),Ed=new X(0,1,0),Td=new X(0,0,1),Ad={type:"added"},Lm={type:"removed"},Bs={type:"childadded",child:null},ll={type:"childremoved",child:null};class yn extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new X,t=new hs,i=new go,s=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new sn},normalMatrix:{value:new bt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Eo,Mr,this.up):Hi.lookAt(Mr,Eo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Hi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),f=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new X(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dm={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(u,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),h=.02,g=.005;u.inputState.pinching&&d>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=Pu(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=ul(r,o,e+1/3),this.g=ul(r,o,e),this.b=ul(r,o,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(o){o!==void 0&&parseFloat(o)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=Ff[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Ft.workingToColorSpace(Nn.copy(this),e),Math.round(At(Nn.r*255,0,255))*65536+Math.round(At(Nn.g*255,0,255))*256+Math.round(At(Nn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Nn.copy(this),t);const i=Nn.r,s=Nn.g,o=Nn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const f=r-a;switch(u=c<=.5?f/(r+a):f/(2-r-a),r){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=vn){Ft.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,i=Nn.g,s=Nn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Sr);const i=Yo(os.h,Sr.h,t),s=Yo(os.s,Sr.s,t),o=Yo(os.l,Sr.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new et;et.NAMES=Ff;class Im extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gi=new X,Gi=new X,dl=new X,Vi=new X,zs=new X,Hs=new X,Cd=new X,hl=new X,fl=new X,pl=new X,ml=new en,gl=new en,vl=new en;class hi{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){gi.subVectors(s,t),Gi.subVectors(i,t),dl.subVectors(e,t);const r=gi.dot(gi),a=gi.dot(Gi),l=gi.dot(dl),u=Gi.dot(Gi),c=Gi.dot(dl),f=r*u-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,h=(u*l-a*c)*d,g=(r*c-a*l)*d;return o.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vi.x),l.addScaledVector(r,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,i),vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ml,o.x),r.addScaledVector(gl,o.y),r.addScaledVector(vl,o.z),r}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Gi.subVectors(e,t),gi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),gi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;zs.subVectors(s,i),Hs.subVectors(o,i),hl.subVectors(e,i);const l=zs.dot(hl),u=Hs.dot(hl);if(l<=0&&u<=0)return t.copy(i);fl.subVectors(e,s);const c=zs.dot(fl),f=Hs.dot(fl);if(c>=0&&f<=c)return t.copy(s);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(zs,r);pl.subVectors(e,o);const h=zs.dot(pl),g=Hs.dot(pl);if(g>=0&&h<=g)return t.copy(o);const v=h*u-l*g;if(v<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Hs,a);const p=c*g-h*f;if(p<=0&&f-c>=0&&h-g>=0)return Cd.subVectors(o,s),a=(f-c)/(f-c+(h-g)),t.copy(s).addScaledVector(Cd,a);const m=1/(p+v+d);return r=v*m,a=d*m,t.copy(i).addScaledVector(zs,r).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,vi):vi.fromBufferAttribute(o,r),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),wr.subVectors(this.max,To),Gs.subVectors(e.a,To),Vs.subVectors(e.b,To),Ws.subVectors(e.c,To),rs.subVectors(Vs,Gs),as.subVectors(Ws,Vs),ps.subVectors(Gs,Ws);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-ps.z,ps.y,rs.z,0,-rs.x,as.z,0,-as.x,ps.z,0,-ps.x,-rs.y,rs.x,0,-as.y,as.x,0,-ps.y,ps.x,0];return!_l(t,Gs,Vs,Ws,wr)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,Gs,Vs,Ws,wr))?!1:(Er.crossVectors(rs,as),t=[Er.x,Er.y,Er.z],_l(t,Gs,Vs,Ws,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new X,new X,new X,new X,new X,new X,new X,new X],vi=new X,br=new bi,Gs=new X,Vs=new X,Ws=new X,rs=new X,as=new X,ps=new X,To=new X,wr=new X,Er=new X,ms=new X;function _l(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ms.fromArray(n,o);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),u=t.dot(ms),c=i.dot(ms);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const gn=new X,Tr=new at;let Um=0;class Qn extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=If,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Of extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class kf extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Gt extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Nm=new bi,Ao=new X,xl=new X;class lr{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Nm.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const t=Ao.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(xl)),this.expandByPoint(Ao.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Fm=0;const ci=new sn,yl=new yn,$s=new X,si=new bi,Co=new bi,Tn=new X;class pn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(em(e)?kf:Of)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new bt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Gt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];si.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(si.min,Co.min),si.expandByPoint(Tn),Tn.addVectors(si.max,Co.max),si.expandByPoint(Tn)):(si.expandByPoint(Co.min),si.expandByPoint(Co.max))}si.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Tn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Tn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Tn.fromBufferAttribute(a,u),l&&($s.fromBufferAttribute(e,u),Tn.add($s)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new X,l[S]=new X;const u=new X,c=new X,f=new X,d=new at,h=new at,g=new at,v=new X,p=new X;function m(S,x,b){u.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,b),d.fromBufferAttribute(o,S),h.fromBufferAttribute(o,x),g.fromBufferAttribute(o,b),c.sub(u),f.sub(u),h.sub(d),g.sub(d);const T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),p.copy(f).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(T),a[S].add(v),a[x].add(v),a[b].add(v),l[S].add(p),l[x].add(p),l[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,x=y.length;S<x;++S){const b=y[S],T=b.start,I=b.count;for(let F=T,O=T+I;F<O;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const R=new X,M=new X,A=new X,P=new X;function B(S){A.fromBufferAttribute(s,S),P.copy(A);const x=a[S];R.copy(x),R.sub(A.multiplyScalar(A.dot(x))).normalize(),M.crossVectors(P,x);const T=M.dot(l[S])<0?-1:1;r.setXYZW(S,R.x,R.y,R.z,T)}for(let S=0,x=y.length;S<x;++S){const b=y[S],T=b.start,I=b.count;for(let F=T,O=T+I;F<O;F+=3)B(e.getX(F+0)),B(e.getX(F+1)),B(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,u=new X,c=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let h=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*c;for(let m=0;m<c;m++)d[g++]=u[h++]}return new Qn(d,c,f)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const h=u[f];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],f=o[u];for(let d=0,h=f.length;d<h;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const f=r[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Vn=new X;class Fi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ml=new X,Om=new X,km=new bt;class us{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ml.subVectors(i,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ml),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||km.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Bm=0;class vo extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Xo,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=bf,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new us().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sr extends vo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xs;const Ro=new X,qs=new X,Ys=new X,Ks=new at,Po=new at,zf=new sn,Ar=new X,Lo=new X,Cr=new X,Rd=new at,Sl=new at,Pd=new at;class Ta extends yn{constructor(e=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new pn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bf(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new Fi(i,3,0,!1)),Xs.setAttribute("uv",new Fi(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new at(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Rr(Ar.set(-.5,-.5,0),Ys,r,qs,s,o),Rr(Lo.set(.5,-.5,0),Ys,r,qs,s,o),Rr(Cr.set(.5,.5,0),Ys,r,qs,s,o),Rd.set(0,0),Sl.set(1,0),Pd.set(1,1);let a=e.ray.intersectTriangle(Ar,Lo,Cr,!1,Ro);if(a===null&&(Rr(Lo.set(-.5,.5,0),Ys,r,qs,s,o),Sl.set(0,1),a=e.ray.intersectTriangle(Ar,Cr,Lo,!1,Ro),a===null))return;const l=e.ray.origin.distanceTo(Ro);l<e.near||l>e.far||t.push({distance:l,point:Ro.clone(),uv:hi.getInterpolation(Ro,Ar,Lo,Cr,Rd,Sl,Pd,new at),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rr(n,e,t,i,s,o){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Po.x=o*Ks.x-s*Ks.y,Po.y=s*Ks.x+o*Ks.y):Po.copy(Ks),n.copy(e),n.x+=Po.x,n.y+=Po.y,n.applyMatrix4(zf)}const $i=new X,bl=new X,Pr=new X,Lr=new X;class Hf{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bl.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(bl);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Pr),a=Lr.dot(this.direction),l=-Lr.dot(Pr),u=Lr.lengthSq(),c=Math.abs(1-r*r);let f,d,h,g;if(c>0)if(f=r*l-a,d=r*a-l,g=o*c,f>=0)if(d>=-g)if(d<=g){const v=1/c;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*l)+u}else d=o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d=-o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+u):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bl).addScaledVector(Pr,d),h}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);const i=$i.dot(this.direction),s=$i.dot($i)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-r.x,d=e.y-r.y,h=e.z-r.z,g=t.x-r.x,v=t.y-r.y,p=t.z-r.z,m=i.x-r.x,y=i.y-r.y,R=i.z-r.z,M=Math.abs(l),A=Math.abs(u),P=Math.abs(c);let B,S,x,b,T,I,F,O,D,k,E,U;if(M>=A&&M>=P?(x=l,I=f,D=g,U=m,l>=0?(B=u,S=c,b=d,T=h,F=v,O=p,k=y,E=R):(B=c,S=u,b=h,T=d,F=p,O=v,k=R,E=y)):A>=P?(x=u,I=d,D=v,U=y,u>=0?(B=c,S=l,b=h,T=f,F=p,O=g,k=R,E=m):(B=l,S=c,b=f,T=h,F=g,O=p,k=m,E=R)):(x=c,I=h,D=p,U=R,c>=0?(B=l,S=u,b=f,T=d,F=g,O=v,k=m,E=y):(B=u,S=l,b=d,T=f,F=v,O=g,k=y,E=m)),x===0)return null;const N=B/x,$=S/x,z=1/x,se=b-N*I,ae=T-$*I,Ee=F-N*D,Ae=O-$*D,qe=k-N*U,Y=E-$*U,J=qe*Ae-Y*Ee,ye=se*Y-ae*qe,Qe=Ee*ae-Ae*se;if(s){if(J<0||ye<0||Qe<0)return null}else if((J<0||ye<0||Qe<0)&&(J>0||ye>0||Qe>0))return null;const Fe=J+ye+Qe;if(Fe===0)return null;const yt=z*(J*I+ye*D+Qe*U);return(Fe>0?yt<0:yt>0)?null:this.at(yt/Fe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fi extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ld=new sn,gs=new Hf,Dr=new lr,Dd=new X,Ir=new X,Ur=new X,Nr=new X,wl=new X,Fr=new X,Id=new X,Or=new X;class dt extends yn{constructor(e=new pn,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Fr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],f=o[l];c!==0&&(wl.fromBufferAttribute(f,e),r?Fr.addScaledVector(wl,c):Fr.addScaledVector(wl.sub(t),c))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(o),gs.copy(e.ray).recast(e.near),!(Dr.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Dr,Dd)===null||gs.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(o).invert(),gs.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,f=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=a.getX(M),B=a.getX(M+1),S=a.getX(M+2);s=kr(this,m,e,i,u,c,f,P,B,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=M,B=M+1,S=M+2;s=kr(this,m,e,i,u,c,f,P,B,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=p,R=p+1,M=p+2;s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function zm(n,e,t,i,s,o,r,a){let l;if(e.side===ei?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===As,a),l===null)return null;Or.copy(a),Or.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Or);return u<t.near||u>t.far?null:{distance:u,point:Or.clone(),object:n}}function kr(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Ir),n.getVertexPosition(l,Ur),n.getVertexPosition(u,Nr);const c=zm(n,e,t,i,Ir,Ur,Nr,Id);if(c){const f=new X;hi.getBarycoord(Id,Ir,Ur,Nr,f),s&&(c.uv=hi.getInterpolatedAttribute(s,a,l,u,f,new at)),o&&(c.uv1=hi.getInterpolatedAttribute(o,a,l,u,f,new at)),r&&(c.normal=hi.getInterpolatedAttribute(r,a,l,u,f,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};hi.getNormal(Ir,Ur,Nr,d.normal),c.face=d,c.barycoord=f}return c}class Hm extends Ln{constructor(e=null,t=1,i=1,s,o,r,a,l,u=Pn,c=Pn,f,d){super(null,r,a,l,u,c,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vs=new lr,Gm=new at(.5,.5),Br=new X;class Iu{constructor(e=new us,t=new us,i=new us,s=new us,o=new us,r=new us){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],f=o[5],d=o[6],h=o[7],g=o[8],v=o[9],p=o[10],m=o[11],y=o[12],R=o[13],M=o[14],A=o[15];if(s[0].setComponents(u-r,h-c,m-g,A-y).normalize(),s[1].setComponents(u+r,h+c,m+g,A+y).normalize(),s[2].setComponents(u+a,h+f,m+v,A+R).normalize(),s[3].setComponents(u-a,h-f,m-v,A-R).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,h-d,m-p,A-M).normalize();else if(s[4].setComponents(u-l,h-d,m-p,A-M).normalize(),t===Ni)s[5].setComponents(u+l,h+d,m+p,A+M).normalize();else if(t===ir)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=Gm.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vm extends Ln{constructor(e,t,i,s,o=_n,r=_n,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const c=this;function f(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Gf extends Ln{constructor(e=[],t=Cs,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Is extends Ln{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or extends Ln{constructor(e,t,i=Bi,s,o,r,a=Pn,l=Pn,u,c=es,f=1){if(c!==es&&c!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wm extends or{constructor(e,t=Bi,i=Cs,s,o,r=Pn,a=Pn,l,u=es){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vf extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yn extends pn{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(f,2));function g(v,p,m,y,R,M,A,P,B,S,x){const b=M/B,T=A/S,I=M/2,F=A/2,O=P/2,D=B+1,k=S+1;let E=0,U=0;const N=new X;for(let $=0;$<k;$++){const z=$*T-F;for(let se=0;se<D;se++){const ae=se*b-I;N[v]=ae*y,N[p]=z*R,N[m]=O,u.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=P>0?1:-1,c.push(N.x,N.y,N.z),f.push(se/B),f.push(1-$/S),E+=1}}for(let $=0;$<S;$++)for(let z=0;z<B;z++){const se=d+z+D*$,ae=d+z+D*($+1),Ee=d+(z+1)+D*($+1),Ae=d+(z+1)+D*$;l.push(se,ae,Ae),l.push(ae,Ee,Ae),U+=6}a.addGroup(h,U,x),h+=U,d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Uu extends pn{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+o,v=s+1,p=new X,m=new X;for(let y=0;y<=g;y++){let R=0,M=0,A=0,P=0;if(y<=i){const x=y/i,b=x*Math.PI/2;M=-c-e*Math.cos(b),A=e*Math.sin(b),P=-e*Math.cos(b),R=x*f}else if(y<=i+o){const x=(y-i)/o;M=-c+x*t,A=e,P=0,R=f+x*d}else{const x=(y-i-o)/i,b=x*Math.PI/2;M=c+e*Math.sin(b),A=e*Math.cos(b),P=e*Math.sin(b),R=f+d+x*f}const B=Math.max(0,Math.min(1,R/h));let S=0;y===0?S=.5/s:y===g&&(S=-.5/s);for(let x=0;x<=s;x++){const b=x/s,T=b*Math.PI*2,I=Math.sin(T),F=Math.cos(T);m.x=-A*F,m.y=M,m.z=A*I,a.push(m.x,m.y,m.z),p.set(-A*F,P,A*I),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+S,B)}if(y>0){const x=(y-1)*v;for(let b=0;b<s;b++){const T=x+b,I=x+b+1,F=y*v+b,O=y*v+b+1;r.push(T,I,F),r.push(I,O,F)}}}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Nu extends pn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new X,c=new at;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends pn{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],f=[],d=[],h=[];let g=0;const v=[],p=i/2;let m=0;y(),r===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(h,2));function y(){const M=new X,A=new X;let P=0;const B=(t-e)/i;for(let S=0;S<=o;S++){const x=[],b=S/o,T=b*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,O=F*l+a,D=Math.sin(O),k=Math.cos(O);A.x=T*D,A.y=-b*i+p,A.z=T*k,f.push(A.x,A.y,A.z),M.set(D,B,k).normalize(),d.push(M.x,M.y,M.z),h.push(F,1-b),x.push(g++)}v.push(x)}for(let S=0;S<s;S++)for(let x=0;x<o;x++){const b=v[x][S],T=v[x+1][S],I=v[x+1][S+1],F=v[x][S+1];(e>0||x!==0)&&(c.push(b,T,F),P+=3),(t>0||x!==o-1)&&(c.push(T,I,F),P+=3)}u.addGroup(m,P,0),m+=P}function R(M){const A=g,P=new at,B=new X;let S=0;const x=M===!0?e:t,b=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*b,0),d.push(0,b,0),h.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const O=I/s*l+a,D=Math.cos(O),k=Math.sin(O);B.x=x*k,B.y=p*b,B.z=x*D,f.push(B.x,B.y,B.z),d.push(0,b,0),P.x=D*.5+.5,P.y=k*.5*b+.5,h.push(P.x,P.y),g++}for(let I=0;I<s;I++){const F=A+I,O=T+I;M===!0?c.push(O,O+1,F):c.push(O+1,O,F),S+=3}u.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oa extends pn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(o.slice(),3)),this.setAttribute("uv",new Gt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const R=new X,M=new X,A=new X;for(let P=0;P<t.length;P+=3)h(t[P+0],R),h(t[P+1],M),h(t[P+2],A),l(R,M,A,y)}function l(y,R,M,A){const P=A+1,B=[];for(let S=0;S<=P;S++){B[S]=[];const x=y.clone().lerp(M,S/P),b=R.clone().lerp(M,S/P),T=P-S;for(let I=0;I<=T;I++)I===0&&S===P?B[S][I]=x:B[S][I]=x.clone().lerp(b,I/T)}for(let S=0;S<P;S++)for(let x=0;x<2*(P-S)-1;x++){const b=Math.floor(x/2);x%2===0?(d(B[S][b+1]),d(B[S+1][b]),d(B[S][b])):(d(B[S][b+1]),d(B[S+1][b+1]),d(B[S+1][b]))}}function u(y){const R=new X;for(let M=0;M<o.length;M+=3)R.x=o[M+0],R.y=o[M+1],R.z=o[M+2],R.normalize().multiplyScalar(y),o[M+0]=R.x,o[M+1]=R.y,o[M+2]=R.z}function c(){const y=new X;for(let R=0;R<o.length;R+=3){y.x=o[R+0],y.y=o[R+1],y.z=o[R+2];const M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;r.push(M,1-A)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){const R=r[y+0],M=r[y+2],A=r[y+4],P=Math.max(R,M,A),B=Math.min(R,M,A);P>.9&&B<.1&&(R<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function h(y,R){const M=y*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function g(){const y=new X,R=new X,M=new X,A=new X,P=new at,B=new at,S=new at;for(let x=0,b=0;x<o.length;x+=9,b+=6){y.set(o[x+0],o[x+1],o[x+2]),R.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),P.set(r[b+0],r[b+1]),B.set(r[b+2],r[b+3]),S.set(r[b+4],r[b+5]),A.copy(y).add(R).add(M).divideScalar(3);const T=p(A);v(P,b+0,y,T),v(B,b+2,R,T),v(S,b+4,M,T)}}function v(y,R,M,A){A<0&&y.x===1&&(r[R]=y.x-1),M.x===0&&M.z===0&&(r[R]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.vertices,e.indices,e.radius,e.detail)}}class Fu extends Oa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class Ou extends Oa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ou(e.radius,e.detail)}}class zi extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,f=e/a,d=t/l,h=[],g=[],v=[],p=[];for(let m=0;m<c;m++){const y=m*d-r;for(let R=0;R<u;R++){const M=R*f-o;g.push(M,-y,0),v.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const R=y+u*m,M=y+u*(m+1),A=y+1+u*(m+1),P=y+1+u*m;h.push(R,M,P),h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ku extends pn{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let f=e;const d=(t-e)/s,h=new X,g=new at;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const m=o+p/i*r;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){const p=v*(i+1);for(let m=0;m<i;m++){const y=m+p,R=y,M=y+i+1,A=y+i+2,P=y+1;a.push(R,M,P),a.push(M,A,P)}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Di extends pn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],f=new X,d=new X,h=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],R=m/i,M=r+R*a,A=e*Math.cos(M),P=Math.sqrt(e*e-A*A);let B=0;m===0&&r===0?B=.5/t:m===i&&l===Math.PI&&(B=-.5/t);for(let S=0;S<=t;S++){const x=S/t,b=s+x*o;f.x=-P*Math.cos(b),f.y=A,f.z=P*Math.sin(b),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(x+B,1-R),y.push(u++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const R=c[m][y+1],M=c[m][y],A=c[m+1][y],P=c[m+1][y+1];(m!==0||r>0)&&h.push(R,M,P),(m!==i-1||l<Math.PI)&&h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _i extends pn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],f=[],d=new X,h=new X,g=new X;for(let v=0;v<=i;v++){const p=r+v/i*a;for(let m=0;m<=s;m++){const y=m/s*o;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),u.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,R=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,y,M),l.push(y,R,M)}this.setIndex(l),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class $m extends pn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,o=new X;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const f=l[u],d=f.start,h=f.count;for(let g=d,v=d+h;g<v;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),y=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,y),Ud(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,f=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,f),Ud(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new Gt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Ud(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function po(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Nd(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Nd(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){const e={};for(let t=0;t<n.length;t++){const i=po(n[t]);for(const s in i)e[s]=i[s]}return e}function Nd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const Ps={clone:po,merge:$n};var qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new sn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $f extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Km extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zm extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ka extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Jm extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const El=new sn,Fd=new X,Od=new X;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new X,Hr=new go,Ti=new X;let Xf=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,Hr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zr,Hr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ls=new X,kd=new at,Bd=new at;class Jn extends Xf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Bd),t.subVectors(Bd,kd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jm extends Bu{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=fo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class qf extends ka{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new jm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Qm extends Bu{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ba extends ka{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class za extends Xf{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eg extends Bu{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zd extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new eg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class tg extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Zs=-90,Js=1;class ng extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Zs,Js,e,t);s.layers=this.layers,this.add(s);const o=new Jn(Zs,Js,e,t);o.layers=this.layers,this.add(o);const r=new Jn(Zs,Js,e,t);r.layers=this.layers,this.add(r);const a=new Jn(Zs,Js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Zs,Js,e,t);l.layers=this.layers,this.add(l);const u=new Jn(Zs,Js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ig extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class sg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=og.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function og(){this._document.hidden===!1&&this.reset()}class Kc extends Bf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Hd=new sn;class rg{constructor(e,t,i=0,s=1/0){this.ray=new Hf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Du,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(e,t=!0,i=[]){return Zc(e,this,i,t),i.sort(Gd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)Zc(e[s],this,i,t);return i.sort(Gd),i}}function Gd(n,e){return n.distance-e.distance}function Zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Zc(o[r],e,t,!0)}}class Yf{static{Yf.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const Vd=new X,Gr=new X,js=new X,Qs=new X,Tl=new X,ag=new X,lg=new X;class cg{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Vd.subVectors(e,this.start),Gr.subVectors(this.end,this.start);const i=Gr.dot(Gr);if(i===0)return 0;let o=Gr.dot(Vd)/i;return t&&(o=At(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=ag,i=lg){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;js.subVectors(u,a),Qs.subVectors(c,l),Tl.subVectors(a,l);const f=js.dot(js),d=Qs.dot(Qs),h=Qs.dot(Tl);if(f<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)o=0,r=h/d,r=At(r,0,1);else{const g=js.dot(Tl);if(d<=s)r=0,o=At(-g/f,0,1);else{const v=js.dot(Qs),p=f*d-v*v;p!==0?o=At((v*h-g*d)/p,0,1):o=0,r=(v*o+h)/d,r<0?(r=0,o=At(-g/f,0,1)):r>1&&(r=1,o=At((v-g)/f,0,1))}}return t.copy(a).addScaledVector(js,o),i.copy(l).addScaledVector(Qs,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Wd(n,e,t,i){const s=ug(i);switch(t){case Pf:return n*e;case Df:return n*e/s.components*s.byteLength;case Eu:return n*e/s.components*s.byteLength;case Rs:return n*e*2/s.components*s.byteLength;case Tu:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case Au:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(n,8)*Math.max(e,8)/2;case Sc:case bc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:case ya:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ma:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(n){switch(n){case ri:case Tf:return{byteLength:1,components:1};case tr:case Af:case Bn:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Bi:case Su:case Ui:return{byteLength:4,components:1};case Cf:case Rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kf(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function dg(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cv=`PhysicalMaterial material;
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
#endif`,uv=`uniform sampler2D dfgLUT;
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
}`,dv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sv=`#if defined( USE_POINTS_UV )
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
#endif`,bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jv=`float getShadowMask() {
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,B_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:hg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:vg,aomap_fragment:_g,aomap_pars_fragment:xg,batching_pars_vertex:yg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:bg,bsdfs:wg,iridescence_fragment:Eg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Pg,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ig,color_vertex:Ug,common:Ng,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:Og,displacementmap_pars_vertex:kg,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:Hg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Wg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:sv,envmap_vertex:Yg,fog_vertex:Kg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:ev,lights_lambert_fragment:tv,lights_lambert_pars_fragment:nv,lights_pars_begin:iv,lights_toon_fragment:ov,lights_toon_pars_fragment:rv,lights_phong_fragment:av,lights_phong_pars_fragment:lv,lights_physical_fragment:cv,lights_physical_pars_fragment:uv,lights_fragment_begin:dv,lights_fragment_maps:hv,lights_fragment_end:fv,lightprobes_pars_fragment:pv,logdepthbuf_fragment:mv,logdepthbuf_pars_fragment:gv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:_v,map_fragment:xv,map_pars_fragment:yv,map_particle_fragment:Mv,map_particle_pars_fragment:Sv,metalnessmap_fragment:bv,metalnessmap_pars_fragment:wv,morphinstance_vertex:Ev,morphcolor_vertex:Tv,morphnormal_vertex:Av,morphtarget_pars_vertex:Cv,morphtarget_vertex:Rv,normal_fragment_begin:Pv,normal_fragment_maps:Lv,normal_pars_fragment:Dv,normal_pars_vertex:Iv,normal_vertex:Uv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Fv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Bv,opaque_fragment:zv,packing:Hv,premultiplied_alpha_fragment:Gv,project_vertex:Vv,dithering_fragment:Wv,dithering_pars_fragment:$v,roughnessmap_fragment:Xv,roughnessmap_pars_fragment:qv,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:Kv,shadowmap_vertex:Zv,shadowmask_pars_fragment:Jv,skinbase_vertex:jv,skinning_pars_vertex:Qv,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:o_,transmission_fragment:r_,transmission_pars_fragment:a_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:u_,worldpos_vertex:d_,background_vert:h_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:v_,depth_vert:__,depth_frag:x_,distance_vert:y_,distance_frag:M_,equirect_vert:S_,equirect_frag:b_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:C_,meshlambert_frag:R_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:I_,meshphong_vert:U_,meshphong_frag:N_,meshphysical_vert:F_,meshphysical_frag:O_,meshtoon_vert:k_,meshtoon_frag:B_,points_vert:z_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:$_},We={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},jn={basic:{uniforms:$n([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:$n([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:$n([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:$n([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:$n([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new et(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:$n([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:$n([We.points,We.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:$n([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:$n([We.common,We.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:$n([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:$n([We.sprite,We.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:$n([We.common,We.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:$n([We.lights,We.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};jn.physical={uniforms:$n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};const Vr={r:0,b:0,g:0},X_=new sn,Zf=new bt;Zf.set(-1,0,0,0,1,0,0,0,1);function q_(n,e,t,i,s,o){const r=new et(0);let a=s===!0?0:1,l,u,c=null,f=0,d=null;function h(y){let R=y.isScene===!0?y.background:null;if(R&&R.isTexture){const M=y.backgroundBlurriness>0;R=e.get(R,M)}return R}function g(y){let R=!1;const M=h(y);M===null?p(r,a):M&&M.isColor&&(p(M,1),R=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,R){const M=h(R);M&&(M.isCubeTexture||M.mapping===Fa)?(u===void 0&&(u=new dt(new Yn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:po(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Zf),u.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Kt,(c!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new dt(new zi(2,2),new xn({name:"BackgroundMaterial",uniforms:po(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,R){y.getRGB(Vr,Wf(n)),t.buffers.color.setClear(Vr.r,Vr.g,Vr.b,R,o)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,R=1){r.set(y),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(r,a)},render:g,addToRenderList:v,dispose:m}}function Y_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(T,I,F,O,D){let k=!1;const E=f(T,O,F,I);o!==E&&(o=E,u(o.object)),k=h(T,O,F,D),k&&g(T,O,F,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(T,I,F,O),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function u(T){return n.bindVertexArray(T)}function c(T){return n.deleteVertexArray(T)}function f(T,I,F,O){const D=O.wireframe===!0;let k=i[I.id];k===void 0&&(k={},i[I.id]=k);const E=T.isInstancedMesh===!0?T.id:0;let U=k[E];U===void 0&&(U={},k[E]=U);let N=U[F.id];N===void 0&&(N={},U[F.id]=N);let $=N[D];return $===void 0&&($=d(l()),N[D]=$),$}function d(T){const I=[],F=[],O=[];for(let D=0;D<t;D++)I[D]=0,F[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:T,attributes:{},index:null}}function h(T,I,F,O){const D=o.attributes,k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){const z=D[N];let se=k[N];if(se===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),z===void 0||z.attribute!==se||se&&z.data!==se.data)return!0;E++}return o.attributesNum!==E||o.index!==O}function g(T,I,F,O){const D={},k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){let z=k[N];z===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const se={};se.attribute=z,z&&z.data&&(se.data=z.data),D[N]=se,E++}o.attributes=D,o.attributesNum=E,o.index=O}function v(){const T=o.newAttributes;for(let I=0,F=T.length;I<F;I++)T[I]=0}function p(T){m(T,0)}function m(T,I){const F=o.newAttributes,O=o.enabledAttributes,D=o.attributeDivisors;F[T]=1,O[T]===0&&(n.enableVertexAttribArray(T),O[T]=1),D[T]!==I&&(n.vertexAttribDivisor(T,I),D[T]=I)}function y(){const T=o.newAttributes,I=o.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==T[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function R(T,I,F,O,D,k,E){E===!0?n.vertexAttribIPointer(T,I,F,D,k):n.vertexAttribPointer(T,I,F,O,D,k)}function M(T,I,F,O){v();const D=O.attributes,k=F.getAttributes(),E=I.defaultAttributeValues;for(const U in k){const N=k[U];if(N.location>=0){let $=D[U];if($===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){const z=$.normalized,se=$.itemSize,ae=e.get($);if(ae===void 0)continue;const Ee=ae.buffer,Ae=ae.type,qe=ae.bytesPerElement,Y=Ae===n.INT||Ae===n.UNSIGNED_INT||$.gpuType===Su;if($.isInterleavedBufferAttribute){const J=$.data,ye=J.stride,Qe=$.offset;if(J.isInstancedInterleavedBuffer){for(let Fe=0;Fe<N.locationSize;Fe++)m(N.location+Fe,J.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Fe=0;Fe<N.locationSize;Fe++)p(N.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let Fe=0;Fe<N.locationSize;Fe++)R(N.location+Fe,se/N.locationSize,Ae,z,ye*qe,(Qe+se/N.locationSize*Fe)*qe,Y)}else{if($.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)m(N.location+J,$.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<N.locationSize;J++)p(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let J=0;J<N.locationSize;J++)R(N.location+J,se/N.locationSize,Ae,z,se*qe,se/N.locationSize*J*qe,Y)}}else if(E!==void 0){const z=E[U];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(N.location,z);break;case 3:n.vertexAttrib3fv(N.location,z);break;case 4:n.vertexAttrib4fv(N.location,z);break;default:n.vertexAttrib1fv(N.location,z)}}}}y()}function A(){x();for(const T in i){const I=i[T];for(const F in I){const O=I[F];for(const D in O){const k=O[D];for(const E in k)c(k[E].object),delete k[E];delete O[D]}}delete i[T]}}function P(T){if(i[T.id]===void 0)return;const I=i[T.id];for(const F in I){const O=I[F];for(const D in O){const k=O[D];for(const E in k)c(k[E].object),delete k[E];delete O[D]}}delete i[T.id]}function B(T){for(const I in i){const F=i[I];for(const O in F){const D=F[O];if(D[T.id]===void 0)continue;const k=D[T.id];for(const E in k)c(k[E].object),delete k[E];delete D[T.id]}}}function S(T){for(const I in i){const F=i[I],O=T.isInstancedMesh===!0?T.id:0,D=F[O];if(D!==void 0){for(const k in D){const E=D[k];for(const U in E)c(E[U].object),delete E[U];delete D[k]}delete F[O],Object.keys(F).length===0&&delete i[I]}}}function x(){b(),r=!0,o!==s&&(o=s,u(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:S,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function K_(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Z_(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==Mi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const S=B===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==ri&&B!==Ui&&!S&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(xt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:P}}function J_(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new us,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||o&&!p)o?c(null):u();else{const y=o?0:i,R=y*4;let M=m.clippingState||null;l.value=M,M=c(g,d,R,h);for(let A=0;A!==R;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,h,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,M=h;R!==v;++R,M+=4)r.copy(f[R]).applyMatrix4(y,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const ao=4,j_=6,Q_=20,e1=256,Do=new za,$d=new et;let Al=null,Cl=0,Rl=0,Pl=!1;const t1=new X,_s=new X;class Xd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=t1}=o;Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Cl,Rl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Bn,format:Mi,colorSpace:Sa,depthBuffer:!1},s=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=n1(o)),this._blurMaterial=s1(o,e,t),this._ggxMaterial=i1(o,e,t)}return s}_compileMaterial(e){const t=new dt(new pn,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,s,o){const l=new Jn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor($d),f.toneMapping=ki,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new Yn,new fi({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy($d),m=!0);for(let R=0;R<6;R++){const M=R%3;M===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):M===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const A=this._cubeSize;eo(s,M*A,R>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=h,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Cs||e.mapping===ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;eo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-c*c),d=u*1.25,h=f*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-ao?i-g+ao:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=g-t,eo(o,p,m,3*v,2*v),s.setRenderTarget(o),s.render(a,Do),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,eo(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(a,Do)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],f=3*c*(s>this._lodMax-ao?s-this._lodMax+ao:0),d=4*(this._cubeSize-c);eo(t,f,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Do)}}function n1(n){const e=[],t=[];let i=n;const s=n-ao+1+j_;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,d=6,h=3,g=new Float32Array(h*d*f),v=new Float32Array(h*d*f);for(let m=0;m<f;m++){const y=m%3*2/3-1,R=m>2?0:-1,M=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];g.set(M,h*d*m);for(let A=0;A<d;A++){const P=c[A*2]*2-1,B=c[A*2+1]*2-1;m===0?_s.set(1,B,P):m===1?_s.set(-P,1,-B):m===2?_s.set(-P,B,1):m===3?_s.set(-1,B,-P):m===4?_s.set(-P,-1,B):_s.set(P,B,-1),_s.toArray(v,(m*d+A)*h)}}const p=new pn;p.setAttribute("position",new Qn(g,h)),p.setAttribute("outputDirection",new Qn(v,h)),t.push(new dt(p,null)),i>ao&&i--}return{lodMeshes:t,sizeLods:e}}function qd(n,e,t){const i=new Dn(n,e,t);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function i1(n,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:e1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function s1(n,e,t){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:Q_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Yd(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Kd(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Ha(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Jf extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),o=new xn({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Oi});o.uniforms.tEquirect.value=t;const r=new dt(s,o),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=_n),new ng(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function o1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?r(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===el||h===tl)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Jf(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",u),a(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const h=d.mapping,g=h===el||h===tl,v=h===Cs||h===ho;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Xd(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Xd(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,h){return h===el?d.mapping=Cs:h===tl&&(d.mapping=ho),d}function l(d){let h=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&h++;return h===g}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function r1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function a1(n,e,t,i){const s={},o=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const h=o.get(d);h&&(e.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(g===void 0)return;if(h!==null){const y=h.array;v=h.version;for(let R=0,M=y.length;R<M;R+=3){const A=y[R+0],P=y[R+1],B=y[R+2];d.push(A,P,P,B,B,A)}}else{const y=g.array;v=g.version;for(let R=0,M=y.length/3-1;R<M;R+=3){const A=R+0,P=R+1,B=R+2;d.push(A,P,P,B,B,A)}}const p=new(g.count>=65535?kf:Of)(d,1);p.version=v;const m=o.get(f);m&&e.remove(m),o.set(f,p)}function c(f){const d=o.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&u(f)}else u(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function l1(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(i,d,o,f*r),t.update(d,i,1)}function u(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,o,f*r,h),t.update(d,i,h))}function c(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,h);let v=0;for(let p=0;p<h;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function c1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Vt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u1(n,e,t){const i=new WeakMap,s=new en;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let R=0;h===!0&&(R=1),g===!0&&(R=2),v===!0&&(R=3);let M=a.attributes.position.count*R,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const P=new Float32Array(M*A*4*f),B=new Nf(P,M,A,f);B.type=Ui,B.needsUpdate=!0;const S=R*4;for(let b=0;b<f;b++){const T=p[b],I=m[b],F=y[b],O=M*A*4*b;for(let D=0;D<T.count;D++){const k=D*S;h===!0&&(s.fromBufferAttribute(T,D),P[O+k+0]=s.x,P[O+k+1]=s.y,P[O+k+2]=s.z,P[O+k+3]=0),g===!0&&(s.fromBufferAttribute(I,D),P[O+k+4]=s.x,P[O+k+5]=s.y,P[O+k+6]=s.z,P[O+k+7]=0),v===!0&&(s.fromBufferAttribute(F,D),P[O+k+8]=s.x,P[O+k+9]=s.y,P[O+k+10]=s.z,P[O+k+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new at(M,A)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function d1(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,f=u.geometry,d=e.get(u,f);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;o.get(h)!==c&&(h.update(),o.set(h,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const h1={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function f1(n,e,t,i,s,o){const r=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new pn;u.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Gt([0,2,0,0,2,0],2));const c=new $f({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(u,c),d=new za(-1,1,1,-1,0,1);let h=null,g=null,v=!1,p,m=null,y=[],R=!1;this.setSize=function(M,A){r.setSize(M,A),a!==null&&a.setSize(M,A),l!==null&&l.setSize(M,A);for(let P=0;P<y.length;P++){const B=y[P];B.setSize&&B.setSize(M,A)}},this.setEffects=function(M){y=M,R=y.length>0&&y[0].isRenderPass===!0;const A=r.width,P=r.height;y.length>0&&a===null&&(a=new Dn(A,P,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(A,P,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<y.length;B++){const S=y[B];S.setSize&&S.setSize(A,P)}},this.begin=function(M,A){if(v||M.toneMapping===ki&&y.length===0)return!1;if(m=A,A!==null){const P=A.width,B=A.height;(r.width!==P||r.height!==B)&&this.setSize(P,B)}return R===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ki,!0},this.hasRenderPass=function(){return R},this.end=function(M,A){M.toneMapping=p,v=!0;let P=r,B=a;for(let S=0;S<y.length;S++){const x=y[S];x.enabled!==!1&&(x.render(M,B,P,A),x.needsSwap!==!1&&(P=B,B=B===a?l:a))}if(h!==M.outputColorSpace||g!==M.toneMapping){h=M.outputColorSpace,g=M.toneMapping,c.defines={},Ft.getTransfer(h)===Kt&&(c.defines.SRGB_TRANSFER="");const S=h1[g];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(m),M.render(f,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const jf=new Ln,Jc=new or(1,1),Qf=new Nf,ep=new Em,tp=new Gf,Zd=[],Jd=[],jd=new Float32Array(16),Qd=new Float32Array(9),eh=new Float32Array(4);function _o(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=Zd[s];if(o===void 0&&(o=new Float32Array(s),Zd[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function g1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function v1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function _1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;eh.set(i),n.uniformMatrix2fv(this.addr,!1,eh),En(t,i)}}function x1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;Qd.set(i),n.uniformMatrix3fv(this.addr,!1,Qd),En(t,i)}}function y1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;jd.set(i),n.uniformMatrix4fv(this.addr,!1,jd),En(t,i)}}function M1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function b1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function w1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function E1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function A1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function R1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Jc.compareFunction=t.isReversedDepthBuffer()?Ru:Cu,o=Jc):o=jf,t.setTexture2D(e||o,s)}function P1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ep,s)}function L1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tp,s)}function D1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qf,s)}function I1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return _1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function U1(n,e){n.uniform1fv(this.addr,e)}function N1(n,e){const t=_o(e,this.size,2);n.uniform2fv(this.addr,t)}function F1(n,e){const t=_o(e,this.size,3);n.uniform3fv(this.addr,t)}function O1(n,e){const t=_o(e,this.size,4);n.uniform4fv(this.addr,t)}function k1(n,e){const t=_o(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B1(n,e){const t=_o(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z1(n,e){const t=_o(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H1(n,e){n.uniform1iv(this.addr,e)}function G1(n,e){n.uniform2iv(this.addr,e)}function V1(n,e){n.uniform3iv(this.addr,e)}function W1(n,e){n.uniform4iv(this.addr,e)}function $1(n,e){n.uniform1uiv(this.addr,e)}function X1(n,e){n.uniform2uiv(this.addr,e)}function q1(n,e){n.uniform3uiv(this.addr,e)}function Y1(n,e){n.uniform4uiv(this.addr,e)}function K1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);wn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Jc:r=jf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function Z1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);wn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ep,o[r])}function J1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);wn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||tp,o[r])}function j1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);wn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Qf,o[r])}function Q1(n){switch(n){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return O1;case 35674:return k1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return V1;case 35669:case 35673:return W1;case 5125:return $1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}class ex{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}}class tx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}}class nx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function th(n,e){n.seq.push(e),n.map[e.id]=e}function ix(n,e,t){const i=n.name,s=i.length;for(Ll.lastIndex=0;;){const o=Ll.exec(i),r=Ll.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){th(t,u===void 0?new ex(a,n,e):new tx(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new nx(a),th(t,f)),t=f}}}class ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);ix(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function nh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sx=37297;let ox=0;function rx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const ih=new bt;function ax(n){Ft._getMatrix(ih,Ft.workingColorSpace,n);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case ba:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+rx(n.getShaderSource(e),a)}else return o}function lx(n,e){const t=ax(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const cx={[gu]:"Linear",[vu]:"Reinhard",[_u]:"Cineon",[Na]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[xu]:"Custom"};function ux(n,e){const t=cx[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new X;function dx(){Ft.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function fx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function px(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Go(n){return n!==""}function oh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(mx,vx)}const gx=new Map;function vx(n,e){let t=Rt[e];if(t===void 0){const i=gx.get(e);if(i!==void 0)t=Rt[i],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jc(t)}const _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(n){return n.replace(_x,xx)}function xx(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function lh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const yx={[$o]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function Mx(n){return yx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sx={[Cs]:"ENVMAP_TYPE_CUBE",[ho]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE_UV"};function bx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Sx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const wx={[ho]:"ENVMAP_MODE_REFRACTION"};function Ex(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tx={[wf]:"ENVMAP_BLENDING_MULTIPLY",[G0]:"ENVMAP_BLENDING_MIX",[V0]:"ENVMAP_BLENDING_ADD"};function Ax(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[n.combine]||"ENVMAP_BLENDING_NONE"}function Cx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rx(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Mx(t),u=bx(t),c=Ex(t),f=Ax(t),d=Cx(t),h=hx(t),g=fx(o),v=s.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`)):(p=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),m=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ki?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),r=jc(r),r=oh(r,t),r=rh(r,t),a=jc(a),a=oh(a,t),a=rh(a,t),r=ah(r),a=ah(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=y+p+r,M=y+m+a,A=nh(s,s.VERTEX_SHADER,R),P=nh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function B(T){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(P)||"",D=I.trim(),k=F.trim(),E=O.trim();let U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,P);else{const $=sh(s,A,"vertex"),z=sh(s,P,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+$+`
`+z)}else D!==""?xt("WebGLProgram: Program Info Log:",D):(k===""||E==="")&&(N=!1);N&&(T.diagnostics={runnable:U,programLog:D,vertexShader:{log:k,prefix:p},fragmentShader:{log:E,prefix:m}})}s.deleteShader(A),s.deleteShader(P),S=new ha(s,v),x=px(s,v)}let S;this.getUniforms=function(){return S===void 0&&B(this),S};let x;this.getAttributes=function(){return x===void 0&&B(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,sx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ox++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=P,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dx(e),t.set(e,i)),i}}class Dx{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Ix(n){return n===Rs||n===ya||n===Ma}function Ux(n,e,t,i,s,o){const r=new Du,a=new Lx,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function v(S,x,b,T,I,F){const O=T.fog,D=I.geometry,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?T.environment:null,E=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,U=e.get(S.envMap||k,E),N=U&&U.mapping===Fa?U.image.height:null,$=h[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&xt("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=z!==void 0?z.length:0;let ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let Ee,Ae,qe,Y;if($){const Bt=jn[$];Ee=Bt.vertexShader,Ae=Bt.fragmentShader}else{Ee=S.vertexShader,Ae=S.fragmentShader;const Bt=a.getVertexShaderStage(S),Nt=a.getFragmentShaderStage(S);a.update(S,Bt,Nt),qe=Bt.id,Y=Nt.id}const J=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Qe=I.isInstancedMesh===!0,Fe=I.isBatchedMesh===!0,yt=!!S.map,$t=!!S.matcap,ft=!!U,Dt=!!S.aoMap,Wt=!!S.lightMap,ct=!!S.bumpMap&&S.wireframe===!1,Ot=!!S.normalMap,on=!!S.displacementMap,Mn=!!S.emissiveMap,qt=!!S.metalnessMap,kt=!!S.roughnessMap,Z=S.anisotropy>0,un=S.clearcoat>0,Lt=S.dispersion>0,W=S.retroreflectivity>0,w=S.iridescence>0,ne=S.sheen>0,ue=S.transmission>0,he=Z&&!!S.anisotropyMap,Ce=un&&!!S.clearcoatMap,ke=un&&!!S.clearcoatNormalMap,fe=un&&!!S.clearcoatRoughnessMap,pe=w&&!!S.iridescenceMap,ze=w&&!!S.iridescenceThicknessMap,Ze=ne&&!!S.sheenColorMap,be=ne&&!!S.sheenRoughnessMap,Be=!!S.specularMap,nt=!!S.specularColorMap,je=!!S.specularIntensityMap,pt=ue&&!!S.transmissionMap,j=ue&&!!S.thicknessMap,He=!!S.gradientMap,me=!!S.alphaMap,Ge=S.alphaTest>0,Ve=!!S.alphaHash,xe=!!S.extensions;let st=ki;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(st=n.toneMapping);const it={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:Ae,defines:S.defines,customVertexShaderID:qe,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&I._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&I.instanceColor!==null,instancingMorph:Qe&&I.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:$t,envMap:ft,envMapMode:ft&&U.mapping,envMapCubeUVHeight:N,aoMap:Dt,lightMap:Wt,bumpMap:ct,normalMap:Ot,displacementMap:on,emissiveMap:Mn,normalMapObjectSpace:Ot&&S.normalMapType===X0,normalMapTangentSpace:Ot&&S.normalMapType===Yc,packedNormalMap:Ot&&S.normalMapType===Yc&&Ix(S.normalMap.format),metalnessMap:qt,roughnessMap:kt,anisotropy:Z,anisotropyMap:he,clearcoat:un,clearcoatMap:Ce,clearcoatNormalMap:ke,clearcoatRoughnessMap:fe,dispersion:Lt,retroreflection:W,iridescence:w,iridescenceMap:pe,iridescenceThicknessMap:ze,sheen:ne,sheenColorMap:Ze,sheenRoughnessMap:be,specularMap:Be,specularColorMap:nt,specularIntensityMap:je,transmission:ue,transmissionMap:pt,thicknessMap:j,gradientMap:He,opaque:S.transparent===!1&&S.blending===Xo&&S.alphaToCoverage===!1,alphaMap:me,alphaTest:Ge,alphaHash:Ve,combine:S.combine,mapUv:yt&&g(S.map.channel),aoMapUv:Dt&&g(S.aoMap.channel),lightMapUv:Wt&&g(S.lightMap.channel),bumpMapUv:ct&&g(S.bumpMap.channel),normalMapUv:Ot&&g(S.normalMap.channel),displacementMapUv:on&&g(S.displacementMap.channel),emissiveMapUv:Mn&&g(S.emissiveMap.channel),metalnessMapUv:qt&&g(S.metalnessMap.channel),roughnessMapUv:kt&&g(S.roughnessMap.channel),anisotropyMapUv:he&&g(S.anisotropyMap.channel),clearcoatMapUv:Ce&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ke&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(S.sheenRoughnessMap.channel),specularMapUv:Be&&g(S.specularMap.channel),specularColorMapUv:nt&&g(S.specularColorMap.channel),specularIntensityMapUv:je&&g(S.specularIntensityMap.channel),transmissionMapUv:pt&&g(S.transmissionMap.channel),thicknessMapUv:j&&g(S.thicknessMap.channel),alphaMapUv:me&&g(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ot||Z),vertexNormals:!!D.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(yt||me),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||D.attributes.normal===void 0&&Ot===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ae,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&Ft.getTransfer(S.map.colorSpace)===Kt,decodeVideoTextureEmissive:Mn&&S.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(S.emissiveMap.colorSpace)===Kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===di,flipSided:S.side===ei,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)x.push(b),x.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(m(x,S),y(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function m(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numSunLights),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numSunLightShadows),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function R(S){const x=h[S.type];let b;if(x){const T=jn[x];b=Ps.clone(T.uniforms)}else b=S.uniforms;return b}function M(S,x){let b=c.get(x);return b!==void 0?++b.usedTimes:(b=new Rx(n,x,S,s),u.push(b),c.set(x,b)),b}function A(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),c.delete(S.cacheKey),S.destroy()}}function P(S){a.remove(S)}function B(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:R,acquireProgram:M,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:B}}function Nx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ch(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function uh(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:g,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=g,y.materialVariant=r(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,h,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const R=a(d,h,g,v,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function u(d,h,g,v,p,m){const y=a(d,h,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function c(d,h){t.length>1&&t.sort(d||Fx),i.length>1&&i.sort(h||ch),s.length>1&&s.sort(h||ch)}function f(){for(let d=e,h=n.length;d<h;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:f,sort:c}}function Ox(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new uh,n.set(i,[r])):s>=o.length?(r=new uh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function kx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new et};break;case"SpotLight":t={position:new X,direction:new X,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Bx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zx=0;function Hx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gx(n){const e=new kx,t=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,o=new sn,r=new sn;function a(u){let c=0,f=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,y=0,R=0,M=0,A=0,P=0,B=0,S=0,x=0,b=0;u.sort(Hx);for(let I=0,F=u.length;I<F;I++){const O=u[I],D=O.color,k=O.intensity,E=O.distance;let U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Rs?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=D.r*k,f+=D.g*k,d+=D.b*k;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],k);b++}else if(O.isSunLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=U;const se=$.getViewportCount();for(let ae=0;ae<se;ae++)i.sunShadowMatrix[v+ae]=$.getMatrix(ae),i.sunShadowCascade[v+ae]=$._cascadeData[ae];v+=se,g++}i.sun[h]=N,h++}else if(O.isDirectionalLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=N,p++}else if(O.isSpotLight){const N=e.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(D).multiplyScalar(k),N.distance=E,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[y]=N;const $=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,$.updateMatrices(O),O.castShadow&&x++),i.spotLightMatrix[y]=$.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=U,B++}y++}else if(O.isRectAreaLight){const N=e.get(O);N.color.copy(D).multiplyScalar(k),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[R]=N,R++}else if(O.isPointLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=O.shadow.matrix,P++}i.point[m]=N,m++}else if(O.isHemisphereLight){const N=e.get(O);N.skyColor.copy(O.color).multiplyScalar(k),N.groundColor.copy(O.groundColor).multiplyScalar(k),i.hemi[M]=N,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const T=i.hash;(T.sunLength!==h||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==R||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==P||T.numSpotShadows!==B||T.numSpotMaps!==S||T.numLightProbes!==b)&&(i.sun.length=h,i.directional.length=p,i.spot.length=y,i.rectArea.length=R,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+S-x,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,T.sunLength=h,T.directionalLength=p,T.pointLength=m,T.spotLength=y,T.rectAreaLength=R,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=P,T.numSpotShadows=B,T.numSpotMaps=S,T.numLightProbes=b,i.version=zx++)}function l(u,c){let f=0,d=0,h=0,g=0,v=0,p=0;const m=c.matrixWorldInverse;for(let y=0,R=u.length;y<R;y++){const M=u[y];if(M.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function dh(n){const e=new Gx(n),t=[],i=[],s=[];function o(d){f.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Vx(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new dh(n),e.set(s,[a])):o>=r.length?(a=new dh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Xx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],qx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],hh=new sn,Io=new X,Dl=new X;function Yx(n,e,t){let i=new Iu;const s=new at,o=new at,r=new en,a=new Km,l=new Zm,u={},c=t.maxTextureSize,f={[As]:ei,[ei]:As,[di]:di},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Wx,fragmentShader:$x}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new pn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let m=this.type;this.render=function(P,B,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===b0&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);const x=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Oi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==this.type;F&&B.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(D=>D.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,D=P.length;O<D;O++){const k=P[O],E=k.shadow;if(E===void 0){xt("WebGLShadowMap:",k,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const U=E.getFrameExtents();s.multiply(U),o.copy(E.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/U.x),s.x=o.x*U.x,E.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/U.y),s.y=o.y*U.y,E.mapSize.y=o.y));const N=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=N,E.map===null||F===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Ho){if(k.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Dn(s.x,s.y,{format:Rs,type:Bn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),E.map.texture.name=k.name+".shadowMap",E.map.depthTexture=new or(s.x,s.y,Ui),E.map.depthTexture.name=k.name+".shadowMapDepth",E.map.depthTexture.format=es,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Pn,E.map.depthTexture.magFilter=Pn}else k.isPointLight?(E.map=new Jf(s.x),E.map.depthTexture=new Wm(s.x,Bi)):(E.map=new Dn(s.x,s.y),E.map.depthTexture=new or(s.x,s.y,Bi)),E.map.depthTexture.name=k.name+".shadowMap",E.map.depthTexture.format=es,this.type===$o?(E.map.depthTexture.compareFunction=N?Ru:Cu,E.map.depthTexture.minFilter=_n,E.map.depthTexture.magFilter=_n):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Pn,E.map.depthTexture.magFilter=Pn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);const $=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();k.isPointLight!==!0&&E.updateMatrices(k,S);for(let z=0;z<$;z++){const se=E.getCamera(z);if(k.isPointLight){const ae=E.camera,Ee=E.matrix,Ae=k.distance||ae.far;Ae!==ae.far&&(ae.far=Ae,ae.updateProjectionMatrix()),Io.setFromMatrixPosition(k.matrixWorld),ae.position.copy(Io),Dl.copy(ae.position),Dl.add(Xx[z]),ae.up.copy(qx[z]),ae.lookAt(Dl),ae.updateMatrixWorld(),Ee.makeTranslation(-Io.x,-Io.y,-Io.z),hh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),E._frustum.setFromProjectionMatrix(hh,ae.coordinateSystem,ae.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,z),n.clear();else{z===0&&(n.setRenderTarget(E.map),n.clear());const ae=E.getViewport(z);r.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),I.viewport(r)}i=E.getFrustum(z),M(B,S,se,k,this.type)}E.isPointLightShadow!==!0&&this.type===Ho&&y(E,S),E.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,b,T)};function y(P,B){const S=e.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,h.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),P.mapPass===null?P.mapPass=new Dn(s.x,s.y,{format:Rs,type:Bn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(B,null,S,d,v,null),h.uniforms.shadow_pass.value=P.mapPass.texture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(B,null,S,h,v,null)}function R(P,B,S,x){let b=null;const T=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)b=T;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const I=b.uuid,F=B.uuid;let O=u[I];O===void 0&&(O={},u[I]=O);let D=O[F];D===void 0&&(D=b.clone(),O[F]=D,B.addEventListener("dispose",A)),b=D}if(b.visible=B.visible,b.wireframe=B.wireframe,x===Ho?b.side=B.shadowSide!==null?B.shadowSide:B.side:b.side=B.shadowSide!==null?B.shadowSide:f[B.side],b.alphaMap=B.alphaMap,b.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,b.map=B.map,b.clipShadows=B.clipShadows,b.clippingPlanes=B.clippingPlanes,b.clipIntersection=B.clipIntersection,b.displacementMap=B.displacementMap,b.displacementScale=B.displacementScale,b.displacementBias=B.displacementBias,b.wireframeLinewidth=B.wireframeLinewidth,b.linewidth=B.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=S}return b}function M(P,B,S,x,b){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Ho)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);const F=e.update(P),O=P.material;if(Array.isArray(O)){const D=F.groups;for(let k=0,E=D.length;k<E;k++){const U=D[k],N=O[U.materialIndex];if(N&&N.visible){const $=R(P,N,x,b);P.onBeforeShadow(n,P,B,S,F,$,U),n.renderBufferDirect(S,null,F,$,P,U),P.onAfterShadow(n,P,B,S,F,$,U)}}}else if(O.visible){const D=R(P,O,x,b);P.onBeforeShadow(n,P,B,S,F,D,null),n.renderBufferDirect(S,null,F,D,P,null),P.onAfterShadow(n,P,B,S,F,D,null)}}const I=P.children;for(let F=0,O=I.length;F<O;F++)M(I[F],B,S,x,b)}function A(P){P.target.removeEventListener("dispose",A);for(const S in u){const x=u[S],b=P.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}function Kx(n,e){function t(){let j=!1;const He=new en;let me=null;const Ge=new en(0,0,0,0);return{setMask:function(Ve){me!==Ve&&!j&&(n.colorMask(Ve,Ve,Ve,Ve),me=Ve)},setLocked:function(Ve){j=Ve},setClear:function(Ve,xe,st,it,Bt){Bt===!0&&(Ve*=it,xe*=it,st*=it),He.set(Ve,xe,st,it),Ge.equals(He)===!1&&(n.clearColor(Ve,xe,st,it),Ge.copy(He))},reset:function(){j=!1,me=null,Ge.set(-1,0,0,0)}}}function i(){let j=!1,He=!1,me=null,Ge=null,Ve=null;return{setReversed:function(xe){if(He!==xe){const st=e.get("EXT_clip_control");xe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),He=xe;const it=Ve;Ve=null,this.setClear(it)}},getReversed:function(){return He},setTest:function(xe){xe?J(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(xe){me!==xe&&!j&&(n.depthMask(xe),me=xe)},setFunc:function(xe){if(He&&(xe=im[xe]),Ge!==xe){switch(xe){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ge=xe}},setLocked:function(xe){j=xe},setClear:function(xe){Ve!==xe&&(Ve=xe,He&&(xe=1-xe),n.clearDepth(xe))},reset:function(){j=!1,me=null,Ge=null,Ve=null,He=!1}}}function s(){let j=!1,He=null,me=null,Ge=null,Ve=null,xe=null,st=null,it=null,Bt=null;return{setTest:function(Nt){j||(Nt?J(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Nt){He!==Nt&&!j&&(n.stencilMask(Nt),He=Nt)},setFunc:function(Nt,In,zn){(me!==Nt||Ge!==In||Ve!==zn)&&(n.stencilFunc(Nt,In,zn),me=Nt,Ge=In,Ve=zn)},setOp:function(Nt,In,zn){(xe!==Nt||st!==In||it!==zn)&&(n.stencilOp(Nt,In,zn),xe=Nt,st=In,it=zn)},setLocked:function(Nt){j=Nt},setClear:function(Nt){Bt!==Nt&&(n.clearStencil(Nt),Bt=Nt)},reset:function(){j=!1,He=null,me=null,Ge=null,Ve=null,xe=null,st=null,it=null,Bt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},f={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,S=new et(0,0,0),x=0,b=!1,T=null,I=null,F=null,O=null,D=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=U>=2);let $=null,z={};const se=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Ee=new en().fromArray(se),Ae=new en().fromArray(ae);function qe(j,He,me,Ge){const Ve=new Uint8Array(4),xe=n.createTexture();n.bindTexture(j,xe),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<me;st++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(He,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(He+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return xe}const Y={};Y[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(n.DEPTH_TEST),r.setFunc(er),ct(!1),Ot(dd),J(n.CULL_FACE),Dt(Oi);function J(j){c[j]!==!0&&(n.enable(j),c[j]=!0)}function ye(j){c[j]!==!1&&(n.disable(j),c[j]=!1)}function Qe(j,He){return d[j]!==He?(n.bindFramebuffer(j,He),d[j]=He,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=He),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=He),!0):!1}function Fe(j,He){let me=g,Ge=!1;if(j){me=h.get(He),me===void 0&&(me=[],h.set(He,me));const Ve=j.textures;if(me.length!==Ve.length||me[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,st=Ve.length;xe<st;xe++)me[xe]=n.COLOR_ATTACHMENT0+xe;me.length=Ve.length,Ge=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ge=!0);Ge&&n.drawBuffers(me)}function yt(j){return v!==j?(n.useProgram(j),v=j,!0):!1}const $t={[oo]:n.FUNC_ADD,[E0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};$t[A0]=n.MIN,$t[C0]=n.MAX;const ft={[R0]:n.ZERO,[P0]:n.ONE,[L0]:n.SRC_COLOR,[Sf]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[N0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[bf]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[U0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[H0]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(j,He,me,Ge,Ve,xe,st,it,Bt,Nt){if(j===Oi){p===!0&&(ye(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),j!==w0){if(j!==m||Nt!==b){if((y!==oo||A!==oo)&&(n.blendEquation(n.FUNC_ADD),y=oo,A=oo),Nt)switch(j){case Xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFunc(n.ONE,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",j);break}else switch(j){case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hd:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",j);break}R=null,M=null,P=null,B=null,S.set(0,0,0),x=0,m=j,b=Nt}return}Ve=Ve||He,xe=xe||me,st=st||Ge,(He!==y||Ve!==A)&&(n.blendEquationSeparate($t[He],$t[Ve]),y=He,A=Ve),(me!==R||Ge!==M||xe!==P||st!==B)&&(n.blendFuncSeparate(ft[me],ft[Ge],ft[xe],ft[st]),R=me,M=Ge,P=xe,B=st),(it.equals(S)===!1||Bt!==x)&&(n.blendColor(it.r,it.g,it.b,Bt),S.copy(it),x=Bt),m=j,b=!1}function Wt(j,He){j.side===di?ye(n.CULL_FACE):J(n.CULL_FACE);let me=j.side===ei;He&&(me=!me),ct(me),j.blending===Xo&&j.transparent===!1?Dt(Oi):Dt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),o.setMask(j.colorWrite);const Ge=j.stencilWrite;a.setTest(Ge),Ge&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Mn(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(j){T!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),T=j)}function Ot(j){j!==M0?(J(n.CULL_FACE),j!==I&&(j===dd?n.cullFace(n.BACK):j===S0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),I=j}function on(j){j!==F&&(E&&n.lineWidth(j),F=j)}function Mn(j,He,me){j?(J(n.POLYGON_OFFSET_FILL),(O!==He||D!==me)&&(O=He,D=me,r.getReversed()&&(He=-He),n.polygonOffset(He,me))):ye(n.POLYGON_OFFSET_FILL)}function qt(j){j?J(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function kt(j){j===void 0&&(j=n.TEXTURE0+k-1),$!==j&&(n.activeTexture(j),$=j)}function Z(j,He,me){me===void 0&&($===null?me=n.TEXTURE0+k-1:me=$);let Ge=z[me];Ge===void 0&&(Ge={type:void 0,texture:void 0},z[me]=Ge),(Ge.type!==j||Ge.texture!==He)&&($!==me&&(n.activeTexture(me),$=me),n.bindTexture(j,He||Y[j]),Ge.type=j,Ge.texture=He)}function un(){const j=z[$];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(j){Vt("WebGLState:",j)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(j){Vt("WebGLState:",j)}}function w(){try{n.texSubImage2D(...arguments)}catch(j){Vt("WebGLState:",j)}}function ne(){try{n.texSubImage3D(...arguments)}catch(j){Vt("WebGLState:",j)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(j){Vt("WebGLState:",j)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(j){Vt("WebGLState:",j)}}function Ce(){try{n.texStorage2D(...arguments)}catch(j){Vt("WebGLState:",j)}}function ke(){try{n.texStorage3D(...arguments)}catch(j){Vt("WebGLState:",j)}}function fe(){try{n.texImage2D(...arguments)}catch(j){Vt("WebGLState:",j)}}function pe(){try{n.texImage3D(...arguments)}catch(j){Vt("WebGLState:",j)}}function ze(j){return f[j]!==void 0?f[j]:n.getParameter(j)}function Ze(j,He){f[j]!==He&&(n.pixelStorei(j,He),f[j]=He)}function be(j){Ee.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Ee.copy(j))}function Be(j){Ae.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Ae.copy(j))}function nt(j,He){let me=u.get(He);me===void 0&&(me=new WeakMap,u.set(He,me));let Ge=me.get(j);Ge===void 0&&(Ge=n.getUniformBlockIndex(He,j.name),me.set(j,Ge))}function je(j,He){const Ge=u.get(He).get(j);l.get(He)!==Ge&&(n.uniformBlockBinding(He,Ge,j.__bindingPointIndex),l.set(He,Ge))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,z={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,S=new et(0,0,0),x=0,b=!1,T=null,I=null,F=null,O=null,D=null,Ee.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:ye,bindFramebuffer:Qe,drawBuffers:Fe,useProgram:yt,setBlending:Dt,setMaterial:Wt,setFlipSided:ct,setCullFace:Ot,setLineWidth:on,setPolygonOffset:Mn,setScissorTest:qt,activeTexture:kt,bindTexture:Z,unbindTexture:un,compressedTexImage2D:Lt,compressedTexImage3D:W,texImage2D:fe,texImage3D:pe,pixelStorei:Ze,getParameter:ze,updateUBOMapping:nt,uniformBlockBinding:je,texStorage2D:Ce,texStorage3D:ke,texSubImage2D:w,texSubImage3D:ne,compressedTexSubImage2D:ue,compressedTexSubImage3D:he,scissor:be,viewport:Be,reset:pt}}function Zx(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new at,c=new WeakMap,f=new Set;let d;const h=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(W,w){return g?new OffscreenCanvas(W,w):wa("canvas")}function p(W,w,ne){let ue=1;const he=Lt(W);if((he.width>ne||he.height>ne)&&(ue=ne/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const Ce=Math.floor(ue*he.width),ke=Math.floor(ue*he.height);d===void 0&&(d=v(Ce,ke));const fe=w?v(Ce,ke):d;return fe.width=Ce,fe.height=ke,fe.getContext("2d").drawImage(W,0,0,Ce,ke),xt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ce+"x"+ke+")."),fe}else return"data"in W&&xt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),W;return W}function m(W){return W.generateMipmaps}function y(W){n.generateMipmap(W)}function R(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(W,w,ne,ue,he,Ce=!1){if(W!==null){if(n[W]!==void 0)return n[W];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let ke;ue&&(ke=e.get("EXT_texture_norm16"),ke||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===n.RED&&(ne===n.FLOAT&&(fe=n.R32F),ne===n.HALF_FLOAT&&(fe=n.R16F),ne===n.UNSIGNED_BYTE&&(fe=n.R8),ne===n.UNSIGNED_SHORT&&ke&&(fe=ke.R16_EXT),ne===n.SHORT&&ke&&(fe=ke.R16_SNORM_EXT)),w===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(fe=n.R8UI),ne===n.UNSIGNED_SHORT&&(fe=n.R16UI),ne===n.UNSIGNED_INT&&(fe=n.R32UI),ne===n.BYTE&&(fe=n.R8I),ne===n.SHORT&&(fe=n.R16I),ne===n.INT&&(fe=n.R32I)),w===n.RG&&(ne===n.FLOAT&&(fe=n.RG32F),ne===n.HALF_FLOAT&&(fe=n.RG16F),ne===n.UNSIGNED_BYTE&&(fe=n.RG8),ne===n.UNSIGNED_SHORT&&ke&&(fe=ke.RG16_EXT),ne===n.SHORT&&ke&&(fe=ke.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(fe=n.RG8UI),ne===n.UNSIGNED_SHORT&&(fe=n.RG16UI),ne===n.UNSIGNED_INT&&(fe=n.RG32UI),ne===n.BYTE&&(fe=n.RG8I),ne===n.SHORT&&(fe=n.RG16I),ne===n.INT&&(fe=n.RG32I)),w===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),ne===n.UNSIGNED_INT&&(fe=n.RGB32UI),ne===n.BYTE&&(fe=n.RGB8I),ne===n.SHORT&&(fe=n.RGB16I),ne===n.INT&&(fe=n.RGB32I)),w===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),ne===n.UNSIGNED_INT&&(fe=n.RGBA32UI),ne===n.BYTE&&(fe=n.RGBA8I),ne===n.SHORT&&(fe=n.RGBA16I),ne===n.INT&&(fe=n.RGBA32I)),w===n.RGB&&(ne===n.UNSIGNED_SHORT&&ke&&(fe=ke.RGB16_EXT),ne===n.SHORT&&ke&&(fe=ke.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),w===n.RGBA){const pe=Ce?ba:Ft.getTransfer(he);ne===n.FLOAT&&(fe=n.RGBA32F),ne===n.HALF_FLOAT&&(fe=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(fe=pe===Kt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&ke&&(fe=ke.RGBA16_EXT),ne===n.SHORT&&ke&&(fe=ke.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function A(W,w){let ne;return W?w===null||w===Bi||w===nr?ne=n.DEPTH24_STENCIL8:w===Ui?ne=n.DEPTH32F_STENCIL8:w===tr&&(ne=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===nr?ne=n.DEPTH_COMPONENT24:w===Ui?ne=n.DEPTH_COMPONENT32F:w===tr&&(ne=n.DEPTH_COMPONENT16),ne}function P(W,w){return m(W)===!0||W.isFramebufferTexture&&W.minFilter!==Pn&&W.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?w.mipmaps.length:1}function B(W){const w=W.target;w.removeEventListener("dispose",B),x(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&f.delete(w)}function S(W){const w=W.target;w.removeEventListener("dispose",S),T(w)}function x(W){const w=i.get(W);if(w.__webglInit===void 0)return;const ne=W.source,ue=h.get(ne);if(ue){const he=ue[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&b(W),Object.keys(ue).length===0&&h.delete(ne)}i.remove(W)}function b(W){const w=i.get(W);n.deleteTexture(w.__webglTexture);const ne=W.source,ue=h.get(ne);delete ue[w.__cacheKey],r.memory.textures--}function T(W){const w=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let he=0;he<w.__webglFramebuffer[ue].length;he++)n.deleteFramebuffer(w.__webglFramebuffer[ue][he]);else n.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)n.deleteFramebuffer(w.__webglFramebuffer[ue]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ne=W.textures;for(let ue=0,he=ne.length;ue<he;ue++){const Ce=i.get(ne[ue]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),r.memory.textures--),i.remove(ne[ue])}i.remove(W)}let I=0;function F(){I=0}function O(){return I}function D(W){I=W}function k(){const W=I;return W>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,W}function E(W){const w=[];return w.push(W.wrapS),w.push(W.wrapT),w.push(W.wrapR||0),w.push(W.magFilter),w.push(W.minFilter),w.push(W.anisotropy),w.push(W.internalFormat),w.push(W.format),w.push(W.type),w.push(W.generateMipmaps),w.push(W.premultiplyAlpha),w.push(W.flipY),w.push(W.unpackAlignment),w.push(W.colorSpace),w.join()}function U(W,w){const ne=i.get(W);if(W.isVideoTexture&&Z(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ne.__version!==W.version){const ue=W.image;if(ue===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(ne,W,w);return}}else W.isExternalTexture&&(ne.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+w)}function N(W,w){const ne=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ne.__version!==W.version){ye(ne,W,w);return}else W.isExternalTexture&&(ne.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+w)}function $(W,w){const ne=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ne.__version!==W.version){ye(ne,W,w);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+w)}function z(W,w){const ne=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&ne.__version!==W.version){Qe(ne,W,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+w)}const se={[xa]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},ae={[Pn]:n.NEAREST,[W0]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},Ee={[Y0]:n.NEVER,[Q0]:n.ALWAYS,[K0]:n.LESS,[Cu]:n.LEQUAL,[Z0]:n.EQUAL,[Ru]:n.GEQUAL,[J0]:n.GREATER,[j0]:n.NOTEQUAL};function Ae(W,w){if(w.type===Ui&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===nl||w.magFilter===xr||w.magFilter===bs||w.minFilter===_n||w.minFilter===nl||w.minFilter===xr||w.minFilter===bs)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,se[w.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,ae[w.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,ae[w.minFilter]),w.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==xr&&w.minFilter!==bs||w.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(W,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qe(W,w){let ne=!1;W.__webglInit===void 0&&(W.__webglInit=!0,w.addEventListener("dispose",B));const ue=w.source;let he=h.get(ue);he===void 0&&(he={},h.set(ue,he));const Ce=E(w);if(Ce!==W.__cacheKey){he[Ce]===void 0&&(he[Ce]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ne=!0),he[Ce].usedTimes++;const ke=he[W.__cacheKey];ke!==void 0&&(he[W.__cacheKey].usedTimes--,ke.usedTimes===0&&b(w)),W.__cacheKey=Ce,W.__webglTexture=he[Ce].texture}return ne}function Y(W,w,ne){return Math.floor(Math.floor(W/ne)/w)}function J(W,w,ne,ue){const Ce=W.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,ne,ue,w.data);else{Ce.sort((Ze,be)=>Ze.start-be.start);let ke=0;for(let Ze=1;Ze<Ce.length;Ze++){const be=Ce[ke],Be=Ce[Ze],nt=be.start+be.count,je=Y(Be.start,w.width,4),pt=Y(be.start,w.width,4);Be.start<=nt+1&&je===pt&&Y(Be.start+Be.count-1,w.width,4)===je?be.count=Math.max(be.count,Be.start+Be.count-be.start):(++ke,Ce[ke]=Be)}Ce.length=ke+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),ze=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ze=0,be=Ce.length;Ze<be;Ze++){const Be=Ce[Ze],nt=Math.floor(Be.start/4),je=Math.ceil(Be.count/4),pt=nt%w.width,j=Math.floor(nt/w.width),He=je,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,pt,j,He,me,ne,ue,w.data)}W.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function ye(W,w,ne){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);const he=qe(W,w),Ce=w.source;t.bindTexture(ue,W.__webglTexture,n.TEXTURE0+ne);const ke=i.get(Ce);if(Ce.version!==ke.__version||he===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const me=Ft.getPrimaries(Ft.workingColorSpace),Ge=w.colorSpace===ds?null:Ft.getPrimaries(w.colorSpace),Ve=w.colorSpace===ds||me===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=p(w.image,!1,s.maxTextureSize);pe=un(w,pe);const ze=o.convert(w.format,w.colorSpace),Ze=o.convert(w.type);let be=M(w.internalFormat,ze,Ze,w.normalized,w.colorSpace,w.isVideoTexture);Ae(ue,w);let Be;const nt=w.mipmaps,je=w.isVideoTexture!==!0,pt=ke.__version===void 0||he===!0,j=Ce.dataReady,He=P(w,pe);if(w.isDepthTexture)be=A(w.format===ws,w.type),pt&&(je?t.texStorage2D(n.TEXTURE_2D,1,be,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,be,pe.width,pe.height,0,ze,Ze,null));else if(w.isDataTexture)if(nt.length>0){je&&pt&&t.texStorage2D(n.TEXTURE_2D,He,be,nt[0].width,nt[0].height);for(let me=0,Ge=nt.length;me<Ge;me++)Be=nt[me],je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Be.width,Be.height,ze,Ze,Be.data):t.texImage2D(n.TEXTURE_2D,me,be,Be.width,Be.height,0,ze,Ze,Be.data);w.generateMipmaps=!1}else je?(pt&&t.texStorage2D(n.TEXTURE_2D,He,be,pe.width,pe.height),j&&J(w,pe,ze,Ze)):t.texImage2D(n.TEXTURE_2D,0,be,pe.width,pe.height,0,ze,Ze,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){je&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,be,nt[0].width,nt[0].height,pe.depth);for(let me=0,Ge=nt.length;me<Ge;me++)if(Be=nt[me],w.format!==Mi)if(ze!==null)if(je){if(j)if(w.layerUpdates.size>0){const Ve=Wd(Be.width,Be.height,w.format,w.type);for(const xe of w.layerUpdates){const st=Be.data.subarray(xe*Ve/Be.data.BYTES_PER_ELEMENT,(xe+1)*Ve/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,xe,Be.width,Be.height,1,ze,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Be.width,Be.height,pe.depth,ze,Be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,be,Be.width,Be.height,pe.depth,0,Be.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Be.width,Be.height,pe.depth,ze,Ze,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,be,Be.width,Be.height,pe.depth,0,ze,Ze,Be.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{je&&pt&&t.texStorage2D(n.TEXTURE_2D,He,be,nt[0].width,nt[0].height);for(let me=0,Ge=nt.length;me<Ge;me++)Be=nt[me],w.format!==Mi?ze!==null?je?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Be.width,Be.height,ze,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,me,be,Be.width,Be.height,0,Be.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Be.width,Be.height,ze,Ze,Be.data):t.texImage2D(n.TEXTURE_2D,me,be,Be.width,Be.height,0,ze,Ze,Be.data)}else if(w.isDataArrayTexture)if(je){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,be,pe.width,pe.height,pe.depth),j)if(w.layerUpdates.size>0){const me=Wd(pe.width,pe.height,w.format,w.type);for(const Ge of w.layerUpdates){const Ve=pe.data.subarray(Ge*me/pe.data.BYTES_PER_ELEMENT,(Ge+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,pe.width,pe.height,1,ze,Ze,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ze,Ze,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,pe.width,pe.height,pe.depth,0,ze,Ze,pe.data);else if(w.isData3DTexture)je?(pt&&t.texStorage3D(n.TEXTURE_3D,He,be,pe.width,pe.height,pe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ze,Ze,pe.data)):t.texImage3D(n.TEXTURE_3D,0,be,pe.width,pe.height,pe.depth,0,ze,Ze,pe.data);else if(w.isFramebufferTexture){if(pt)if(je)t.texStorage2D(n.TEXTURE_2D,He,be,pe.width,pe.height);else{let me=pe.width,Ge=pe.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,be,me,Ge,0,ze,Ze,null),me>>=1,Ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),pe.parentNode!==me){me.appendChild(pe),f.add(w),me.onpaint=Ge=>{const Ve=Ge.changedElements;for(const xe of f)Ve.includes(xe.image)&&(xe.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{const Ve=n.RGBA,xe=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,xe,st,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(je&&pt){const me=Lt(nt[0]);t.texStorage2D(n.TEXTURE_2D,He,be,me.width,me.height)}for(let me=0,Ge=nt.length;me<Ge;me++)Be=nt[me],je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ze,Ze,Be):t.texImage2D(n.TEXTURE_2D,me,be,ze,Ze,Be);w.generateMipmaps=!1}else if(je){if(pt){const me=Lt(pe);t.texStorage2D(n.TEXTURE_2D,He,be,me.width,me.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,Ze,pe)}else t.texImage2D(n.TEXTURE_2D,0,be,ze,Ze,pe);m(w)&&y(ue),ke.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}W.__version=w.version}function Qe(W,w,ne){if(w.image.length!==6)return;const ue=qe(W,w),he=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+ne);const Ce=i.get(he);if(he.version!==Ce.__version||ue===!0){t.activeTexture(n.TEXTURE0+ne);const ke=Ft.getPrimaries(Ft.workingColorSpace),fe=w.colorSpace===ds?null:Ft.getPrimaries(w.colorSpace),pe=w.colorSpace===ds||ke===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const ze=w.isCompressedTexture||w.image[0].isCompressedTexture,Ze=w.image[0]&&w.image[0].isDataTexture,be=[];for(let xe=0;xe<6;xe++)!ze&&!Ze?be[xe]=p(w.image[xe],!0,s.maxCubemapSize):be[xe]=Ze?w.image[xe].image:w.image[xe],be[xe]=un(w,be[xe]);const Be=be[0],nt=o.convert(w.format,w.colorSpace),je=o.convert(w.type),pt=M(w.internalFormat,nt,je,w.normalized,w.colorSpace),j=w.isVideoTexture!==!0,He=Ce.__version===void 0||ue===!0,me=he.dataReady;let Ge=P(w,Be);Ae(n.TEXTURE_CUBE_MAP,w);let Ve;if(ze){j&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pt,Be.width,Be.height);for(let xe=0;xe<6;xe++){Ve=be[xe].mipmaps;for(let st=0;st<Ve.length;st++){const it=Ve[st];w.format!==Mi?nt!==null?j?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,it.width,it.height,nt,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,pt,it.width,it.height,0,it.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,it.width,it.height,nt,je,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,pt,it.width,it.height,0,nt,je,it.data)}}}else{if(Ve=w.mipmaps,j&&He){Ve.length>0&&Ge++;const xe=Lt(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ze){j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,be[xe].width,be[xe].height,nt,je,be[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pt,be[xe].width,be[xe].height,0,nt,je,be[xe].data);for(let st=0;st<Ve.length;st++){const Bt=Ve[st].image[xe].image;j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,Bt.width,Bt.height,nt,je,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,pt,Bt.width,Bt.height,0,nt,je,Bt.data)}}else{j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,nt,je,be[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pt,nt,je,be[xe]);for(let st=0;st<Ve.length;st++){const it=Ve[st];j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,nt,je,it.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,pt,nt,je,it.image[xe])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),Ce.__version=he.version,w.onUpdate&&w.onUpdate(w)}W.__version=w.version}function Fe(W,w,ne,ue,he,Ce){const ke=o.convert(ne.format,ne.colorSpace),fe=o.convert(ne.type),pe=M(ne.internalFormat,ke,fe,ne.normalized,ne.colorSpace),ze=i.get(w),Ze=i.get(ne);if(Ze.__renderTarget=w,!ze.__hasExternalTextures){const be=Math.max(1,w.width>>Ce),Be=Math.max(1,w.height>>Ce);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ce,pe,be,Be,w.depth,0,ke,fe,null):t.texImage2D(he,Ce,pe,be,Be,0,ke,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,he,Ze.__webglTexture,0,qt(w)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,he,Ze.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(W,w,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,W),w.depthBuffer){const ue=w.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,Ce=A(w.stencilBuffer,he),ke=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;kt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(w),Ce,w.width,w.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(w),Ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,W)}else{const ue=w.textures;for(let he=0;he<ue.length;he++){const Ce=ue[he],ke=o.convert(Ce.format,Ce.colorSpace),fe=o.convert(Ce.type),pe=M(Ce.internalFormat,ke,fe,Ce.normalized,Ce.colorSpace);kt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(w),pe,w.width,w.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(W,w,ne){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",B)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,w.depthTexture);const ze=o.convert(w.depthTexture.format),Ze=o.convert(w.depthTexture.type);let be;w.depthTexture.format===es?be=n.DEPTH_COMPONENT24:w.depthTexture.format===ws&&(be=n.DEPTH24_STENCIL8);for(let Be=0;Be<6;Be++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,be,w.width,w.height,0,ze,Ze,null)}}else U(w.depthTexture,0);const Ce=he.__webglTexture,ke=qt(w),fe=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,pe=w.depthTexture.format===ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===es)kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Ce,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Ce,0);else if(w.depthTexture.format===ws)kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Ce,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(W){const w=i.get(W),ne=W.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==W.depthTexture){const ue=W.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ue}if(W.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let ue=0;ue<6;ue++)$t(w.__webglFramebuffer[ue],W,ue);else{const ue=W.texture.mipmaps;ue&&ue.length>0?$t(w.__webglFramebuffer[0],W,0):$t(w.__webglFramebuffer,W,0)}else if(ne){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=n.createRenderbuffer(),yt(w.__webglDepthbuffer[ue],W,!1);else{const he=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ce)}}else{const ue=W.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),yt(w.__webglDepthbuffer,W,!1);else{const he=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(W,w,ne){const ue=i.get(W);w!==void 0&&Fe(ue.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&ft(W)}function Wt(W){const w=W.texture,ne=i.get(W),ue=i.get(w);W.addEventListener("dispose",S);const he=W.textures,Ce=W.isWebGLCubeRenderTarget===!0,ke=he.length>1;if(ke||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,r.memory.textures++),Ce){ne.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer[fe]=[];for(let pe=0;pe<w.mipmaps.length;pe++)ne.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else ne.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)ne.__webglFramebuffer[fe]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(ke)for(let fe=0,pe=he.length;fe<pe;fe++){const ze=i.get(he[fe]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),r.memory.textures++)}if(W.samples>0&&kt(W)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let fe=0;fe<he.length;fe++){const pe=he[fe];ne.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);const ze=o.convert(pe.format,pe.colorSpace),Ze=o.convert(pe.type),be=M(pe.internalFormat,ze,Ze,pe.normalized,pe.colorSpace,W.isXRRenderTarget===!0),Be=qt(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,be,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ne.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(ne.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Fe(ne.__webglFramebuffer[fe][pe],W,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else Fe(ne.__webglFramebuffer[fe],W,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let fe=0,pe=he.length;fe<pe;fe++){const ze=he[fe],Ze=i.get(ze);let be=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(be=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,Ze.__webglTexture),Ae(be,ze),Fe(ne.__webglFramebuffer,W,ze,n.COLOR_ATTACHMENT0+fe,be,0),m(ze)&&y(be)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(fe=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ue.__webglTexture),Ae(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Fe(ne.__webglFramebuffer[pe],W,w,n.COLOR_ATTACHMENT0,fe,pe);else Fe(ne.__webglFramebuffer,W,w,n.COLOR_ATTACHMENT0,fe,0);m(w)&&y(fe),t.unbindTexture()}W.depthBuffer&&ft(W)}function ct(W){const w=W.textures;for(let ne=0,ue=w.length;ne<ue;ne++){const he=w[ne];if(m(he)){const Ce=R(W),ke=i.get(he).__webglTexture;t.bindTexture(Ce,ke),y(Ce),t.unbindTexture()}}}const Ot=[],on=[];function Mn(W){if(W.samples>0){if(kt(W)===!1){const w=W.textures,ne=W.width,ue=W.height;let he=n.COLOR_BUFFER_BIT;const Ce=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(W),fe=w.length>1;if(fe)for(let ze=0;ze<w.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const pe=W.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ze=0;ze<w.length;ze++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const Ze=i.get(w[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,ne,ue,0,0,ne,ue,he,n.NEAREST),l===!0&&(Ot.length=0,on.length=0,Ot.push(n.COLOR_ATTACHMENT0+ze),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ot.push(Ce),on.push(Ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,on)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ze=0;ze<w.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const Ze=i.get(w[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){const w=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function qt(W){return Math.min(s.maxSamples,W.samples)}function kt(W){const w=i.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Z(W){const w=r.render.frame;c.get(W)!==w&&(c.set(W,w),W.update())}function un(W,w){const ne=W.colorSpace,ue=W.format,he=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ne!==Sa&&ne!==ds&&(Ft.getTransfer(ne)===Kt?(ue!==Mi||he!==ri)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",ne)),w}function Lt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(u.width=W.naturalWidth||W.width,u.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(u.width=W.displayWidth,u.height=W.displayHeight):(u.width=W.width,u.height=W.height),u}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=O,this.setTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Dt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=kt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jx(n,e){function t(i,s=ds){let o;const r=Ft.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===Af)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Su)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Mi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Df)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Tu)return n.RG_INTEGER;if(i===Au)return n.RGBA_INTEGER;if(i===la||i===ca||i===ua||i===da)if(r===Kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===la)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===la)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===xc||i===yc||i===Mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===_c)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===bc||i===wc||i===Ec||i===Tc||i===ya||i===Ac)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Sc||i===bc)return r===Kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===wc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return o.COMPRESSED_R11_EAC;if(i===Tc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return o.COMPRESSED_RG11_EAC;if(i===Ac)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Cc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Gc)return r===Kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Xc||i===Ma||i===qc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`;class ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xn({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ty extends Ds{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",p=new ey,m={},y=t.getContextAttributes();let R=null,M=null;const A=[],P=[],B=new at;let S=null,x=null;const b=new Jn;b.viewport=new en;const T=new Jn;T.viewport=new en;const I=[b,T],F=new ig;let O=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getHandSpace()};function k(Y){const J=P.indexOf(Y.inputSource);if(J===-1)return;const ye=A[J];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,u||r),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<A.length;Y++){const J=P[Y];J!==null&&(P[Y]=null,A[Y].disconnect(J))}O=null,D=null,p.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(R),h=null,d=null,f=null,s=null,M=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(B.width,B.height,!1),x!==null){const Y=x.camera;Y.fov=x.fov,Y.zoom=x.zoom,Y.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",E),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(B),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Qe=null,Fe=null;y.depth&&(Fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?ws:es,Qe=y.stencil?nr:Bi);const yt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:Mi,type:ri,depthTexture:new or(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Dn(h.framebufferWidth,h.framebufferHeight,{format:Mi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(Y){for(let J=0;J<Y.removed.length;J++){const ye=Y.removed[J],Qe=P.indexOf(ye);Qe>=0&&(P[Qe]=null,A[Qe].disconnect(ye))}for(let J=0;J<Y.added.length;J++){const ye=Y.added[J];let Qe=P.indexOf(ye);if(Qe===-1){for(let yt=0;yt<A.length;yt++)if(yt>=P.length){P.push(ye),Qe=yt;break}else if(P[yt]===null){P[yt]=ye,Qe=yt;break}if(Qe===-1)break}const Fe=A[Qe];Fe&&Fe.connect(ye)}}const N=new X,$=new X;function z(Y,J,ye){N.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);const Qe=N.distanceTo($),Fe=J.projectionMatrix.elements,yt=ye.projectionMatrix.elements,$t=Fe[14]/(Fe[10]-1),ft=Fe[14]/(Fe[10]+1),Dt=(Fe[9]+1)/Fe[5],Wt=(Fe[9]-1)/Fe[5],ct=(Fe[8]-1)/Fe[0],Ot=(yt[8]+1)/yt[0],on=$t*ct,Mn=$t*Ot,qt=Qe/(-ct+Ot),kt=qt*-ct;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(qt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Fe[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Z=$t+qt,un=ft+qt,Lt=on-kt,W=Mn+(Qe-kt),w=Dt*ft/un*Z,ne=Wt*ft/un*Z;Y.projectionMatrix.makePerspective(Lt,W,w,ne,Z,un),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),F.near=T.near=b.near=J,F.far=T.far=b.far=ye,(O!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,D=F.far),F.layers.mask=Y.layers.mask|6,b.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;const Qe=Y.parent,Fe=F.cameras;se(F,Qe);for(let yt=0;yt<Fe.length;yt++)se(Fe[yt],Qe);Fe.length===2?z(F,b,T):F.projectionMatrix.copy(b.projectionMatrix),x===null&&Y.isPerspectiveCamera&&(x={camera:Y,fov:Y.fov,zoom:Y.zoom}),ae(Y,F,Qe)};function ae(Y,J,ye){ye===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Ee=null;function Ae(Y,J){if(c=J.getViewerPose(u||r),g=J,c!==null){const ye=c.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Qe=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Qe=!0);for(let ft=0;ft<ye.length;ft++){const Dt=ye[ft];let Wt=null;if(h!==null)Wt=h.getViewport(Dt);else{const Ot=f.getViewSubImage(d,Dt);Wt=Ot.viewport,ft===0&&(e.setRenderTargetTextures(M,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(M))}let ct=I[ft];ct===void 0&&(ct=new Jn,ct.layers.enable(ft),ct.viewport=new en,I[ft]=ct),ct.matrix.fromArray(Dt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Dt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),ft===0&&(F.matrix.copy(ct.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Qe===!0&&F.cameras.push(ct)}const Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const ft=f.getDepthInformation(ye[0]);ft&&ft.isValid&&ft.texture&&p.init(ft,s.renderState)}if(Fe&&Fe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let ft=0;ft<ye.length;ft++){const Dt=ye[ft].camera;if(Dt){let Wt=m[Dt];Wt||(Wt=new Vf,m[Dt]=Wt);const ct=f.getCameraImage(Dt);Wt.sourceTexture=ct}}}}for(let ye=0;ye<A.length;ye++){const Qe=P[ye],Fe=A[ye];Qe!==null&&Fe!==void 0&&Fe.update(Qe,J,u||r)}Ee&&Ee(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const qe=new Kf;qe.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){Ee=Y},this.dispose=function(){}}}const ny=new sn,np=new bt;np.set(-1,0,0,0,1,0,0,0,1);function iy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Wf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,R):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),R=y.envMap,M=y.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(np),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const P=A.program;i.uniformBlockBinding(M,P)}function u(M,A){let P=s[M.id];P===void 0&&(p(M),P=c(M),s[M.id]=P,M.addEventListener("dispose",y));const B=A.program;i.updateUBOMapping(M,B);const S=e.render.frame;o[M.id]!==S&&(d(M),o[M.id]=S)}function c(M){const A=f();M.__bindingPointIndex=A;const P=n.createBuffer(),B=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,B,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,P),P}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return Vt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const A=s[M.id],P=M.uniforms,B=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,x=P.length;S<x;S++){const b=P[S];if(Array.isArray(b))for(let T=0,I=b.length;T<I;T++)h(b[T],S,T,B);else h(b,S,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,P,B){if(v(M,A,P,B)===!0){const S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let T=0;T<x.length;T++){const I=x[T],F=m(I);g(I,M.__data,b),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(b+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function g(M,A,P){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,P)}function v(M,A,P,B){const S=M.value,x=A+"_"+P;if(B[x]===void 0)return typeof S=="number"||typeof S=="boolean"?B[x]=S:ArrayBuffer.isView(S)?B[x]=S.slice():B[x]=S.clone(),!0;{const b=B[x];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return B[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function p(M){const A=M.uniforms;let P=0;const B=16;for(let x=0,b=A.length;x<b;x++){const T=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,F=T.length;I<F;I++){const O=T[I],D=Array.isArray(O.value)?O.value:[O.value];for(let k=0,E=D.length;k<E;k++){const U=D[k],N=m(U),$=P%B,z=$%N.boundary,se=$+z;P+=z,se!==0&&B-se<N.storage&&(P+=B-se),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=P,P+=N.storage}}}const S=P%B;return S>0&&(P+=B-S),M.__size=P,M.__cache={},this}function m(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",M),A}function y(M){const A=M.target;A.removeEventListener("dispose",y);const P=r.indexOf(A.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function R(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function ry(){return Ai===null&&(Ai=new Hm(oy,16,16,Rs,Bn),Ai.name="DFG_LUT",Ai.minFilter=_n,Ai.magFilter=_n,Ai.wrapS=Zi,Ai.wrapT=Zi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class ay{constructor(e={}){const{canvas:t=tm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ri}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=h,p=new Set([Au,Tu,Eu]),m=new Set([ri,Bi,tr,nr,bu,wu]),y=new Uint32Array(4),R=new Int32Array(4),M=new X;let A=null,P=null;const B=[],S=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let T=!1,I=null,F=null,O=null,D=null;this._outputColorSpace=vn;let k=0,E=0,U=null,N=-1,$=null;const z=new en,se=new en;let ae=null;const Ee=new et(0);let Ae=0,qe=t.width,Y=t.height,J=1,ye=null,Qe=null;const Fe=new en(0,0,qe,Y),yt=new en(0,0,qe,Y);let $t=!1;const ft=new Iu;let Dt=!1,Wt=!1;const ct=new sn,Ot=new X,on=new en,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function kt(){return U===null?J:1}let Z=i;function un(C,V){return t.getContext(C,V)}let Lt,W,w,ne,ue,he,Ce,ke,fe,pe,ze,Ze,be,Be,nt,je,pt,j,He,me,Ge,Ve,xe;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",In,!1),Z===null){const V="webgl2";if(Z=un(V,C),Z===null)throw un(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(C){throw t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",In,!1),Vt("WebGLRenderer: "+C.message),C}function st(){Lt=new r1(Z),Lt.init(),Ge=new Jx(Z,Lt),W=new Z_(Z,Lt,e,Ge),w=new Kx(Z,Lt),W.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),F=Z.createFramebuffer(),O=Z.createFramebuffer(),D=Z.createFramebuffer(),ne=new c1(Z),ue=new Nx,he=new Zx(Z,Lt,w,ue,W,Ge,ne),Ce=new o1(b),ke=new dg(Z),Ve=new Y_(Z,ke),fe=new a1(Z,ke,ne,Ve),pe=new d1(Z,fe,ke,Ve,ne),j=new u1(Z,W,he),nt=new J_(ue),ze=new Ux(b,Ce,Lt,W,Ve,nt),Ze=new iy(b,ue),be=new Ox,Be=new Vx(Lt),pt=new q_(b,Ce,w,pe,g,l),je=new Yx(b,pe,W),xe=new sy(Z,ne,W,w),He=new K_(Z,Lt,ne),me=new l1(Z,Lt,ne),ne.programs=ze.programs,b.capabilities=W,b.extensions=Lt,b.properties=ue,b.renderLists=be,b.shadowMap=je,b.state=w,b.info=ne}v!==ri&&(x=new f1(v,t.width,t.height,a,s,o));const it=new ty(b,Z);this.xr=it,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=Lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(qe,Y,!1))},this.getSize=function(C){return C.set(qe,Y)},this.setSize=function(C,V,oe=!0){if(it.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=C,Y=V,t.width=Math.floor(C*J),t.height=Math.floor(V*J),oe===!0&&(t.style.width=C+"px",t.style.height=V+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(qe*J,Y*J).floor()},this.setDrawingBufferSize=function(C,V,oe){qe=C,Y=V,J=oe,t.width=Math.floor(C*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(v===ri){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Fe)},this.setViewport=function(C,V,oe,Q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,V,oe,Q),w.viewport(z.copy(Fe).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,V,oe,Q){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,V,oe,Q),w.scissor(se.copy(yt).multiplyScalar(J).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){w.setScissorTest($t=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){Qe=C},this.getClearColor=function(C){return C.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,oe=!0){let Q=0;if(C){let ie=!1;if(U!==null){const ve=U.texture.format;ie=p.has(ve)}if(ie){const ve=U.texture.type,Se=m.has(ve),ce=pt.getClearColor(),we=pt.getClearAlpha(),_e=ce.r,Xe=ce.g,ut=ce.b;Se?(y[0]=_e,y[1]=Xe,y[2]=ut,y[3]=we,Z.clearBufferuiv(Z.COLOR,0,y)):(R[0]=_e,R[1]=Xe,R[2]=ut,R[3]=we,Z.clearBufferiv(Z.COLOR,0,R))}else Q|=Z.COLOR_BUFFER_BIT}V&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",In,!1),pt.dispose(),be.dispose(),Be.dispose(),ue.dispose(),Ce.dispose(),pe.dispose(),Ve.dispose(),xe.dispose(),ze.dispose(),it.dispose(),it.removeEventListener("sessionstart",re),it.removeEventListener("sessionend",ge),Re.stop()};function Bt(C){C.preventDefault(),Ea("WebGLRenderer: Context Lost."),T=!0}function Nt(){Ea("WebGLRenderer: Context Restored."),T=!1;const C=ne.autoReset,V=je.enabled,oe=je.autoUpdate,Q=je.needsUpdate,ie=je.type;st(),ne.autoReset=C,je.enabled=V,je.autoUpdate=oe,je.needsUpdate=Q,je.type=ie}function In(C){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function zn(C){const V=C.target;V.removeEventListener("dispose",zn),ns(V)}function ns(C){Mo(C),ue.remove(C)}function Mo(C){const V=ue.get(C).programs;V!==void 0&&(V.forEach(function(oe){ze.releaseProgram(oe)}),C.isShaderMaterial&&ze.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,oe,Q,ie,ve){V===null&&(V=Mn);const Se=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,ce=gt(C,V,oe,Q,ie);w.setMaterial(Q,Se);let we=oe.index,_e=1;if(Q.wireframe===!0){if(we=fe.getWireframeAttribute(oe),we===void 0)return;_e=2}const Xe=oe.drawRange,ut=oe.attributes.position;let Ye=Xe.start*_e,ot=(Xe.start+Xe.count)*_e;ve!==null&&(Ye=Math.max(Ye,ve.start*_e),ot=Math.min(ot,(ve.start+ve.count)*_e)),we!==null?(Ye=Math.max(Ye,0),ot=Math.min(ot,we.count)):ut!=null&&(Ye=Math.max(Ye,0),ot=Math.min(ot,ut.count));const ht=ot-Ye;if(ht<0||ht===1/0)return;Ve.setup(ie,Q,ce,oe,we);let Mt,St=He;if(we!==null&&(Mt=ke.get(we),St=me,St.setIndex(Mt)),ie.isMesh)Q.wireframe===!0?(w.setLineWidth(Q.wireframeLinewidth*kt()),St.setMode(Z.LINES)):St.setMode(Z.TRIANGLES);else if(ie.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),w.setLineWidth(Xt*kt()),ie.isLineSegments?St.setMode(Z.LINES):ie.isLineLoop?St.setMode(Z.LINE_LOOP):St.setMode(Z.LINE_STRIP)}else ie.isPoints?St.setMode(Z.POINTS):ie.isSprite&&St.setMode(Z.TRIANGLES);if(ie.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))St.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Xt=ie._multiDrawStarts,Le=ie._multiDrawCounts,vt=ie._multiDrawCount,Et=we?ke.get(we).bytesPerElement:1,dn=ue.get(Q).currentProgram.getUniforms();for(let Sn=0;Sn<vt;Sn++)dn.setValue(Z,"_gl_DrawID",Sn),St.render(Xt[Sn]/Et,Le[Sn])}else if(ie.isInstancedMesh)St.renderInstances(Ye,ht,ie.count);else if(oe.isInstancedBufferGeometry){const Xt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Le=Math.min(oe.instanceCount,Xt);St.renderInstances(Ye,ht,Le)}else St.render(Ye,ht)};function ti(C,V,oe,Q){I!==null&&C.isNodeMaterial&&I.setObject(Q,C),Dt===!0&&nt.setState(C,oe,!1),C.transparent===!0&&C.side===di&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,lt(C,V,Q),C.side=As,C.needsUpdate=!0,lt(C,V,Q),C.side=di):lt(C,V,Q)}this.compile=function(C,V,oe=null){oe===null&&(oe=C),I!==null&&I.renderStart(C,V,oe),P=Be.get(oe),P.init(V),S.push(P),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(P.pushLight(ie),ie.castShadow&&P.pushShadow(ie))}),C!==oe&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(P.pushLight(ie),ie.castShadow&&P.pushShadow(ie))}),P.setupLights(),I!==null&&I.updateLights(P.state.lightsArray),Wt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Wt),Dt===!0&&nt.setGlobalState(this.clippingPlanes,V),I!==null&&je.render(P.state.shadowsArray,oe,V);const Q=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const ve=ie.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){const ce=ve[Se];ti(ce,oe,V,ie),Q.add(ce)}else ti(ve,oe,V,ie),Q.add(ve)}),P=S.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(C,V,oe=null){const Q=this.compile(C,V,oe);return new Promise(ie=>{function ve(){if(Q.forEach(function(Se){const we=ue.get(Se).currentProgram;(we===void 0||we.isReady())&&Q.delete(Se)}),Q.size===0){ie(C);return}setTimeout(ve,10)}Lt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Hn=null;function G(C){Hn&&Hn(C)}function re(){Re.stop()}function ge(){Re.start()}const Re=new Kf;Re.setAnimationLoop(G),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(C){Hn=C,it.setAnimationLoop(C),C===null?Re.stop():Re.start()},it.addEventListener("sessionstart",re),it.addEventListener("sessionend",ge),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(C,V);const oe=it.enabled===!0&&it.isPresenting===!0,Q=x!==null&&(U===null||oe)&&x.begin(b,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(V),V=it.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,V,U),P=Be.get(C,S.length),P.init(V),P.state.textureUnits=he.getTextureUnits(),S.push(P),ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ft.setFromProjectionMatrix(ct,Ni,V.reversedDepth),Wt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Wt),A=be.get(C,B.length),A.init(),B.push(A),it.enabled===!0&&it.isPresenting===!0){const Se=b.xr.getDepthSensingMesh();Se!==null&&Ie(Se,V,-1/0,b.sortObjects)}Ie(C,V,0,b.sortObjects),A.finish(),I!==null&&I.updateLights(P.state.lightsArray),b.sortObjects===!0&&A.sort(ye,Qe),qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,qt&&pt.addToRenderList(A,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Dt===!0&&nt.beginShadows();const ie=P.state.shadowsArray;if(je.render(ie,C,V),Dt===!0&&nt.endShadows(),(Q&&x.hasRenderPass())===!1){const Se=A.opaque,ce=A.transmissive;if(P.setupLights(),V.isArrayCamera){const we=V.cameras;if(ce.length>0)for(let _e=0,Xe=we.length;_e<Xe;_e++){const ut=we[_e];Pe(Se,ce,C,ut)}qt&&pt.render(C);for(let _e=0,Xe=we.length;_e<Xe;_e++){const ut=we[_e];Ue(A,C,ut,ut.viewport)}}else ce.length>0&&Pe(Se,ce,C,V),qt&&pt.render(C),Ue(A,C,V)}U!==null&&E===0&&(he.updateMultisampleRenderTarget(U),he.updateRenderTargetMipmap(U)),Q&&x.end(b),C.isScene===!0&&C.onAfterRender(b,C,V),Ve.resetDefaultState(),N=-1,$=null,S.pop(),S.length>0?(P=S[S.length-1],he.setTextureUnits(P.state.textureUnits),Dt===!0&&nt.setGlobalState(b.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?A=B[B.length-1]:A=null,I!==null&&I.renderEnd()};function Ie(C,V,oe,Q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLightProbeGrid)P.pushLightProbeGrid(C);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(ft)){Q&&on.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);const Se=pe.update(C),ce=C.material;ce.visible&&A.push(C,Se,ce,oe,on.z,null,V)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(ft))){const Se=pe.update(C),ce=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),on.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),on.copy(Se.boundingSphere.center)),on.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(ce)){const we=Se.groups;for(let _e=0,Xe=we.length;_e<Xe;_e++){const ut=we[_e],Ye=ce[ut.materialIndex];Ye&&Ye.visible&&A.push(C,Se,Ye,oe,on.z,ut,V)}}else ce.visible&&A.push(C,Se,ce,oe,on.z,null,V)}}const ve=C.children;for(let Se=0,ce=ve.length;Se<ce;Se++)Ie(ve[Se],V,oe,Q)}function Ue(C,V,oe,Q){const{opaque:ie,transmissive:ve,transparent:Se}=C;P.setupLightsView(oe),Dt===!0&&nt.setGlobalState(b.clippingPlanes,oe),Q&&w.viewport(z.copy(Q)),ie.length>0&&Oe(ie,V,oe),ve.length>0&&Oe(ve,V,oe),Se.length>0&&Oe(Se,V,oe),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Pe(C,V,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Q.id]===void 0){const Ye=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ye?Bn:ri,minFilter:bs,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const ve=P.state.transmissionRenderTarget[Q.id],Se=Q.viewport||z;ve.setSize(Se.z*b.transmissionResolutionScale,Se.w*b.transmissionResolutionScale);const ce=b.getRenderTarget(),we=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(ve),b.getClearColor(Ee),Ae=b.getClearAlpha(),Ae<1&&b.setClearColor(16777215,.5),b.clear(),qt&&pt.render(oe);const Xe=b.toneMapping;b.toneMapping=ki;const ut=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),P.setupLightsView(Q),Dt===!0&&nt.setGlobalState(b.clippingPlanes,Q),Oe(C,oe,Q),he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ot=0,ht=V.length;ot<ht;ot++){const Mt=V[ot],{object:St,geometry:Xt,material:Le,group:vt}=Mt;if(Le.side===di&&St.layers.test(Q.layers)){const Et=Le.side;Le.side=ei,Le.needsUpdate=!0,Ne(St,oe,Q,Xt,Le,vt),Le.side=Et,Le.needsUpdate=!0,Ye=!0}}Ye===!0&&(he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve))}b.setRenderTarget(ce,we,_e),b.setClearColor(Ee,Ae),ut!==void 0&&(Q.viewport=ut),b.toneMapping=Xe}function Oe(C,V,oe){const Q=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,ve=C.length;ie<ve;ie++){const Se=C[ie],{object:ce,geometry:we,group:_e}=Se;let Xe=Se.material;Xe.allowOverride===!0&&Q!==null&&(Xe=Q),ce.layers.test(oe.layers)&&Ne(ce,V,oe,we,Xe,_e)}}function Ne(C,V,oe,Q,ie,ve){I!==null&&ie.isNodeMaterial&&I.setObject(C,ie),C.onBeforeRender(b,V,oe,Q,ie,ve),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(b,V,oe,Q,C,ve),ie.transparent===!0&&ie.side===di&&ie.forceSinglePass===!1?(ie.side=ei,ie.needsUpdate=!0,b.renderBufferDirect(oe,V,Q,ie,C,ve),ie.side=As,ie.needsUpdate=!0,b.renderBufferDirect(oe,V,Q,ie,C,ve),ie.side=di):b.renderBufferDirect(oe,V,Q,ie,C,ve),C.onAfterRender(b,V,oe,Q,ie,ve)}function lt(C,V,oe){V.isScene!==!0&&(V=Mn);const Q=ue.get(C),ie=P.state.lights,ve=P.state.shadowsArray,Se=ie.state.version,ce=ze.getParameters(C,ie.state,ve,V,oe,P.state.lightProbeGridArray),we=ze.getProgramCacheKey(ce);let _e=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;const Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=Ce.get(C.envMap||Q.environment,Xe),Q.envMapRotation=Q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,_e===void 0&&(C.addEventListener("dispose",zn),_e=new Map,Q.programs=_e);let ut=_e.get(we);if(ut!==void 0){if(Q.currentProgram===ut&&Q.lightsStateVersion===Se)return Je(C,ce),ut}else ce.uniforms=ze.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,oe,ce),C.onBeforeCompile(ce,b),ut=ze.acquireProgram(ce,we),_e.set(we,ut),Q.uniforms=ce.uniforms;const Ye=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=nt.uniform),Je(C,ce),Q.needsLights=tn(C),Q.lightsStateVersion=Se,Q.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),Q.lightProbeGrid=P.state.lightProbeGridArray.length>0,Q.currentProgram=ut,Q.uniformsList=null,ut}function le(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=ha.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Je(C,V){const oe=ue.get(C);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function It(C,V){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;M.setFromMatrixPosition(V.matrixWorld);for(let oe=0,Q=C.length;oe<Q;oe++){const ie=C[oe];if(ie.texture!==null&&ie.boundingBox.containsPoint(M))return ie}return null}function gt(C,V,oe,Q,ie){V.isScene!==!0&&(V=Mn),he.resetTextureUnits();const ve=V.fog,Se=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,ce=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ft.workingColorSpace,we=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,_e=Ce.get(Q.envMap||Se,we),Xe=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ut=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ye=!!oe.morphAttributes.position,ot=!!oe.morphAttributes.normal,ht=!!oe.morphAttributes.color;let Mt=ki;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=b.toneMapping);const St=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Xt=St!==void 0?St.length:0,Le=ue.get(Q),vt=P.state.lights;if(Dt===!0&&(Wt===!0||C!==$)){const Tt=C===$&&Q.id===N;nt.setState(Q,C,Tt)}let Et=!1;Q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==vt.state.version||Le.outputColorSpace!==ce||ie.isBatchedMesh&&Le.batching===!1||!ie.isBatchedMesh&&Le.batching===!0||ie.isBatchedMesh&&Le.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Le.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Le.instancing===!1||!ie.isInstancedMesh&&Le.instancing===!0||ie.isSkinnedMesh&&Le.skinning===!1||!ie.isSkinnedMesh&&Le.skinning===!0||ie.isInstancedMesh&&Le.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Le.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Le.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Le.instancingMorph===!1&&ie.morphTexture!==null||Le.envMap!==_e||Q.fog===!0&&Le.fog!==ve||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==nt.numPlanes||Le.numIntersection!==nt.numIntersection)||Le.vertexAlphas!==Xe||Le.vertexTangents!==ut||Le.morphTargets!==Ye||Le.morphNormals!==ot||Le.morphColors!==ht||Le.toneMapping!==Mt||Le.morphTargetsCount!==Xt||!!Le.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,Le.__version=Q.version);let dn=Le.currentProgram;Et===!0&&(dn=lt(Q,V,ie),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,dn,Le));let Sn=!1,Gn=!1,Pt=!1;const mt=dn.getUniforms(),zt=Le.uniforms;if(w.useProgram(dn.program)&&(Sn=!0,Gn=!0,Pt=!0),Q.id!==N&&(N=Q.id,Gn=!0),Le.needsLights){const Tt=It(P.state.lightProbeGridArray,ie);Le.lightProbeGrid!==Tt&&(Le.lightProbeGrid=Tt,Gn=!0)}if(Sn||$!==C){w.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(Z,"projectionMatrix",C.projectionMatrix),mt.setValue(Z,"viewMatrix",C.matrixWorldInverse);const hn=mt.map.cameraPosition;hn!==void 0&&hn.setValue(Z,Ot.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&mt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&mt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,Gn=!0,Pt=!0)}if(Le.needsLights&&(vt.state.sunShadowMap.length>0&&mt.setValue(Z,"sunShadowMap",vt.state.sunShadowMap,he),vt.state.directionalShadowMap.length>0&&mt.setValue(Z,"directionalShadowMap",vt.state.directionalShadowMap,he),vt.state.spotShadowMap.length>0&&mt.setValue(Z,"spotShadowMap",vt.state.spotShadowMap,he),vt.state.pointShadowMap.length>0&&mt.setValue(Z,"pointShadowMap",vt.state.pointShadowMap,he)),ie.isSkinnedMesh){mt.setOptional(Z,ie,"bindMatrix"),mt.setOptional(Z,ie,"bindMatrixInverse");const Tt=ie.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),mt.setValue(Z,"boneTexture",Tt.boneTexture,he))}ie.isBatchedMesh&&(mt.setOptional(Z,ie,"batchingTexture"),mt.setValue(Z,"batchingTexture",ie._matricesTexture,he),mt.setOptional(Z,ie,"batchingIdTexture"),mt.setValue(Z,"batchingIdTexture",ie._indirectTexture,he),mt.setOptional(Z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&mt.setValue(Z,"batchingColorTexture",ie._colorsTexture,he));const Jt=oe.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&j.update(ie,oe,dn),(Gn||Le.receiveShadow!==ie.receiveShadow)&&(Le.receiveShadow=ie.receiveShadow,mt.setValue(Z,"receiveShadow",ie.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(zt.envMapIntensity.value=V.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=ry()),Gn){if(mt.setValue(Z,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&wt(zt,Pt),ve&&Q.fog===!0&&Ze.refreshFogUniforms(zt,ve),Ze.refreshMaterialUniforms(zt,Q,J,Y,P.state.transmissionRenderTarget[C.id]),Le.needsLights&&Le.lightProbeGrid){const Tt=Le.lightProbeGrid;zt.probesSH.value=Tt.texture,zt.probesMin.value.copy(Tt.boundingBox.min),zt.probesMax.value.copy(Tt.boundingBox.max),zt.probesResolution.value.copy(Tt.resolution)}ha.upload(Z,le(Le),zt,he)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ha.upload(Z,le(Le),zt,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&mt.setValue(Z,"center",ie.center),mt.setValue(Z,"modelViewMatrix",ie.modelViewMatrix),mt.setValue(Z,"normalMatrix",ie.normalMatrix),mt.setValue(Z,"modelMatrix",ie.matrixWorld),Q.uniformsGroups!==void 0){const Tt=Q.uniformsGroups;for(let hn=0,ni=Tt.length;hn<ni;hn++){const So=Tt[hn];xe.update(So,dn),xe.bind(So,dn)}}return dn}function wt(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function tn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,V,oe){const Q=ue.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=V,ue.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){const oe=ue.get(C);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,oe=0){U=C,k=V,E=oe;let Q=null,ie=!1,ve=!1;if(C){const ce=ue.get(C);if(ce.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(Z.FRAMEBUFFER,ce.__webglFramebuffer),z.copy(C.viewport),se.copy(C.scissor),ae=C.scissorTest,w.viewport(z),w.scissor(se),w.setScissorTest(ae),N=-1;return}else if(ce.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(ce.__hasExternalTextures)he.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(ce.__boundDepthTexture!==Xe){if(Xe!==null&&ue.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}const we=C.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);const _e=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(_e[V])?Q=_e[V][oe]:Q=_e[V],ie=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?Q=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(_e)?Q=_e[oe]:Q=_e,z.copy(C.viewport),se.copy(C.scissor),ae=C.scissorTest}else z.copy(Fe).multiplyScalar(J).floor(),se.copy(yt).multiplyScalar(J).floor(),ae=$t;if(oe!==0&&(Q=F),w.bindFramebuffer(Z.FRAMEBUFFER,Q)&&w.drawBuffers(C,Q),w.viewport(z),w.scissor(se),w.setScissorTest(ae),ie){const ce=ue.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+V,ce.__webglTexture,oe)}else if(ve){const ce=V;for(let we=0;we<C.textures.length;we++){const _e=ue.get(C.textures[we]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+we,_e.__webglTexture,oe,ce)}}else if(C!==null&&oe!==0){const ce=ue.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ce.__webglTexture,oe)}N=-1};function nn(C){const V=ue.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=W.textureFormatReadable(C.format),V.__typeReadable=W.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,oe,Q,ie,ve,Se,ce=0){if(!(C&&C.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we){w.bindFramebuffer(Z.FRAMEBUFFER,we);try{const _e=C.textures[ce],Xe=_e.format,ut=_e.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ce);const Ye=nn(_e);if(Ye.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Q&&oe>=0&&oe<=C.height-ie&&Z.readPixels(V,oe,Q,ie,Ge.convert(Xe),Ge.convert(ut),ve)}finally{const _e=U!==null?ue.get(U).__webglFramebuffer:null;w.bindFramebuffer(Z.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(C,V,oe,Q,ie,ve,Se,ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we)if(V>=0&&V<=C.width-Q&&oe>=0&&oe<=C.height-ie){w.bindFramebuffer(Z.FRAMEBUFFER,we);const _e=C.textures[ce],Xe=_e.format,ut=_e.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ce);const Ye=nn(_e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ot),Z.bufferData(Z.PIXEL_PACK_BUFFER,ve.byteLength,Z.STREAM_READ),Z.readPixels(V,oe,Q,ie,Ge.convert(Xe),Ge.convert(ut),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const ht=U!==null?ue.get(U).__webglFramebuffer:null;w.bindFramebuffer(Z.FRAMEBUFFER,ht);const Mt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await nm(Z,Mt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ot),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ve),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(ot),Z.deleteSync(Mt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,oe=0){const Q=Math.pow(2,-oe),ie=Math.floor(C.image.width*Q),ve=Math.floor(C.image.height*Q),Se=V!==null?V.x:0,ce=V!==null?V.y:0;he.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,oe,0,0,Se,ce,ie,ve),w.unbindTexture()},this.copyTextureToTexture=function(C,V,oe=null,Q=null,ie=0,ve=0){let Se,ce,we,_e,Xe,ut,Ye,ot,ht;const Mt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(oe!==null)Se=oe.max.x-oe.min.x,ce=oe.max.y-oe.min.y,we=oe.isBox3?oe.max.z-oe.min.z:1,_e=oe.min.x,Xe=oe.min.y,ut=oe.isBox3?oe.min.z:0;else{const zt=Math.pow(2,-ie);Se=Math.floor(Mt.width*zt),ce=Math.floor(Mt.height*zt),C.isDataArrayTexture?we=Mt.depth:C.isData3DTexture?we=Math.floor(Mt.depth*zt):we=1,_e=0,Xe=0,ut=0}Q!==null?(Ye=Q.x,ot=Q.y,ht=Q.z):(Ye=0,ot=0,ht=0);const St=Ge.convert(V.format),Xt=Ge.convert(V.type);let Le;V.isData3DTexture?(he.setTexture3D(V,0),Le=Z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(he.setTexture2DArray(V,0),Le=Z.TEXTURE_2D_ARRAY):(he.setTexture2D(V,0),Le=Z.TEXTURE_2D),w.activeTexture(Z.TEXTURE0),w.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(Z.UNPACK_ALIGNMENT,V.unpackAlignment);const vt=w.getParameter(Z.UNPACK_ROW_LENGTH),Et=w.getParameter(Z.UNPACK_IMAGE_HEIGHT),dn=w.getParameter(Z.UNPACK_SKIP_PIXELS),Sn=w.getParameter(Z.UNPACK_SKIP_ROWS),Gn=w.getParameter(Z.UNPACK_SKIP_IMAGES);w.pixelStorei(Z.UNPACK_ROW_LENGTH,Mt.width),w.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Mt.height),w.pixelStorei(Z.UNPACK_SKIP_PIXELS,_e),w.pixelStorei(Z.UNPACK_SKIP_ROWS,Xe),w.pixelStorei(Z.UNPACK_SKIP_IMAGES,ut);const Pt=C.isDataArrayTexture||C.isData3DTexture,mt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){const zt=ue.get(C),Jt=ue.get(V),Tt=ue.get(zt.__renderTarget),hn=ue.get(Jt.__renderTarget);w.bindFramebuffer(Z.READ_FRAMEBUFFER,Tt.__webglFramebuffer),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let ni=0;ni<we;ni++)Pt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,ie,ut+ni),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ue.get(V).__webglTexture,ve,ht+ni)),Z.blitFramebuffer(_e,Xe,Se,ce,Ye,ot,Se,ce,Z.DEPTH_BUFFER_BIT,Z.NEAREST);w.bindFramebuffer(Z.READ_FRAMEBUFFER,null),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||ue.has(C)){const zt=ue.get(C),Jt=ue.get(V);w.bindFramebuffer(Z.READ_FRAMEBUFFER,O),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,D);for(let Tt=0;Tt<we;Tt++)Pt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,zt.__webglTexture,ie,ut+Tt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,zt.__webglTexture,ie),mt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,ve,ht+Tt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,ve),ie!==0?Z.blitFramebuffer(_e,Xe,Se,ce,Ye,ot,Se,ce,Z.COLOR_BUFFER_BIT,Z.NEAREST):mt?Z.copyTexSubImage3D(Le,ve,Ye,ot,ht+Tt,_e,Xe,Se,ce):Z.copyTexSubImage2D(Le,ve,Ye,ot,_e,Xe,Se,ce);w.bindFramebuffer(Z.READ_FRAMEBUFFER,null),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else mt?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Le,ve,Ye,ot,ht,Se,ce,we,St,Xt,Mt.data):V.isCompressedArrayTexture?Z.compressedTexSubImage3D(Le,ve,Ye,ot,ht,Se,ce,we,St,Mt.data):Z.texSubImage3D(Le,ve,Ye,ot,ht,Se,ce,we,St,Xt,Mt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ve,Ye,ot,Se,ce,St,Xt,Mt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ve,Ye,ot,Mt.width,Mt.height,St,Mt.data):Z.texSubImage2D(Z.TEXTURE_2D,ve,Ye,ot,Se,ce,St,Xt,Mt);w.pixelStorei(Z.UNPACK_ROW_LENGTH,vt),w.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Et),w.pixelStorei(Z.UNPACK_SKIP_PIXELS,dn),w.pixelStorei(Z.UNPACK_SKIP_ROWS,Sn),w.pixelStorei(Z.UNPACK_SKIP_IMAGES,Gn),ve===0&&V.generateMipmaps&&Z.generateMipmap(Le),w.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),w.unbindTexture()},this.resetState=function(){k=0,E=0,U=null,w.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}const fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ly=new za(-1,1,1,-1,0,1);class cy extends pn{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}}const uy=new cy;class Va{constructor(e){this._mesh=new dt(uy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ly)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dy extends xo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ps.clone(e.uniforms),this.material=new xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Va(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fh extends xo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class hy extends xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class fy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new at);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dy(fa),this.copyPass.material.blending=Oi,this.timer=new sg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fh!==void 0&&(r instanceof fh?i=!0:r instanceof hy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class py extends xo{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const my={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class mo extends xo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new at(e.x,e.y):new at(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(o,r,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Dn(o,r,{type:Bn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Dn(o,r,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=my;this.highPassUniforms=Ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new at(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ps.clone(fa.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:_a,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new Va(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new at(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}mo.BlurDirectionX=new at(1,0);mo.BlurDirectionY=new at(0,1);const $r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gy extends xo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ps.clone($r.uniforms),this.material=new $f({name:$r.name,uniforms:this.uniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader}),this._fsQuad=new Va(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Uo=new X;function ui(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Uo.copy(e),Uo[i]=0,Uo.normalize();const u=.5*r/(r+a),c=1-Uo.angleTo(n)/l;return Math.sign(Uo[t])===1?c*u:a/(r+a)+u+u*(1-c)}class zu extends Yn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new X,p=.5/r;for(let m=0,y=0;m<f.length;m+=3,y+=2)switch(l.fromArray(f,m),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),f[m+0]=c.x*Math.sign(l.x)+u.x*o,f[m+1]=c.y*Math.sign(l.y)+u.y*o,f[m+2]=c.z*Math.sign(l.z)+u.z*o,d[m+0]=u.x,d[m+1]=u.y,d[m+2]=u.z,Math.floor(m/g)){case 0:v.set(1,0,0),h[y+0]=ui(v,u,"z","y",o,i),h[y+1]=1-ui(v,u,"y","z",o,t);break;case 1:v.set(-1,0,0),h[y+0]=1-ui(v,u,"z","y",o,i),h[y+1]=1-ui(v,u,"y","z",o,t);break;case 2:v.set(0,1,0),h[y+0]=1-ui(v,u,"x","z",o,e),h[y+1]=ui(v,u,"z","x",o,i);break;case 3:v.set(0,-1,0),h[y+0]=1-ui(v,u,"x","z",o,e),h[y+1]=1-ui(v,u,"z","x",o,i);break;case 4:v.set(0,0,1),h[y+0]=1-ui(v,u,"x","y",o,e),h[y+1]=1-ui(v,u,"y","x",o,t);break;case 5:v.set(0,0,-1),h[y+0]=ui(v,u,"x","y",o,e),h[y+1]=1-ui(v,u,"y","x",o,t);break}}static fromJSON(e){return new zu(e.width,e.height,e.depth,e.segments,e.radius)}}const ph=new Map,Hu=new WeakSet,vy=n=>Hu.has(n);function ee(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=ph.get(r);return a||(a=new wi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new et(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Hu.add(a),ph.set(r,a)),a}function K(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new zu(n,e,t,2,o):new Yn(n,e,t);return r.translate(0,e/2,0),new dt(r,i)}function rt(n,e,t,i,s=28){const o=new Kn(n,e,t,s);return o.translate(0,t/2,0),new dt(o,i)}function H(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function fs(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const mh=2.4;function yo(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Is(t);return i.wrapS=i.wrapT=xa,i.colorSpace=vn,i.anisotropy=8,i}function Ls(n,e){const t=new et(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function gh(n){return yo(1024,(e,t)=>{const i=fs(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=Ls(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function vh(n,e,t){return yo(512,(i,s)=>{const o=fs(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=Ls(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function _y(){return yo(512,(n,e)=>{const t=fs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=Ls("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function xy(){return yo(512,(n,e)=>{const t=fs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ls("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function yy(){return yo(512,(n,e)=>{const t=fs(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ls("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function My(){return yo(512,(n,e)=>{const t=fs(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ls("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ls("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const _h={marble:yy,carpet:My,paving:_y,grass:xy,oak:()=>gh("#c7a47c"),walnut:()=>gh("#94705a"),tile:()=>vh("#d5dade",4,"#aab0b8"),stone:()=>vh("#a2a7ae",3,"#7c828b")},Xr=new Map;function Sy(n){const e=_h[n]?n:"oak";return Xr.has(e)||(Xr.set(e,new wi({map:_h[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),Hu.add(Xr.get(e))),Xr.get(e)}function by(n,e){const t=new zi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/mh,i.getZ(r)/mh);const o=new dt(t,Sy(e));return o.receiveShadow=!0,o}const ro=.2,ip=.1,xh=.14,to=1e-4,yh=.15,Mh=.05,wy=.28,No=n=>Math.round(n*1e3);function Ey(n){const e=new Map,t=(a,l)=>{const u=`${a}:${No(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${No(a.from[1])}`:`z:${No(a.from[0])}`,c=e.get(u);if(!c)continue;const f=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...f),b:Math.max(...f)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[No(c.a),No(c.b)]))].sort((c,f)=>c-f).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const f=(l[c]+l[c+1])/2,d=a.edges.filter(v=>v.a<f&&f<v.b);if(!d.length||d.length>1&&d.every(v=>v.room===d[0].room))continue;const h={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(v=>v.a<f&&f<v.b)||null},g=u[u.length-1];g&&Math.abs(g.b-h.a)<to&&g.kind===h.kind&&g.inside===h.inside&&g.opening===h.opening?g.b=h.b:u.push(h)}u.forEach((c,f)=>{c.freeA=!(u[f-1]&&Math.abs(u[f-1].b-c.a)<to),c.freeB=!(u[f+1]&&Math.abs(u[f+1].a-c.b)<to)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?ro:ip)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<to&&u.a-to<=a.c&&a.c<=u.b+to);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function Ty(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,f,d,h]of a){const g=d==="h"?u:l;let v=[[d==="h"?l:u,d==="h"?c:f]];for(const p of n){if(!(d==="h"?h<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:h<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[y,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];v=v.flatMap(([M,A])=>[[M,Math.min(A,y)],[Math.max(M,R),A]].filter(([P,B])=>B-P>1e-6))}for(const[p,m]of v)e.push(d==="h"?[p,g,m,g]:[g,p,g,m])}}return e}function Ay(n,e=n.levels[0]){const t=new Ht,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(b=>b.level===e.id),a=n.openings.filter(b=>b.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:f}=e.bounds;if(e.elevation===0){const b=K(c-l+.7,.3,f-u+.7,ee("#141927",{rough:.9}),{r:.12});H(b,(l+c)/2,-.305,(u+f)/2),b.receiveShadow=!0,t.add(b)}else{const b=ee("#1d2232",{rough:.9});for(const T of r){const I=K(T.w+ro,va-.01,T.d+ro,b,{r:0});H(I,T.x+T.w/2,-va,T.z+T.d/2),I.receiveShadow=!0,t.add(I)}}for(const b of r){const T=by(b,b.floor);T.userData={kind:"room",id:b.id},i.push(T),t.add(T)}const d=new fi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:di}),h=o+.06;for(const b of new Set(r.filter(T=>T.active===!1).map(T=>T.id))){const T=r.filter(I=>I.id===b);for(const I of T){const F=new dt(new zi(I.w,I.d),d);F.rotation.x=-Math.PI/2,F.position.set(I.x+I.w/2,h+.002,I.z+I.d/2),F.renderOrder=5,t.add(F)}for(const[I,F,O,D]of Ty(T)){const k=Math.hypot(O-I,D-F),E=new dt(new zi(k,h),d);E.position.set((I+O)/2,h/2+.002,(F+D)/2),F===D?E.rotation.y=0:E.rotation.y=Math.PI/2,E.renderOrder=5,t.add(E)}}const g=ee(e.wallColor||"#e7e3db",{rough:.95}),v=ee("#262b3a",{rough:.8}),p=[g,g,v,g,g,g],m=new fi({colorWrite:!1,depthWrite:!1}),y=new wi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=ee("#2c3142",{rough:.6}),M=(b,T,I,F,O,D,k=p,E=t)=>{const U=I-T,N=b.axis==="x"?new Yn(U,O-F,D):new Yn(D,O-F,U),$=new dt(N,k),z=(T+I)/2;return $.position.set(b.axis==="x"?z:b.c,(F+O)/2,b.axis==="x"?b.c:z),$.castShadow=$.receiveShadow=!0,E.add($),$},A=new Map,P=(b,T)=>{const I=`${b},${T}`;if(!A.has(I)){const F={nx:b,nz:T,tall:new Ht,curb:new Ht,near:null,up:1};t.add(F.tall,F.curb),A.set(I,F)}return A.get(I)},B=r.filter(b=>!b.outdoor);for(const b of Ey({roomParts:B,openings:a})){const T=b.kind==="exterior",I=T?ro:ip,F=b.a-b.extA,O=b.b+b.extB,D=b.opening?.type;let k=t;if(T&&D!=="open"){const U=(N,$)=>{const z=M(b,F,O,N,$,I+.02,m,t);z.receiveShadow=!1};D==="window"?(U(0,b.opening.sill),U(Math.min(b.opening.head,s),s+.05)):U(0,s+.05)}if(T){const U=P(b.axis==="z"?-b.inside:0,b.axis==="x"?-b.inside:0);D!=="door"&&M(b,F,O,0,xh,I,p,U.curb),k=U.tall}if(D==="door"||D==="open")continue;const E=T?s:o;if(D==="window"&&T){const{sill:U,head:N}=b.opening;M(b,F,O,0,U,I,p,k),M(b,F,O,Math.min(N,s),s,I,p,k);const $=M(b,F,O,U,N,.03,y,k);$.castShadow=!1;const z=.05,se=[[F,F+z,U,N],[O-z,O,U,N],[F,O,U,U+z],[F,O,N-z,N]];O-F>1.2&&se.push([(F+O)/2-z/2,(F+O)/2+z/2,U,N]);for(const[ae,Ee,Ae,qe]of se)M(b,ae,Ee,Ae,qe,.07,R,k);continue}D!=="window"&&(M(b,F,O,0,E,I,p,k),!T&&o<s&&(M(b,F,O,o,s,.04,m).receiveShadow=!1))}for(const b of B){const T=new dt(new Yn(b.w+ro,.06,b.d+ro),m);T.position.set(b.x+b.w/2,s+.03,b.z+b.d/2),T.castShadow=!0,t.add(T)}const S=xh/s,x=b=>{const T=b.up===0;b.curb.visible=T,b.tall.visible=!T,b.tall.scale.y=S+(1-S)*b.up*b.up*(3-2*b.up)};return{group:t,floors:i,glass:y,view(b,T){for(const I of A.values()){const F=I.nx*b+I.nz*T;I.near===null?(I.near=F>yh,I.up=I.near?0:1,x(I)):I.near=F>yh+(I.near?-Mh:Mh)}},update(b){let T=!1,I=!1;for(const F of A.values()){const O=F.near?0:1;if(F.up===O)continue;const D=b/wy;F.up=O>F.up?Math.min(O,F.up+D):Math.max(O,F.up-D),x(F),F.up===O?I=!0:T=!0}return T?"moving":I?"stopped":null}}}const cs="#a98459",no="#5a4334",Xi="#eceae5",bn="#1b1c21",io="#9a9fa8",rn=(...n)=>{const e=new Ht;return e.add(...n.flat().filter(Boolean)),e};function pa(n,e=.75){return`#${new et(n).multiplyScalar(e).getHexString()}`}function Pi(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(H(rt(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function Sh(n,e,t,i){const s=ee(t,{rough:1}),o=ee(pa(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Pi(n,e,.1,ee(bn,{rough:.5}),.08),H(K(n,.2,e,o,{r:.05}),0,.1,0),H(K(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(H(K(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const f=-a/2+u*(c+.5);l.push(H(K(u-.02,.17,e-.3,s,{r:.06}),f,.3,.1));const d=H(K(u-.04,.36,.16,s,{r:.07}),f,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return rn(l)}function qr(n=bn){const e=ee(n,{rough:.7}),t=H(K(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,rn(...Pi(.42,.42,.44,e,.04,.015),H(K(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const bh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],wh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Eh=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Yr({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=ee(t||bh[e%bh.length],{rough:.85}),o=ee(i,{rough:.85}),r=ee(wh[e%wh.length],{rough:.7}),a=ee(Eh[e%Eh.length],{rough:.9}),l=ee("#141414",{rough:.6}),u=new dt(new Di(.105,18,14),r),c=new dt(new Di(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),f=new Ht;return n==="sit"?(f.add(H(K(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),H(K(.3,.47,.12,o,{r:.04}),0,.02,.36),H(K(.3,.05,.22,l,{r:.02}),0,0,.42),H(K(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),H(K(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),H(K(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),H(K(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),H(K(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),H(K(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(f.add(H(K(.13,.82,.15,o,{r:.05}),-.085,.03,0),H(K(.13,.82,.15,o,{r:.05}),.085,.03,0),H(K(.14,.05,.26,l,{r:.02}),-.085,0,.04),H(K(.14,.05,.26,l,{r:.02}),.085,0,.04),H(K(.4,.6,.23,s,{r:.08}),0,.82,0),H(K(.085,.58,.1,s,{r:.04}),-.245,.84,0),H(K(.085,.58,.1,s,{r:.04}),.245,.84,0),H(K(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new X(0,.012,-.012)),f.add(u,c),f}function Cy(n){return[H(K(n,.04,.65,ee(cs,{rough:.55}),{r:.012}),0,.72,0),...Pi(n,.65,.72,ee(bn),.06,.02),H(K(.56,.34,.025,ee(bn,{rough:.3}),{r:.008}),0,.86,-.18),H(K(.2,.1,.12,ee(bn),{r:.008}),0,.76,-.18)]}function xs(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(H(K(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const sp={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=rn(H(K(n[0],.016,n[1],ee(e,{rough:1}),{r:.006}),0,0,0),H(K(n[0]-.24,.018,n[1]-.24,ee(pa(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Sh(n,.95,e,n>2?3:2),i=H(K(.36,.36,.12,ee("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Sh(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=ee(cs,{rough:.6});return rn(H(K(n,.04,.58,e,{r:.015}),0,.36,0),H(K(n-.16,.02,.44,ee(bn,{rough:.5}),{r:.008}),0,.14,0),...Pi(n,.58,.36,ee(bn,{rough:.5}),.07,.015),H(K(.24,.035,.17,ee("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),H(rt(.05,.04,.09,ee(Xi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new wi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return rn(H(K(n,.36,.4,ee(no,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,ee(bn),.08,.015),...xs(n,.3,.13,.2,3,ee(bn)),H(K(e+.03,t+.03,.035,ee(bn,{rough:.4}),{r:.008}),0,.72,-.15),H(K(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),H(K(.5,.07,.09,ee("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return rn(H(K(n,.36,.4,ee(no,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,ee(bn),.08,.015),...xs(n,.3,.13,.2,3,ee(bn)))},sideboard({width:n=1.6}){return rn(...Pi(n,.42,.16,ee(bn),.07,.015),H(K(n,.6,.42,ee(cs,{rough:.6}),{r:.015}),0,.16,0),...xs(n,.54,.19,.21,4,ee(no)),H(rt(.07,.05,.26,ee("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),H(K(.3,.05,.2,ee("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=ee("#b48d63",{rough:.55}),s=rn(H(K(n,.05,.95,i,{r:.02}),0,.71,0),...Pi(n,.95,.71,ee(bn,{rough:.5}),.1,.028),H(rt(.16,.1,.07,ee(Xi,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=qr("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=rn(H(K(n-.12,.88,.62,ee("#39424f",{rough:.7}),{r:.015}),0,0,-.04),H(K(n,.05,.86,ee("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(rn(H(rt(.16,.16,.012,ee(bn,{rough:.4})),s,0,.62),H(rt(.015,.015,.64,ee(io,{rough:.3,metal:.8}),10),s,0,.62),H(rt(.17,.15,.05,ee("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=ee("#e4e1da",{rough:.6}),i=ee("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=rn(H(K(n,.86,.6,t,{r:.008}),0,0,0),...xs(n,.78,.06,.3,s,i),H(K(n+.02,.04,.63,ee("#33363d",{rough:.35}),{r:.008}),0,.86,.005),H(K(.58,.012,.5,ee("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),H(K(.5,.012,.38,ee(io,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),H(rt(.015,.015,.24,ee(io,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(H(K(n,.72,.35,t,{r:.008}),0,1.48,-.125),...xs(n,.66,1.51,.05,s,i),H(K(.7,.1,.42,ee("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=ee("#c5c9d0",{rough:.35,metal:.5});return rn(H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,ee("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,ee("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,ee("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=ee("#f1efea",{rough:1}),s=rn(H(K(n+.1,.26,2.1+.04,ee(no,{rough:.7}),{r:.03}),0,.04,0),H(K(n+.16,1.02,.1,ee(pa(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),H(K(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),H(K(n+.05,.13,2.1*.63,ee(e,{rough:1}),{r:.06}),0,.4,2.1*.17),H(K(n+.06,.05,.3,ee(pa(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=H(K(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return rn(H(K(.46,.44,.4,ee(cs,{rough:.6}),{r:.015}),0,.06,0),...Pi(.46,.4,.06,ee(bn),.06,.014),H(K(.4,.006,.005,ee(no),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=rn(...Pi(n,.45,.1,ee(bn),.06,.015),H(K(n,.74,.45,ee(Xi,{rough:.6}),{r:.015}),0,.1,0),H(rt(.09,.07,.18,ee("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(H(K(n-.06,.006,.005,ee("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=fs(Math.round(n*1e3)),t=[ee("#3f7d52",{rough:.9}),ee("#4f9462",{rough:.9}),ee("#35694a",{rough:.9})],i=rn(H(rt(.17,.12,.3,ee("#d7d0c4",{rough:.8})),0,0,0),H(rt(.15,.15,.02,ee("#3a2c22",{rough:1})),0,.285,0),H(rt(.015,.02,n*.55,ee("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new dt(new Fu(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new wi({color:"#b9c7dc",roughness:.12,metalness:.9});return rn(H(K(n,.62,.48,ee(cs,{rough:.6}),{r:.012}),0,.2,0),...xs(n,.56,.23,.24,2,ee(no)),H(K(n+.03,.04,.5,ee(Xi,{rough:.25}),{r:.012}),0,.82,0),H(rt(.19,.15,.1,ee(Xi,{rough:.2})),0,.86,.02),H(rt(.012,.012,.2,ee(io,{rough:.2,metal:.9}),10),0,.86,-.18),H(K(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return rn(H(K(1.7,.56,.78,ee(Xi,{rough:.25}),{r:.1}),0,0,0),H(K(1.5,.02,.58,ee("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),H(rt(.014,.014,.2,ee(io,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=ee(Xi,{rough:.25}),e=H(rt(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=H(rt(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,rn(H(K(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=qr("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...Cy(n),i];if(e){const o=Yr({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return rn(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?Yr({pose:n,look:e,shirt:t,pants:i}):rn(qr("#2b2e37"),Yr({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return rn(H(K(n,e,.6,ee(Xi,{rough:.6}),{r:.015}),0,0,0),...xs(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),ee("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=fs(Math.round(n*100+e*7)),i=ee(cs,{rough:.6}),s=rn(H(K(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(H(K(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(H(K(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,f=.2+t()*.1;s.add(H(K(c,f,.2,ee(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=ee(Xi,{rough:.45}),o=ee(cs,{rough:.5}),r=e/2,a=qr("#2b2e37");return a.position.z=r-1,rn(H(K(n,1.08,.1,s,{r:.02}),0,0,r-.05),H(K(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),H(K(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),H(K(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),H(K(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),H(K(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),H(K(.5,.32,.025,ee(bn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[H(Yr({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=ee("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return rn(H(K(n,t-.09,e,ee("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),H(K(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),H(K(n*.7,.04,.16,ee(io,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),H(K(n+.016,.09,e+.016,ee("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=ee("#d9d4cb",{rough:.9}),a=ee(cs,{rough:.6}),l=new Ht;for(let h=0;h<i;h++){const g=e/2-o*(h+.5);l.add(H(K(n,s*h+s-.03,o,r,{r:0}),0,0,g)),l.add(H(K(n+.02,.03,o+.02,a,{r:.008}),0,s*(h+1)-.03,g))}const u=ee(bn,{rough:.5}),c=Math.atan2(t,e),f=Math.hypot(t,e),d=H(K(.04,.04,f,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const h of[.1,.5,.9])l.add(H(K(.025,.9,.025,u,{r:0}),n/2-.03,t*h,e/2-e*h));return l}},Aa=Object.keys(sp);function Ry(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function Py(n){const e=new Ht;for(const t of n){const i=sp[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=ts.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const Il=n=>n==null?[]:Array.isArray(n)?n:[n],Ul=n=>n.split(".")[1]||"",Ly=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Dy={s:1,sec:1,min:60,h:3600};function Th(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Iy(n){const e=cn(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let f=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{f=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{f=new Map}const h=p=>typeof p!="string"?null:p.includes(".")?p:f?.get(p)||null,g=p=>Il(p).map(h).filter(Boolean),v=(p,m)=>{const y=p.action??p.service;return typeof y=="string"&&/\.turn_off$/.test(y)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&h(p.entity_id)===m};for(const[p,m]of c){if(!m)continue;const y=Il(m.actions??m.action).filter(R=>R&&R.enabled!==!1);for(const R of Il(m.triggers??m.trigger)){if(!R||R.enabled===!1)continue;const M=R.trigger??R.platform;if(M==="state"&&String(R.to)==="on"||M==="device"&&R.type==="turned_on")for(const P of g(R.entity_id)){const B=y.findIndex(b=>v(b,P));if(B<0)continue;const S=Th(R.for);let x=null;if(S)x={mode:"for",delay:S};else{const b=y.slice(0,B).filter(T=>T.delay!=null).reduce((T,I)=>T+(Th(I.delay)??NaN),0);b>0&&(x={mode:"delay",delay:b})}x&&l.set(P,[...l.get(P)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const y=r(m),R=Ul(m),M=(b,T)=>y.find(I=>a(I)===b)||(i[T]?T:null),A={entity:m,autos:l.get(m)||[]},P=M("auto_off_at",`sensor.${R}_auto_off_at`);P&&(A.tplink={at:P,enabled:M("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${R}_turn_off_in`)});const B=y.filter(b=>b.startsWith("number.")&&/timer|countdown/i.test(`${b} ${s[b]?.name||""}`)),S=(b,T)=>{let I=0;for(;I<b.length&&b[I]===T[I];)I++;return I},x=B.sort((b,T)=>S(Ul(T),R)-S(Ul(b),R))[0];x&&(A.countdown=x),(A.tplink||A.countdown||A.autos.length)&&t.set(p.id,A)}return t}function Uy(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Ly(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(Dy[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,f=i.get(n.countdown),d=f&&f.since===s.last_changed?Math.max(f.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const f=Date.parse(u.attributes.last_triggered);f>=Date.parse(s.last_changed)-1e4&&(c=f+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function op(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Ny(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function Nl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function Fy(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await Iy(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=cn()?.states;if(!c||!s.size)return;const f=new Map;for(const[d,h]of s){const g=Uy(h,c,Date.now(),o);g&&f.set(d,g)}t?.(f)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Kr=128,Oy=.024;function ky(){const n=document.createElement("canvas");n.width=n.height=Kr;const e=n.getContext("2d"),t=new Is(n);t.colorSpace=vn;const i=new Ta(new sr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(Oy),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=op(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const f=Kr/2;return e.clearRect(0,0,Kr,Kr),e.beginPath(),e.arc(f,f,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(f,f,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(f,f,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,f,f-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",f,f+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const By=new URL("media/tv-film.mp4",document.baseURI).href;class zy{constructor(){const e=document.createElement("video");e.src=By,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new Vm(e),this.texture.colorSpace=vn,this.color=new et("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,o=0,r=0;for(let l=0;l<i.length;l+=4)s+=i[l],o+=i[l+1],r+=i[l+2];const a=i.length/4;this.color.setRGB(s/a/255,o/a/255,r/a/255,vn).multiplyScalar(1.6)}catch{}}return!0}}const Fo=[[2200,new et("#ff9438")],[3e3,new et("#ffbd7a")],[4200,new et("#ffe2c2")],[6500,new et("#dfe9ff")]];function Hy(n,e=new et){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Fo.length-1;i++){const[s,o]=Fo[i],[r,a]=Fo[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy(Fo[Fo.length-1][1])}function ma(n,e=new et){return n.color?e.set(n.color):Hy(n.temp,e)}const qi="#23262e";function Ut(){return new wi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function so(n,e){const t=new qf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function fn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Ba(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const Gy={ceiling(n,e){const t=n.y??e-.14;return{parts:[H(rt(.012,.012,e-t-.05,ee(qi),8),0,t+.05,0)],glow:[H(rt(.27,.27,.055,Ut(),40),0,t,0)],lights:[so(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new dt(new Di(.17,32,20),Ut());return i.position.set(0,t,0),{parts:[H(rt(.006,.006,e-t-.15,ee(qi),6),0,t+.15,0),H(rt(.04,.05,.05,ee(qi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[so(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>H(rt(.055,.045,.1,Ut(),20),s,t-.05,0));return{parts:[H(K(.95,.03,.05,ee(qi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[so(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=rt(.14,.19,.3,Ut(),32);return{parts:[H(rt(.15,.16,.025,ee(qi,{rough:.4,metal:.5})),0,0,0),H(rt(.011,.011,1.3,ee(qi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[H(e,0,1.28,0)],lights:[fn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[H(rt(.065,.075,.02,ee(qi,{rough:.4,metal:.5})),0,e,0),H(rt(.01,.01,.18,ee(qi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[H(rt(.085,.125,.17,Ut(),28),0,e+.18,0)],lights:[fn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(fn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[H(K(t,.022,.022,Ut(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=ee("#c9a25a",{rough:.28,metal:.85}),s=Ut(),o=[H(rt(.008,.008,e-t-.12,i,8),0,t+.12,0),H(rt(.07,.03,.06,i,20),0,e-.06,0),H(new dt(new Di(.075,24,16),i),0,t+.05,0),H(rt(.02,.05,.12,i,16),0,t-.1,0)],r=new dt(new _i(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(H(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,f=Math.cos(c)*.4,d=Math.sin(c)*.4,h=K(.4,.012,.012,i,{r:.004});h.geometry.translate(.2,0,0),h.rotation.y=-c,o.push(H(h,0,t+.03,0)),o.push(H(rt(.028,.02,.05,i,14),f,t+.03,d));const g=new dt(new Di(.038,16,12),s);g.scale.y=1.35,a.push(H(g,f,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,f=new dt(new Ou(.022),s);f.scale.y=1.8,a.push(H(f,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[fn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=ee("#b8925a",{rough:.35,metal:.75});return{parts:[H(K(.07,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[H(rt(.05,.05,.2,Ut(),24),0,e-.1,.2)],lights:[fn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),fn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(fn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[H(K(t,.045,.04,ee("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[H(K(t-.02,.014,.012,Ut(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=ee("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[H(K(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const f=-i/2+i/o*(c+.5);r.push(H(rt(.008,.008,.05,s,8),f,t-.085,0)),r.push(H(rt(.035,.04,.12,s,18),f,t-.2,0)),a.push(H(rt(.03,.03,.006,Ut(),18),f,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const f=-i/2+i/l*(c+.5),d=so((n.intensity??18)/l,t-.22);d.position.x=f,d.target.position.x=f,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(fn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[H(K(i,.02,.07,ee("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[H(K(i-.02,.008,.05,Ut(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(fn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[H(K(i,.1,.035,ee("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),H(K(i,.02,.16,ee("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[H(K(i-.04,.012,.012,Ut(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=ee("#2b2e33",{rough:.55,metal:.35});return{parts:[H(rt(.05,.06,.5,t,20),0,e,0),H(rt(.075,.075,.025,t,24),0,e+.58,0)],glow:[H(rt(.052,.052,.08,Ut(),20),0,e+.5,0)],lights:[fn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[H(rt(.065,.065,.012,ee("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[H(rt(.047,.047,.006,Ut(),24),0,t-.017,0)],lights:[so(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=ee("#b8925a",{rough:.3,metal:.8}),s=K(.02,.02,.14,i,{r:.006});return{parts:[H(K(.06,.08,.015,i,{r:.006}),0,e-.04,.11),H(s,0,e-.01,.18),H(K(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[H(K(t-.04,.006,.03,Ut(),{r:.002}),0,e-.021,.255)],lights:[fn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[H(K(.12,.07,.015,ee("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[H(K(.09,.012,.01,Ut(),{r:.003}),0,e-.026,.118)],lights:[fn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[H(rt(.075,.075,.012,ee("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[H(rt(.055,.055,.014,Ut(),24),0,e+.001,0)],lights:[fn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=ee("#1f2125",{rough:.5,metal:.4}),i=rt(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[H(K(.06,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.03,.1,t,{r:.006}),0,e+.02,.16),H(K(.17,.02,.17,t,{r:.004}),0,e-.3,.27),H(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>H(K(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[H(K(.13,.22,.13,Ut(),{r:.01}),0,e-.27,.27)],lights:[fn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=ee("#1d1f24",{rough:.5}),s=[H(rt(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=Ut(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,f=u===0?0:.17,d=Math.cos(c)*f,h=Math.sin(c)*f,g=t+.15-l;s.push(H(rt(.004,.004,e-g-.07,i,6),d,g+.07,h)),o.push(H(new dt(new Di(.075,24,16),r),d,g,h))}),{parts:s,glow:o,lights:[fn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new dt(new _i(i,.022,12,96),Ut());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(H(rt(.003,.003,e-t,ee("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[H(s,0,t,0)],lights:[fn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=ee("#2a2c30",{rough:.45,metal:.5}),i=new Ht;i.add(H(K(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(H(K(.2,.13,.01,Ut(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=so(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[H(K(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=ee("#eceef0",{rough:.35}),i=ee("#18191d",{rough:.6}),s=new dt(new _i(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new dt(new _i(.045,.008,8,40),Ut());return{parts:[H(K(.24,.36,.1,t,{r:.03}),0,e-.18,.16),H(K(.19,.3,.004,i,{r:.02}),0,e-.15,.211),H(s,.17,e-.06,.16),H(K(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[H(o,0,e+.02,.215)],lights:[fn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return $y(n);const e=ee(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=ee("#1b2633",{rough:.08,metal:.4}),i=ee("#141518",{rough:.8}),s=ee("#b9bdc3",{rough:.3,metal:.85}),o=[H(K(1.86,.5,4.6,e,{r:.16}),0,.2,0),H(K(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),H(K(1.5,.06,2,e,{r:.03}),0,1.11,-.3),H(K(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),H(K(1.66,.12,.04,ee("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),H(K(1.66,.06,.04,ee("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=rt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(H(c,l*.82,.34,u*1.45));const f=rt(.22,.22,.02,s,20);f.geometry.translate(0,-.01,0),f.rotation.z=Math.PI/2,o.push(H(f,l*.95,.34,u*1.45))}o.push(H(K(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=K(.02,.09,.14,Ut(),{r:.01}),a=K(1.2,.015,.02,Ut(),{r:.006});return{parts:o,glow:[H(r,-.935,.66,-1.5),H(a,0,.74,.7)],lights:[fn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=ee(n.color||"#d8cbb8",{rough:.95}),o=rt(.014,.014,t+.2,ee("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ht,f=8,d=t/2/f;for(let h=0;h<f;h++){const g=(h+.5)*d*-u;c.add(H(K(d*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(h%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[H(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=ee("#e6e4df",{rough:.5}),o=ee("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ht;l.userData.anim=!0;const u=[];for(let f=0;f<a;f++){const d=H(K(e,r-.008,.02,o,{r:.006}),0,t-.18-(f+1)*r,.2);u.push(d),l.add(d)}const c=H(K(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[H(K(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),H(K(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),H(K(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:f=>{const d=Math.round(a*(1-f));u.forEach((h,g)=>{h.visible=g<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[H(K(.085,.125,.012,ee("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[H(K(.032,.062,.014,Ut(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=ee("#3a3d44",{rough:.6});return{parts:[H(K(.075,.12,.012,ee("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),H(K(.03,.028,.004,t,{r:.003}),0,e+.014,.118),H(K(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[H(K(.012,.012,.006,Ut(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=ee("#9aa0a8",{rough:.35,metal:.7}),s=new Ht;for(let o=0;o<4;o++){const r=H(K(.62,.012,.13,ee("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ht;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[H(rt(.012,.012,e-t-.12,i,8),0,t+.12,0),H(rt(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[H(new dt(new Di(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ut()),0,t+.04,0)],lights:n.hasLight===!1?[]:[fn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=ee("#1c1e22",{rough:.55}),o=ee("#2c3036",{rough:.45,metal:.3}),r=(v,p,m,y,R)=>{const M=new dt(v,p);return M.position.set(m,y,R),M},a=(v,p,m,y=o)=>r(new _i(v,p,6,48),y,0,t,m),l=r(new Kn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=di;const u=v=>Array.from({length:8},(p,m)=>{const y=r(new Kn(.0025,.0025,i*2-.01,4),o,0,t,v);return y.rotation.z=m*Math.PI/8,y}),c=r(new Kn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const f=r(new Kn(.035,.035,.008,24),ee("#3a3e46",{rough:.4,metal:.4}),0,t,.06);f.rotation.x=Math.PI/2;const d=new Ht;for(let v=0;v<3;v++){const p=new Ht;p.add(H(K(.12,.075,.006,ee("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=v*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const h=v=>H(K(.022,t-e+.01,.035,s,{r:.008}),v,e+.02,0),g=v=>{const p=r(new Kn(.026,.026,.02,20),o,v,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[H(K(.38,.035,.2,s,{r:.016}),0,e,-.01),H(rt(.022,.022,.014,o,20),.12,e+.035,.05),h(-i-.014),h(i+.014),g(-i-.03),g(i+.03),l,c,f,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=ee(qi,{rough:.5,metal:.3}),t=new Ht;for(let i=0;i<3;i++){const s=new Ht;s.add(H(K(.16,.06,.01,ee("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[H(rt(.16,.18,.03,e,24),0,0,0),H(rt(.015,.015,.97,e,8),0,.03,0),H(rt(.07,.07,.12,e,20),0,1,0),H(new dt(new _i(.2,.008,6,40),e),0,1.05,.09),t],glow:[H(K(.02,.02,.01,Ut()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new wi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new zy;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[H(K(t+.03,t*.58,.04,ee("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[H(K(.3,.02,.18,ee("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),H(K(.06,.03,.03,ee("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[H(K(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[fn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[H(K(t,.065,.12,ee("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),H(K(t-.04,.045,.004,ee("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[H(K(.05,.008,.004,Ut(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=ee("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[H(rt(.11,.12,.02,t,20),0,0,0),H(rt(.012,.012,e-.1,t,8),0,.02,0)],H(K(.14,.2,.13,t,{r:.015}),0,e-.1,0),H(rt(.045,.045,.006,ee("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),H(rt(.018,.018,.006,ee("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[H(K(.012,.012,.004,Ut()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Ah(n,"#9cc8ff")},fridge(){const n=ee("#c5c9d0",{rough:.35,metal:.5}),e=ee("#70747c",{metal:.7,rough:.3});return{parts:[H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,ee("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[H(K(.06,.02,.006,Ut(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Ah(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[H(K(.07,.05,.025,ee("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[H(K(.012,.012,.004,Ut(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=ee("#2b3038",{rough:.35,metal:.6}),e=ee("#15171b",{rough:.8}),t=ee("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,B,S=.022,x=n)=>{const b=new X(0,P[0],P[1]),T=new X(0,B[0],B[1]),I=new dt(new Kn(S,S,b.distanceTo(T),12),x);return I.position.copy(b).add(T).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new X(0,1,0),T.clone().sub(b).normalize()),I},a=P=>{const B=[],S=new dt(new _i(i,.03,10,48),e),x=new dt(new _i(i-.035,.011,8,48),t);for(const T of[S,x])T.rotation.y=Math.PI/2,T.position.set(0,s,P),B.push(T);for(let T=0;T<8;T++){const I=new dt(new Kn(.003,.003,(i-.04)*2,4),t);I.rotation.x=T*Math.PI/8,I.position.set(0,s,P),B.push(I)}const b=new dt(new Kn(.03,.03,.1,16),t);return b.rotation.z=Math.PI/2,b.position.set(0,s,P),B.push(b),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],f=[.7,.46],d=new dt(new Kn(.075,.075,.07,24),ee("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const h=new dt(new Kn(.09,.09,.008,28),t);h.rotation.z=Math.PI/2,h.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);g.position.x=.07;const v=Math.atan2(f[1]-l[1],f[0]-l[0]),p=[(l[0]+f[0])/2,(l[1]+f[1])/2],m=[Math.sin(v)*.06,-Math.cos(v)*.06],y=new dt(new Yn(.09,.4,.085),ee("#1d2026",{rough:.45}));y.rotation.x=v,y.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const R=new dt(new Yn(.094,.16,.012),Ut());R.rotation.x=v,R.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=H(K(.15,.05,.26,e,{r:.02}),0,.93,-.28),A=new dt(new Kn(.014,.014,.62,12),e);return A.rotation.z=Math.PI/2,A.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,h,g,y,M,A,r(l,f,.03),r(l,u,.024),r(u,c,.022),r(f,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(f,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[H(K(e,e,e,ee("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[H(K(.03,.03,.006,Ut()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Ah(n,e){const o=ee("#eef0f2",{rough:.45}),r=ee("#b9bec7",{rough:.25,metal:.8}),a=ee("#2a2e36",{rough:.5}),l=new Ht,u=new wi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=H(new dt(new Nu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const h=H(K(.025,.1,.01,ee("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Ht;g.add(h),g.rotation.z=d*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const f=new dt(new _i(.17,.022,10,40),r);return f.position.set(0,.4,.6/2+.012),{parts:[H(K(.6,.85,.6,o,{r:.03}),0,0,0),H(K(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),H(rt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),f,l],glow:[c,H(K(.03,.012,.006,Ut(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Oo=null;function Vy(){if(Oo)return Oo;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Oo=new Is(n),Oo.userData.shared=!0,Oo}const Ch=new et,Rh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class Wy{constructor(e,t){this.cfg=e,this.id=e.id;const i=Gy[e.type](e,t);this.group=new Ht,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=ts.degToRad(e.rot||0),this.model=new Ht,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Ta(new sr({map:Vy(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Rh[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Rh[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new dt(new Yn(s,o,r),new fi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new et("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,ma(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=ky(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Ch.set("#5b6b93")),s.color.copy(Ch.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function $y(n){const e=ee(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=ee("#141c26",{rough:.06,metal:.45}),i=ee("#121316",{rough:.85}),s=ee("#2a2c31",{rough:.6}),o=ee("#c3c7cd",{rough:.28,metal:.85}),r=[H(K(1.96,.2,4.7,s,{r:.06}),0,.26,0),H(K(1.94,.62,4.74,e,{r:.12}),0,.42,0),H(K(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),H(K(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),H(K(1.86,.05,1.55,e,{r:.03}),0,1,1.55),H(K(1.86,.08,.05,ee("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),H(K(1.3,.22,.04,i,{r:.03}),0,.6,2.37),H(K(1.8,.07,.04,ee("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(H(K(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(H(K(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const f=rt(.4,.4,.28,i,30);f.geometry.translate(0,-.14,0),f.rotation.z=Math.PI/2,r.push(H(f,u*.86,.4,c*1.5));const d=rt(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(H(d,u*1.01,.4,c*1.5)),r.push(H(K(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=K(.02,.09,.14,Ut(),{r:.01}),l=K(1.4,.015,.02,Ut(),{r:.006});return{parts:r,glow:[H(a,-.985,.9,-1.6),H(l,0,1.04,.85)],lights:[fn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Ph=new bi,Zr=new X;class rp extends tg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Gt(e,3)),this.setAttribute("uv",new Gt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Kc(t,6,1);return this.setAttribute("instanceStart",new Fi(i,3,0)),this.setAttribute("instanceEnd",new Fi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Kc(t,6,1);return this.setAttribute("instanceColorStart",new Fi(i,3,0)),this.setAttribute("instanceColorEnd",new Fi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new $m(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ph.setFromBufferAttribute(t),this.boundingBox.union(Ph))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Zr.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Zr)),Zr.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Zr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}We.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new at},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:Ps.merge([We.common,We.fog,We.line]),vertexShader:`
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
		`};class ap extends xn{constructor(e){super({type:"LineMaterial",uniforms:Ps.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Fl=new en,Lh=new X,Dh=new X,An=new en,Cn=new en,Ci=new en,Ol=new X,kl=new sn,Rn=new cg,Ih=new X,Jr=new bi,jr=new lr,Ri=new en;let Ii,Es;function Uh(n,e,t){return Ri.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ri.multiplyScalar(1/Ri.w),Ri.x=Es/t.width,Ri.y=Es/t.height,Ri.applyMatrix4(n.projectionMatrixInverse),Ri.multiplyScalar(1/Ri.w),Math.abs(Math.max(Ri.x,Ri.y))}function Xy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Rn.start.fromBufferAttribute(s,a),Rn.end.fromBufferAttribute(o,a),Rn.applyMatrix4(t);const u=new X,c=new X;Ii.distanceSqToSegment(Rn.start,Rn.end,c,u),c.distanceTo(u)<Es*.5&&e.push({point:c,pointOnLine:u,distance:Ii.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function qy(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),f=-e.near;Ii.at(1,Ci),Ci.w=1,Ci.applyMatrix4(e.matrixWorldInverse),Ci.applyMatrix4(i),Ci.multiplyScalar(1/Ci.w),Ci.x*=o.x/2,Ci.y*=o.y/2,Ci.z=0,Ol.copy(Ci),kl.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,h=c;d<h;d++){if(An.fromBufferAttribute(l,d),Cn.fromBufferAttribute(u,d),An.w=1,Cn.w=1,An.applyMatrix4(kl),Cn.applyMatrix4(kl),An.z>f&&Cn.z>f)continue;if(An.z>f){const R=An.z-Cn.z,M=(An.z-f)/R;An.lerp(Cn,M)}else if(Cn.z>f){const R=Cn.z-An.z,M=(Cn.z-f)/R;Cn.lerp(An,M)}An.applyMatrix4(i),Cn.applyMatrix4(i),An.multiplyScalar(1/An.w),Cn.multiplyScalar(1/Cn.w),An.x*=o.x/2,An.y*=o.y/2,Cn.x*=o.x/2,Cn.y*=o.y/2,Rn.start.copy(An),Rn.start.z=0,Rn.end.copy(Cn),Rn.end.z=0;const v=Rn.closestPointToPointParameter(Ol,!0);Rn.at(v,Ih);const p=ts.lerp(An.z,Cn.z,v),m=p>=-1&&p<=1,y=Ol.distanceTo(Ih)<Es*.5;if(m&&y){Rn.start.fromBufferAttribute(l,d),Rn.end.fromBufferAttribute(u,d),Rn.start.applyMatrix4(r),Rn.end.applyMatrix4(r);const R=new X,M=new X;Ii.distanceSqToSegment(Rn.start,Rn.end,M,R),t.push({point:M,pointOnLine:R,distance:Ii.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Nh extends dt{constructor(e=new rp,t=new ap({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)Lh.fromBufferAttribute(t,r),Dh.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Lh.distanceTo(Dh);const o=new Kc(s,2,1);return e.setAttribute("instanceDistanceStart",new Fi(o,1,0)),e.setAttribute("instanceDistanceEnd",new Fi(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ii=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Es=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),jr.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Es*.5;else{const f=Math.max(s.near,jr.distanceToPoint(Ii.origin));u=Uh(s,f,l.resolution)}if(jr.radius+=u,Ii.intersectsSphere(jr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Jr.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Es*.5;else{const f=Math.max(s.near,Jr.distanceToPoint(Ii.origin));c=Uh(s,f,l.resolution)}Jr.expandByScalar(c),Ii.intersectsBox(Jr)!==!1&&(i?Xy(this,t):qy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Fl),this.material.uniforms.resolution.value.set(Fl.z,Fl.w))}}const Xn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Bl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},Yy={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},lp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Qr=72,Ky=2.5,Fh=.02;class Zy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ht,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=lp[e.wall];const t=new Ht;t.position.z=.1+.105;const i=ee("#f3f4f6",{rough:.35});this.led=new wi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=K(.8,.012,.075,ee("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ht,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Is(this.canvas),this.tex.colorSpace=vn;const s=ee("#fbfbfc",{rough:.18}),o=ee("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(H(K(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new dt(new zi(.1,.0375),new fi({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(H(K(.94,.29,.21,i,{r:.05}),0,-.145,0),H(K(.9,.2,.012,s,{r:.006}),0,-.075,.104),H(K(.82,.03,.09,ee("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),H(K(.94,.006,.012,ee("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,H(K(.115,.05,.004,ee("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),H(this.screen,.3,.005,.1135),H(K(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Ba(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new rp;if(l.setPositions(new Float32Array(Qr*6)),l.setColors(new Float32Array(Qr*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(pd),this.flowCol.setUsage(pd),this.flow=new Nh(l,new ap({linewidth:2.4,vertexColors:!0,blending:_a,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Fh-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ht;c.rotation.y=u*Math.PI/2;const f=new Nh(l,this.flow.material);f.frustumCulled=!1,f.position.copy(this.flow.position),f.visible=!1,f.userData.anim=!0,c.add(f),this.group.add(c),this.flows.push(f)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Fh-(e.y+this.flow.position.y),this.seeds=Array.from({length:Qr},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new dt(new Yn(1.2,.6,.6),new fi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new et(Xn.cool),this.goalColor=this.color.clone(),this.speed=Bl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=ee("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(H(K(.64,.035,.64,s,{r:.012}),0,-.035,0),H(K(.38,.004,.38,o,{r:.004}),0,-.038,0),H(this.screen,.2,-.039,.2),H(K(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=K(.46,.006,.05,r,{r:.004}),u=new Ht;u.rotation.y=a*Math.PI/2,u.add(H(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(H(K(1.2,.02,.16,s,{r:.006}),0,-.02,0),H(K(1.12,.004,.1,r,{r:.002}),0,-.022,0),H(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(H(K(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(H(K(.52,1.76,.3,i,{r:.05}),0,0,0),H(K(.48,1.3,.012,s,{r:.01}),0,.08,.15),H(K(.42,.2,.012,r,{r:.01}),0,1.42,.152),H(this.screen,0,1.2,.158),H(K(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new et(Xn[e.mode]||Xn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Xn[e.mode]||Xn.cool),this.speed=Bl[e.fan]??Bl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:Yy[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=ts.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=ts.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,f,d,h)=>{const g=Ky*f,v=.36+.5*f,p=Math.sin(this.clock*1.6+c.wobble+f*5)*.035*f,m=-s*g-.35*f*f,y=Math.max(0,this.floorY-m);d[h]=c.u*(v+y*.5)+p,d[h+1]=m+y,d[h+2]=o*g+y*.6};for(let c=0;c<Qr;c++){const f=this.seeds[c],d=(f.phase+this.clock*this.speed*f.speed)%1,h=Math.max(0,d-.085);u(f,d,e.array,c*6),u(f,h,e.array,c*6+3);const g=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*g,t.array[c*6+1]=a*g,t.array[c*6+2]=l*g,t.array[c*6+3]=r*g*.1,t.array[c*6+4]=a*g*.1,t.array[c*6+5]=l*g*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class Jy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ht,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=lp[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Is(this.canvas),this.tex.colorSpace=vn;const t=new Ht;t.position.z=.11,this.led=new wi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(H(K(.11,.14,.022,ee("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),H(new dt(new zi(.084,.105),new fi({map:this.tex,toneMapped:!1})),0,.008,.0125),H(K(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Ba(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new dt(new Yn(.45,.45,.4),new fi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new et(Xn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new et(Xn[e.mode]||Xn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Xn[e.mode]||Xn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const jy=n=>n.type==="thermostat"?new Jy(n):new Zy(n),Ca=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Fn=.04,Qy=1/0,eM=.45,Oh=.6;function kh(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let f=0;f<=i&&f<e;f++)c+=o[u+f];for(let f=0;f<e;f++)r[u+f]=c/s,f+i+1<e&&(c+=o[u+f+i+1]),f-i>=0&&(c-=o[u+f-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const Bh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function tM(n,e,t){const i=new Ht,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Fn)),c=Math.max(1,Math.ceil((l-r)/Fn)),f=n.roomParts.filter(A=>A.level===t.id),d=[...new Set(f.map(A=>A.id))],h=new Int16Array(u*c).fill(-1);for(const A of f){const P=d.indexOf(A.id),B=Math.max(0,Math.floor((A.x-o)/Fn)),S=Math.min(u,Math.ceil((A.x+A.w-o)/Fn)),x=Math.max(0,Math.floor((A.z-r)/Fn)),b=Math.min(c,Math.ceil((A.z+A.d-r)/Fn));for(let T=x;T<b;T++)h.fill(P,T*u+B,T*u+S)}const g=new Set(e.flatMap(A=>A.members)),v=n.lights.filter(A=>A.level===t.id&&!A.plate&&(g.has(A.id)||!A.dumb&&!A.device));if(!v.length)return{group:i,meshes:s};const p=v.map(A=>d.indexOf(A.room)),m=d.map((A,P)=>v.map((B,S)=>S).filter(B=>p[B]===P)),y=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let A=0;A<c;A++){const P=r+(A+.5)*Fn;for(let B=0;B<u;B++){const S=h[A*u+B];if(S<0)continue;const x=o+(B+.5)*Fn;let b=1/0,T=-1;for(const I of m[S]){const F=x-v[I].pos[0],O=P-v[I].pos[1],D=F*F+O*O;D<b&&(b=D,T=I)}y[A*u+B]=T,R[A*u+B]=Math.sqrt(b)}}const M=Math.max(1,Math.round(eM/Fn));return e.forEach((A,P)=>{const B=new Set(v.map((Y,J)=>A.members.includes(Y.id)?J:-1).filter(Y=>Y>=0));if(!B.size)return;const S=new Set([...B].map(Y=>d.indexOf(v[Y].room)));let x=0;const b=[...B];for(let Y=0;Y<b.length;Y++)for(let J=Y+1;J<b.length;J++)x=Math.max(x,Math.hypot(v[b[Y]].pos[0]-v[b[J]].pos[0],v[b[Y]].pos[1]-v[b[J]].pos[1]));const T=Math.max(Oh+.3,Math.min(Qy,1.05*x/2)),I=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)B.has(y[Y])&&R[Y]<T&&S.has(h[Y])&&(I[Y]=1);for(const Y of B){const[J,ye]=v[Y].pos,Qe=Math.ceil(Oh/Fn),Fe=Math.round((J-o)/Fn),yt=Math.round((ye-r)/Fn);for(let $t=Math.max(0,yt-Qe);$t<Math.min(c,yt+Qe+1);$t++)for(let ft=Math.max(0,Fe-Qe);ft<Math.min(u,Fe+Qe+1);ft++)(ft-Fe)**2+($t-yt)**2<=Qe*Qe&&S.has(h[$t*u+ft])&&(I[$t*u+ft]=1)}const F=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)S.has(h[Y])&&(F[Y]=1);const O=kh(I,u,c,M),D=kh(F,u,c,M),k=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)k[Y]=F[Y]&&D[Y]>.001?O[Y]/D[Y]:0;const E=document.createElement("canvas");E.width=u,E.height=c;const U=E.getContext("2d"),N=U.createImageData(u,c),$=new et(A.color||Ca[P%Ca.length]),[z,se,ae]=[$.r*255,$.g*255,$.b*255];for(let Y=0;Y<u*c;Y++){const J=k[Y],ye=Bh(.4,.5,J),Qe=ye*(1-Bh(.5,.62,J)),Fe=ye*.32+Qe*.68;N.data[Y*4]=z,N.data[Y*4+1]=se,N.data[Y*4+2]=ae,N.data[Y*4+3]=Math.round(Fe*255)}U.putImageData(N,0,0);const Ee=new Is(E);Ee.colorSpace=vn;const Ae=new dt(new zi(u*Fn,c*Fn),new fi({map:Ee,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ae.rotation.x=-Math.PI/2,Ae.position.set(o+u*Fn/2,.008+(e.length-P)*.002,r+c*Fn/2),Ae.renderOrder=2+e.length-P;const qe=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)qe[Y]=k[Y]>.45?1:0;Ae.userData={kind:"zone",id:A.id,level:0,goal:0,mask:qe,W:u,H:c},i.add(Ae),s.set(A.id,Ae)}),{group:i,meshes:s}}const nM=4;function iM(){const n=new wi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new dt(new Uu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new dt(new Di(.12,20,14),n);t.position.y=1.08+.12;const i=new Ht;i.add(e,t);const s=new dt(new ku(.22,.3,40),new fi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:di}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ht;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function sM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(f=>u>=f.x&&u<=f.x+f.w&&c>=f.z&&c<=f.z+f.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=iM();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,f=s(c.room);if(u.inBed){const p=i.filter(m=>r(f,m.pos[0],m.pos[1])).sort((m,y)=>Math.hypot(m.pos[0]-c.pos[0],m.pos[1]-c.pos[1])-Math.hypot(y.pos[0]-c.pos[0],y.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ts.degToRad(p.rot||0),!0}l.lying=!1;const d=ts.degToRad(c.rot||0);let h,g;if(Number.isFinite(u.distance)&&u.distance>0)h=c.pos[0]+Math.sin(d)*u.distance,g=c.pos[1]+Math.cos(d)*u.distance;else{const p=f[0];h=p?p.x+p.w/2:c.pos[0],g=p?p.z+p.d/2:c.pos[1]}let v=null;for(const p of f){const m=Math.min(Math.max(h,p.x+.3),p.x+p.w-.3),y=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),R=Math.hypot(m-h,y-g);(!v||R<v.d)&&(v={d:R,cx:m,cz:y})}return v&&(h=v.cx,g=v.cz),l.target.set(h,0,g),l.yaw=Math.atan2(c.pos[0]-h,c.pos[1]-g),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const f=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=f?1:0,f&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const f=1-Math.exp(-l*nM);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*f,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const cp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],oM=n=>cp.some(e=>n[e]),rM=n=>n.userData?.live===!0;function up(n){return!rM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function aM(n){return up(n)?["bake",n.type,...cp.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function zl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let h=d.parent;h;h=h.parent)if(h===n||e(h))return h;return n},s=(d,h)=>{for(let g=d;g&&g!==h;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new sn;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const h=i(d);if(!s(d,h))continue;const g=d.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const v=g.index?g.toNonIndexed():g.clone();l.push(v),v.attributes.normal||v.computeVertexNormals(),u.copy(h.matrixWorld).invert().multiply(d.matrixWorld),v.applyMatrix4(u);const p=u.determinant()<0,m=v.attributes.position.count,y=[].concat(d.material),R=Array.isArray(d.material)&&v.groups.length?v.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const A of R){const P=y[A.materialIndex];if(!P)continue;const B=Math.min(A.count,m-A.start);if(B<=0)continue;const S=`${aM(P)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(h)||r.set(h,new Map);const x=r.get(h);x.has(S)||x.set(S,{mat:P,bake:up(P),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(S).parts.push({g:v,start:A.start,count:B,color:P.color,vc:P.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],f=[];for(const[d,h]of r)for(const g of h.values()){const v=g.parts.reduce((x,b)=>x+b.count,0),p=oM(g.mat),m=new Float32Array(v*3),y=new Float32Array(v*3),R=p?new Float32Array(v*2):null,M=g.bake?new Float32Array(v*3):null;let A=0;for(const x of g.parts){const b=x.g.attributes.position,T=x.g.attributes.normal,I=x.g.attributes.uv,F=x.g.attributes.color;for(let O=0;O<x.count;O++){let D=x.start+O;if(x.flip){const E=O%3;E&&(D+=E===1?1:-1)}const k=A+O;if(m[k*3]=b.getX(D),m[k*3+1]=b.getY(D),m[k*3+2]=b.getZ(D),y[k*3]=T.getX(D),y[k*3+1]=T.getY(D),y[k*3+2]=T.getZ(D),R&&(R[k*2]=I?I.getX(D):0,R[k*2+1]=I?I.getY(D):0),M){let E=x.color.r,U=x.color.g,N=x.color.b;x.vc&&F&&(E*=F.getX(D),U*=F.getY(D),N*=F.getZ(D)),M[k*3]=E,M[k*3+1]=U,M[k*3+2]=N}}A+=x.count}const P=new pn;P.setAttribute("position",new Qn(m,3)),P.setAttribute("normal",new Qn(y,3)),R&&P.setAttribute("uv",new Qn(R,2)),M&&P.setAttribute("color",new Qn(M,3)),P.computeBoundingSphere(),P.computeBoundingBox(),f.push(P);let B=g.mat;g.bake&&(B=g.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),f.push(B));const S=new dt(P,B);S.castShadow=g.cast,S.receiveShadow=g.recv,S.renderOrder=g.order,S.layers.mask=g.layers,S.userData.batched=!0,g.mat.colorWrite===!1&&(S.userData.blocker=!0),S.matrixAutoUpdate=!1,d.add(S),c.push(S)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of f)d.dispose();c.length=0}}}const Hl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,lM=`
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
}`,cM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,uM=`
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
}`,ea=(n,e,t={})=>new Dn(Math.max(1,n),Math.max(1,e),{type:Bn,minFilter:_n,magFilter:_n,depthBuffer:!1,...t});class dM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=ea(4,4,{depthBuffer:!0,samples:o}),this.sceneB=ea(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:ea(4,4),b:ea(4,4)})),this.down=new xn({uniforms:{tex:{value:null},texel:{value:new at},threshold:{value:i},knee:{value:s}},vertexShader:Hl,fragmentShader:lM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new xn({uniforms:{tex:{value:null},dir:{value:new at}},vertexShader:Hl,fragmentShader:cM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new xn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Hl,fragmentShader:uM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Va(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],f=u===0?this.scene:this.levels[u-1].a;o.tex.value=f.texture,o.texel.value.set(1/f.width,1/f.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Qc=null;const eu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},zh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function hM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(zh,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+zh.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function fM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Qc)return;Qc={lightCull:n,oneTapLampShadows:e};const t=Rt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=hM(i,r,a,l);u?(i=u,eu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,eu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const pM=()=>Qc,tu="house3d.quality",mM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function gM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function vM(){try{const n=localStorage.getItem(tu);return n==="low"||n==="high"?n:null}catch{return null}}function _M(n){try{n==="low"||n==="high"?localStorage.setItem(tu,n):localStorage.removeItem(tu)}catch{}}function xM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&_M(n==="auto"?null:n);const e=gM(),t=vM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:mM.test(e)||i,source:"auto",gpu:e}}const Ts=xM();console.info(`[house3d] quality: ${Ts.low?"low":"high"} (${Ts.source}; GPU: ${Ts.gpu||"unknown"})`);const dp="house3d:layout",Gu="house3d.gfx",hp=n=>{try{return localStorage.getItem(n)}catch{return null}},Vu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function fp(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=hp(dp);return e==="split"||e==="stack"?e:null}function yM(n){Vu(dp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const pp={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},mp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},MM=Ts.low?{...pp}:{...mp},Hh={low:{...pp},full:{...mp}};function Wu(){try{return JSON.parse(hp(Gu)||"{}")||{}}catch{return{}}}const oi=()=>({...MM,...Wu()});function Gh(n){return Vu(Gu,JSON.stringify({...Wu(),...n})),oi()}function SM(){return Vu(Gu,null),oi()}const bM=()=>Object.keys(Wu()).length>0;function nu(){document.documentElement.classList.toggle("lowpower",!!oi().flatUI)}const wM="#0a0e1a",Wn=ts.degToRad,ta=ts.clamp,EM=6,TM=89,AM=.3,CM=1.2,na=1,RM=.35;function gp(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},level:u,background:c=wM,renderer:f=null,graphics:d=null}){const h={...oi(),...d};fM({lightCull:!!h.lightCull,oneTapLampShadows:!!h.fastShaders});const g=pM(),v=f||new ay({canvas:n,antialias:h.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(L,q,te={})=>n.addEventListener(L,q,{...te,signal:p.signal});v.setPixelRatio(Math.min(window.devicePixelRatio||1,h.pixelRatio)),v.toneMapping=Na,v.toneMappingExposure=1.05,v.shadowMap.enabled=!0,v.shadowMap.type=$o,v.shadowMap.autoUpdate=!1;const y=new Im;y.background=new et(c);const R=new Jn(24,1,.5,120),{minX:M,minZ:A,maxX:P,maxZ:B}=e.bounds,S=new X((M+P)/2,0,(A+B)/2),x=Math.max(P-M,B-A),b=new Map(e.levels.map(L=>[L.id,L]));let T=b.get(u)||e.levels[0];const I=e.camera.azimuth,F=e.camera.elevation,O=[];let D=null,k=3,E=!1;const U=new Map,N=new Map;let $=null;const z=.15;for(const L of e.levels){const q=new Ht;q.position.y=L.elevation;const te=Ay(e,L),de=Py(e.furniture.filter(Me=>Me.level===L.id));q.add(te.group,de),y.add(q),U.set(L.id,{group:q,house:te}),h.batch&&(O.push(zl(te.group,{isScope:Me=>Me.parent===te.group&&Me.isGroup})),O.push(zl(de)))}const se=O.flatMap(L=>L.made.filter(q=>q.userData.blocker));for(const L of se)L.visible=!1;const ae=new Map,Ee=sM(e,L=>U.get(L)?.group),Ae=[],qe=[];for(const L of e.lights){const q=new Wy(L,b.get(L.level).wallHeight);ae.set(L.id,q),U.get(L.level).group.add(q.group);for(const te of q.lights)te.userData.canShadow&&(te.shadow.autoUpdate=!1,Ae.push(te.shadow),qe.push(te))}const Y=[...ae.values()].filter(L=>L.movie),J={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},ye=Math.max(1,Math.min(8,v.capabilities.maxTextures-7)),Qe=()=>h.lampShadows?Math.max(0,Math.min(ye,h.lampShadowCap??ye)):0,Fe=L=>L.lights.some(q=>q.intensity>0);function yt(L){if(h.shadowMix!==!1)return null;if(D?.castShadow)return"SpotLight";for(const q of L){const te=q.lights.find(de=>de.userData.canShadow);if(te)return te.type}return null}const $t=(L,q)=>L.lights.some(te=>te.userData.canShadow&&(!q||te.type===q));let ft=null;const Dt=(L,q)=>L.lights.find(te=>te.userData.canShadow&&(!q||te.type===q))?.type;function Wt(L=!1){const q=[...ae.values()].filter(Te=>Te.cfg.level===T.id).sort((Te,$e)=>(h.lightBudget?Fe($e)-Fe(Te):0)||(J[Te.cfg.type]??9)-(J[$e.cfg.type]??9)),te=yt(q);if(L&&ft&&ft.level===T.id&&ft.only===te){const Te={...ft.counts},$e=new Set,tt=new Set,Ct=Yt=>{const Ei=Dt(Yt,te);Ei&&Te[Ei]>0&&!$e.has(Yt)&&($e.add(Yt),Te[Ei]--,tt.add(Yt.cfg.room))};for(const Yt of q)tt.has(Yt.cfg.room)||Ct(Yt);for(const Yt of q)Ct(Yt);for(const Yt of ae.values()){const Ei=$e.has(Yt);for(const Ja of Yt.lights)Ja.userData.canShadow&&(Ja.castShadow=Ei&&(!te||Ja.type===te))}return}const de=[],Me=new Set;for(const Te of q){if(de.length>=Qe())break;$t(Te,te)&&!Me.has(Te.cfg.room)&&(de.push(Te),Me.add(Te.cfg.room))}for(const Te of q){if(de.length>=Qe())break;$t(Te,te)&&!de.includes(Te)&&de.push(Te)}for(const Te of ae.values()){const $e=de.includes(Te);for(const tt of Te.lights)tt.userData.canShadow&&(tt.castShadow=$e&&(!te||tt.type===te))}const Ke={PointLight:0,SpotLight:0};for(const Te of de){const $e=Dt(Te,te);$e in Ke&&Ke[$e]++}ft={level:T.id,only:te,counts:Ke}}const ct=new Map;for(const L of e.acs){const q=jy(L);ct.set(L.id,q),U.get(L.level).group.add(q.group)}if(h.batch){const L=q=>q.userData?.anim===!0;for(const q of[...ae.values(),...ct.values()])O.push(zl(q.group,{isScope:L}))}let Ot=[];function on(){for(const[L,{group:q}]of U)q.visible=b.get(L).elevation<=T.elevation;for(const L of[...ae.values(),...ct.values()])L.group.visible=L.cfg.level===T.id;Ot=[...[...ae.values()].filter(L=>L.group.visible).map(L=>L.hit),...[...ct.values()].filter(L=>L.group.visible).map(L=>L.hit),...U.get(T.id).house.floors],Wt(),kt.target.position.set(S.x,T.elevation,S.z),$?.(),k=3}function Mn(L){const q=Wn(I),te=Math.sin(q)*3.2+1.5,de=Math.cos(q)*3.2-1.5,Me=Wn(L-I),Ke=Math.cos(Me),Te=Math.sin(Me);kt.position.set(S.x+te*Ke+de*Te,T.elevation+10,S.z+de*Ke-te*Te)}const qt=new Jm(9348863,724503,.42);y.add(qt);const kt=new zd(11124991,.6);kt.castShadow=!1,kt.shadow.mapSize.set(2048,2048);const Z=kt.shadow.camera;Z.left=Z.bottom=-x*.85,Z.right=Z.top=x*.85,Z.near=1,Z.far=30,on(),kt.shadow.bias=-8e-4,kt.shadow.normalBias=.04,kt.shadow.radius=4,y.add(kt,kt.target);const un=Wn(e.north||0),Lt=new X(Math.sin(un),0,-Math.cos(un)),W=new X(Math.cos(un),0,Math.sin(un)),w=new zd(16771010,0);w.castShadow=!0,D=w,w.shadow.mapSize.setScalar(h.sunDetail),Object.assign(w.shadow.camera,{left:-x*.85,bottom:-x*.85,right:x*.85,top:x*.85,near:1,far:40}),w.shadow.bias=-8e-4,w.shadow.normalBias=.04,w.shadow.radius=3,y.add(w,w.target);const ne=new Map;for(const L of e.openings){if(L.type!=="window")continue;const q=L.from[1]===L.to[1],te=Math.abs(q?L.to[0]-L.from[0]:L.to[1]-L.from[1]),de=[(L.from[0]+L.to[0])/2,(L.from[1]+L.to[1])/2],Me=(Ke,Te)=>e.roomParts.find($e=>$e.level===L.level&&Ke>$e.x&&Ke<$e.x+$e.w&&Te>$e.z&&Te<$e.z+$e.d);for(const Ke of[1,-1]){const Te=q?0:Ke,$e=q?Ke:0,tt=Me(de[0]-Te*.15,de[1]-$e*.15);!tt||Me(de[0]+Te*.15,de[1]+$e*.15)||(ne.has(tt.id)||ne.set(tt.id,[]),ne.get(tt.id).push({nx:Te,nz:$e,area:te*Math.max(.3,(L.head??2.1)-(L.sill??.85)),level:L.level,mid:de,len:te,sill:L.sill??.85,head:L.head??2.1}))}}const ue=[];for(const[L,q]of ne){const te=e.roomParts.filter(Ct=>Ct.id===L),de=Math.min(...te.map(Ct=>Ct.x)),Me=Math.max(...te.map(Ct=>Ct.x+Ct.w)),Ke=Math.min(...te.map(Ct=>Ct.z)),Te=Math.max(...te.map(Ct=>Ct.z+Ct.d)),$e=b.get(te[0].level),tt=new Ba(16773596,0,Math.max(Me-de,Te-Ke)*1.3,1.4);tt.position.set((de+Me)/2,$e.elevation+$e.wallHeight*.75,(Ke+Te)/2),y.add(tt),ue.push({light:tt,wins:q,level:$e.id})}const he=[];for(const L of ne.values())for(const q of L){const te=b.get(q.level),de=te.elevation+(q.sill+q.head)/2,Me=new qf(14674687,0,7,1.05,1,1.6);Me.position.set(q.mid[0]+q.nx*.25,de,q.mid[1]+q.nz*.25),Me.target.position.set(q.mid[0]-q.nx*2.4,te.elevation,q.mid[1]-q.nz*2.4),Me.castShadow=!1,Me.visible=h.windowLight,y.add(Me,Me.target),he.push({beam:Me,w:q,level:te.id})}const Ce=(L,q=null)=>{const te=document.createElement("canvas");te.width=te.height=128;const de=te.getContext("2d");if(q)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=L,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(q,64,68);else{const Ke=de.createRadialGradient(64,64,0,64,64,64);Ke.addColorStop(0,L),Ke.addColorStop(.25,L),Ke.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Ke,de.fillRect(0,0,128,128)}const Me=new Is(te);return Me.colorSpace=vn,Me},ke=new Ta(new sr({map:Ce("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));ke.scale.setScalar(x*.16),ke.visible=!1,y.add(ke);const fe=new Ta(new sr({map:Ce("#ff6b5a","N"),transparent:!0,depthWrite:!1}));fe.scale.setScalar(.9),y.add(fe);let pe=null;function ze(){const L=new X(S.x,T.elevation,S.z);fe.position.copy(L).addScaledVector(Lt,x*.5+.45).setY(T.elevation+.35);const q=pe?Wn(pe.elevation):-1,te=Math.max(0,Math.sin(q)),de=Math.min(1,Math.max(0,pe?pe.elevation/25:0)),Me=pe?Wn(pe.azimuth):0,Ke=Lt.clone().multiplyScalar(Math.cos(Me)).addScaledVector(W,Math.sin(Me)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();w.position.copy(L).addScaledVector(Ke,18),w.target.position.copy(L),w.intensity=te>0?.6+2.6*de:0;for(const Te of ue){let $e=0,tt=0;for(const Ct of Te.wins)$e+=Ct.area,tt+=Ct.area*Math.max(0,Ct.nx*Ke.x+Ct.nz*Ke.z);Te.light.intensity=te>0&&Te.level===T.id?de*(.2*$e+.8*tt):0,Te.light.color.set("#dfe9ff").lerp(new et("#ffe2b8"),Math.min(1,tt/Math.max($e,.01)))}w.color.set("#ff9a52").lerp(new et("#fff3dc"),de),kt.intensity=.6*(1-de),qt.intensity=.42+.3*de;for(const{beam:Te,w:$e,level:tt}of he){const Ct=Math.max(0,$e.nx*Ke.x+$e.nz*Ke.z)*Math.cos(q);Te.intensity=te>0&&tt===T.id?de*$e.area*(2.2+9*Ct):0,Te.color.set("#dfeaff").lerp(new et("#ffd7a0"),Math.min(1,Ct*1.5))}for(const Te of U.values()){const $e=Te.house.glass;$e&&($e.emissive.set("#3d5fae").lerp(new et("#e6f0ff"),de),$e.emissiveIntensity=.5+1.1*de,$e.opacity=.22+.25*de)}qt.color.set("#8ea6ff").lerp(new et("#bcd4ff"),de),ke.visible=te>0,ke.position.copy(L).addScaledVector(Ke,x*1.15),ke.material.color.set("#ffb36b").lerp(new et("#ffffff"),de)}ze(),$=ze;let Ze=null,be=null;function Be(){if(be){for(const L of be.passes)L.dispose?.();be.dispose(),Ze?.dispose(),be=null,Ze=null}}function nt(){be||(Ze=new Dn(4,4,{type:Bn,samples:4}),be=new fy(v,Ze),be.addPass(new py(y,R)),be.addPass(new mo(new at(4,4),.34,.5,1)),be.addPass(new gy),be.setPixelRatio(v.getPixelRatio()),gt&&wt&&be.setSize(gt,wt))}let je=null;const pt=new at;function j(){je||(je=new dM(v,{samples:h.glowSamples??0}),v.getDrawingBufferSize(pt),je.setSize(pt.x,pt.y))}const He={PointLight:3,SpotLight:2},me=4,Ge=12,Ve={PointLight:0,SpotLight:0},xe=new Set(he.map(L=>L.beam));let st=null,it=!1,Bt="",Nt="",In=0;const zn=900,ns=L=>{for(let q=L.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function Mo(){if(st||(st=[],y.traverse(L=>{(L.isPointLight||L.isSpotLight)&&st.push(L)})),!h.lightBudget){if(it){for(const L of st)L.visible=xe.has(L)?h.windowLight:!0;it=!1}return}if(it=!0,h.shadowMix===!1&&D){const L=!!h.sunShadows&&D.intensity>0;D.castShadow!==L&&(D.castShadow=L,v.shadowMap.needsUpdate=!0)}if(h.lampShadows){const L=[...ae.values()].filter(q=>q.cfg.level===T.id&&Fe(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!D?.castShadow}`;if(L!==Bt&&L!==Nt&&(Nt=L,In=performance.now(),jt(2)),L!==Bt&&L===Nt&&performance.now()-In<zn)jt(2);else if(L!==Bt){Bt=L;const q=new Map(qe.map(de=>[de,de.castShadow]));Wt(!0);let te=!1;for(const[de,Me]of q)de.castShadow!==Me&&(de.shadow.needsUpdate=!0,te=!0);te&&(v.shadowMap.needsUpdate=!0)}}for(const L of["PointLight","SpotLight"]){const q=[],te=[];for(const Me of st)if(Me.type===L){if(xe.has(Me)&&!h.windowLight){Me.visible=!1;continue}ns(Me)&&(Me.intensity>0||Me.castShadow?q:te).push(Me)}q.length>Ve[L]&&(Ve[L]=Math.min(Ge,Math.max(He[L],Math.ceil(q.length/me)*me))),Ve[L]=Math.max(Ve[L],He[L]),q.sort((Me,Ke)=>Ke.castShadow-Me.castShadow||Ke.intensity-Me.intensity);let de=Ve[L];for(const Me of q)Me.visible=de>0,de--;for(const Me of te)Me.visible=de>0,de--}}let ti=null,Hn=[];const G={calls:0,tris:0},re=v.getContext();let ge=0,Re=0,Ie=null;function Ue(){y.traverse(L=>{L.isLight&&L.shadow?.map&&(L.shadow.map.dispose(),L.shadow.map=null,L.shadow.needsUpdate=!0)}),v.shadowMap.needsUpdate=!0,k=3}function Pe(L){if(L<ge)return;ge=L+2e3;const q=re.getError();for(let te=0;te<8&&re.getError()!==re.NO_ERROR;te++);if(q!==re.INVALID_OPERATION&&q!==re.OUT_OF_MEMORY){Re=0;return}Re++,Re===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),h.glowLite&&be&&Be(),Ue()):Re===4&&h.lampShadows&&(Ie=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${Ie}`),h.lampShadows=!1,Bt="",Wt(),Ue())}const Oe=L=>{const q=ti?performance.now():0;ti&&Hn.push(q),ti&&v.info.reset(),Ne(L),Pe(performance.now()),ti&&(ti.push(performance.now()-q),G.calls=v.info.render.calls,G.tris=v.info.render.triangles)},Ne=L=>{Mo();const q=se.length>0&&v.shadowMap.needsUpdate;if(q)for(const te of se)te.visible=!0;if(h.glow?h.glowLite?(j(),je.render(y,R)):(nt(),be.render(L)):v.render(y,R),q)for(const te of se)te.visible=!1};let lt=0;const le={az:I,el:F,dist:30,target:S.clone(),goal:{az:I,el:F,dist:30,target:S.clone()},zoom:1,focus:null,pan:new X,framed:S.clone()},Je={az:I,el:F,zoom:1,pan:new X},It=(L,q)=>q+((L-q)%360+540)%360-180;let gt=1,wt=1,tn=0,nn=0,C=0;const V=new X,oe=new X,Q=new X,ie=new X;function ve(L,q){const te=Wn(L),de=Wn(q);ie.set(-Math.sin(te)*Math.cos(de),-Math.sin(de),-Math.cos(te)*Math.cos(de)),oe.set(Math.cos(te),0,-Math.sin(te)),Q.crossVectors(oe,ie)}function Se(L,q,te,de){ve(q,te);const Me=L.getCenter(new X),Ke=Math.max(.3,(wt-tn-nn)/wt),Te=Math.tan(Wn(R.fov/2))*de*Ke,$e=Math.max(.4,(gt-C)/gt),tt=Math.tan(Wn(R.fov/2))*R.aspect*de*$e;let Ct=0;for(let Yt=0;Yt<8;Yt++){V.set(Yt&1?L.max.x:L.min.x,Yt&2?L.max.y:L.min.y,Yt&4?L.max.z:L.min.z).sub(Me);const Ei=V.dot(ie);Ct=Math.max(Ct,Math.abs(V.dot(oe))/tt-Ei,Math.abs(V.dot(Q))/Te-Ei)}return{dist:Ct,center:Me}}function ce(){const L=le.focus;let q,te=.96;const de=T.elevation,Me=T.wallHeight;if(L?.kind==="room"){const tt=e.rooms.find(Ct=>Ct.id===L.id);q=new bi(new X(tt.x,de,tt.z),new X(tt.x+tt.w,de+Me*.75,tt.z+tt.d)),te=.84}else if(L?.kind==="ac"){const tt=ct.get(L.id),Ct=tt.group.getWorldPosition(new X),Yt=new X(0,0,1).applyQuaternion(tt.group.quaternion);q=new bi().setFromCenterAndSize(new X(Ct.x+Yt.x*1.3,de+1.25,Ct.z+Yt.z*1.3),new X(3.6,2.6,3.6)),te=.92}else{const tt=T.bounds;q=new bi(new X(tt.minX,de,tt.minZ),new X(tt.maxX,de+Me*.8,tt.maxZ))}const{dist:Ke,center:Te}=Se(q,le.goal.az,le.goal.el,te);le.goal.dist=Ke*le.zoom,le.framed.copy(Te);const $e=T.bounds;le.goal.target.copy(Te).add(le.pan),le.goal.target.x=ta(le.goal.target.x,$e.minX-na,$e.maxX+na),le.goal.target.z=ta(le.goal.target.z,$e.minZ-na,$e.maxZ+na),le.pan.subVectors(le.goal.target,Te)}function we(L,q,te){const de=Wn(le.goal.az),Me=2*te*Math.tan(Wn(R.fov/2))/wt,Ke=-q*Me/Math.max(RM,Math.sin(Wn(le.goal.el)));return{x:Math.cos(de)*L*Me-Math.sin(de)*Ke,z:-Math.sin(de)*L*Me-Math.cos(de)*Ke}}let _e=!1;function Xe(){const L=Math.abs(It(le.goal.az,I)-I)>1||Math.abs(le.goal.el-F)>1||Math.abs(le.zoom-1)>.01||le.pan.lengthSq()>.01;L!==_e&&(_e=L,l(L))}function ut(){le.focus?.kind!=="ac"&&(Je.az=le.goal.az,Je.el=le.goal.el),le.focus||(Je.zoom=le.zoom,Je.pan.copy(le.pan)),Xe()}function Ye(L,q=!1){const te=Tt||hn||performance.now()<qu,de=q?1:1-Math.exp(-L*(te?28:5.5)),Me=le.goal,Ke=Math.abs(Me.az-le.az)+Math.abs(Me.el-le.el)+Math.abs(Me.dist-le.dist)*2+le.target.distanceTo(Me.target)*4,Te=wt/(2*Math.tan(Wn(R.fov)/2)),$e=x*.5;lt=(Wn(Math.abs(Me.az-le.az)+Math.abs(Me.el-le.el))*de*$e/le.dist+Math.abs(Me.dist-le.dist)*de/le.dist*($e/le.dist)+le.target.distanceTo(Me.target)*de/le.dist)*Te,le.az+=(Me.az-le.az)*de,le.el+=(Me.el-le.el)*de,le.dist+=(Me.dist-le.dist)*de,le.target.lerp(Me.target,de),ve(le.az,le.el),R.position.copy(le.target).addScaledVector(ie,-le.dist),R.up.set(0,1,0),R.lookAt(le.target);const tt=Wn(le.az);for(const{house:Ct}of U.values())Ct.view(Math.sin(tt),Math.cos(tt));return Mn(le.az),Ke>.002}function ot(L){let q=!1;for(const{house:te}of U.values()){const de=te.update(L);de&&(q=!0),de==="stopped"&&(E=!0)}return q}function ht(L={}){let q=0;for(const[te,de]of ae)de.apply(t.state.lights[te],{...L,delay:L.stagger?.25+q++*.06:0});for(const[te,de]of ct)de.apply(t.state.acs[te],L);jt()}const Mt=t.on(L=>{L.type!=="tick"&&(L.type==="light"?ae.get(L.id).apply(t.state.lights[L.id]):L.type==="ac"?ct.get(L.id).apply(t.state.acs[L.id]):ht(),jt())}),St=new rg,Xt=new at;let Le=null,vt=null;function Et(L,{zones:q=!1}={}){const te=n.getBoundingClientRect();Xt.set((L.clientX-te.left)/te.width*2-1,-((L.clientY-te.top)/te.height)*2+1),St.setFromCamera(Xt,R);const de=St.intersectObjects(Ot,!1),Me=de.find(Ke=>Ke.object.userData.kind!=="room");if(Me)return Me.object.userData;if(q){const Ke=[...N].filter(([$e])=>$e.startsWith(`${T.id}|`)).map(([,$e])=>$e);let Te=null;for(const $e of St.intersectObjects(Ke,!1)){const tt=$e.object.userData;if(!tt.mask||!$e.uv)continue;const Ct=Math.min(tt.W-1,Math.floor($e.uv.x*tt.W)),Yt=Math.min(tt.H-1,Math.floor((1-$e.uv.y)*tt.H));tt.mask[Ct+Yt*tt.W]&&(!Te||$e.object.renderOrder>Te.renderOrder)&&(Te=$e.object)}if(Te)return{kind:"group",id:Te.userData.id,x:L.clientX-te.left,y:L.clientY-te.top}}return de.length?de[0].object.userData:null}const dn=36;function Sn(L){const q=n.getBoundingClientRect(),te=L.clientX-q.left,de=L.clientY-q.top;Xt.set(te/q.width*2-1,-(de/q.height)*2+1),St.setFromCamera(Xt,R);const Me=new Map;for(const Ke of St.intersectObjects(Ot,!1)){const Te=Ke.object.userData;Te.kind!=="room"&&Me.set(`${Te.kind}|${Te.id}`,{kind:Te.kind,id:Te.id,d:0})}for(const Ke of[...ae.values(),...ct.values()]){if(!Ke.group.visible||(Ke.anchor(V).project(R),V.z>1))continue;const Te=Math.hypot((V.x*.5+.5)*gt-te,(-V.y*.5+.5)*wt-de),$e=Ke.hit.userData,tt=`${$e.kind}|${$e.id}`;Te<dn&&(!Me.has(tt)||Me.get(tt).d>Te)&&Me.set(tt,{kind:$e.kind,id:$e.id,d:Te})}return[...Me.values()].sort((Ke,Te)=>Ke.d-Te.d)}function Gn(L){return L?.kind==="light"?ae.get(L.id):L?.kind==="ac"?ct.get(L.id):null}function Pt(L){const q=Gn(L);return q?(q.anchor(V).project(R),{x:(V.x*.5+.5)*gt,y:(-V.y*.5+.5)*wt}):null}function mt(L,q){for(const[te,de]of N)te.endsWith(`|${L}`)&&(de.userData.goal=q?1:z)}function zt(L){if(Le?.kind===L?.kind&&Le?.id===L?.id)return;const te=Gn(Le);te&&(te.hoverGoal=0),Le?.kind==="group"&&mt(Le.id,!1),Le=L&&L.kind!=="room"?L:null;const de=Gn(Le);de&&(de.hoverGoal=1),Le?.kind==="group"&&mt(Le.id,!0),n.style.cursor=Le?"pointer":vt?.moved?"grabbing":"grab",i(Le?{...Le,...Pt(Le)}:null),jt()}const Jt=new Map;let Tt=null,hn=null,ni=null,So=0,qu=0;const Yu=()=>{const[L,q=L]=Jt.values();return[L,q]},Ku=()=>{const[L,q]=Yu();return Math.max(1,Math.hypot(L.x-q.x,L.y-q.y))},Wa=(L,q)=>{const te=n.getBoundingClientRect();return{x:L-te.left-gt/2+C/2,y:q-te.top-wt/2-(tn-nn)/2}},Zu=()=>{const[L,q]=Yu();return Wa((L.x+q.x)/2,(L.y+q.y)/2)},$a=L=>{const q=we(L.x,L.y,le.goal.dist);return{x:le.goal.target.x+q.x,z:le.goal.target.z+q.z}};function Dp(L,q){const te=we(q.x,q.y,le.goal.dist);le.pan.set(L.x-te.x-le.framed.x,0,L.z-te.z-le.framed.z),ce(),ut(),jt()}function Xa(L,q,te){le.zoom=ta(L,AM,CM),ce(),Dp(q,te)}function qa(){Tt={fingers:Math.min(2,Jt.size),spread:Ku(),zoom:le.zoom,spot:$a(Zu())}}const Ip=()=>Xa(Tt.zoom*Tt.spread/Ku(),Tt.spot,Zu());m("pointerdown",L=>{n.setPointerCapture(L.pointerId),Jt.set(L.pointerId,{x:L.clientX,y:L.clientY});const q=L.pointerType==="mouse"&&(L.button===1||L.button===2||L.shiftKey);if(Jt.size===2||q){qa(),vt=null,zt(null),q&&(n.style.cursor="grabbing");return}if(Jt.size>2)return;vt={x:L.clientX,y:L.clientY,az:le.goal.az,el:le.goal.el,moved:!1};const te=o?Et(L,{zones:!0}):null,de=r?Sn(L):[];if(te&&te.kind!=="room"||de.length>1){const Me=vt,Ke={x:L.clientX,y:L.clientY};Me.hold=setTimeout(()=>{vt!==Me||Me.moved||(Me.held=!0,de.length>1?r(de,Ke,"hold"):(Gn(te)?.bump?.(),o(te)),jt())},450)}}),m("pointermove",L=>{if(Jt.has(L.pointerId)&&Jt.set(L.pointerId,{x:L.clientX,y:L.clientY}),Tt){Jt.size>=Tt.fingers&&Ip();return}if(vt){const q=L.clientX-vt.x,te=L.clientY-vt.y;!vt.moved&&Math.hypot(q,te)>5&&(vt.moved=!0,clearTimeout(vt.hold),zt(null),n.style.cursor="grabbing"),vt.moved&&(le.goal.az=vt.az-q*.35,le.goal.el=ta(vt.el+te*.3,EM,TM),ce(),ut(),jt());return}zt(Et(L,{zones:!0}))}),m("pointerup",L=>{if(Jt.delete(L.pointerId),Tt){Jt.size?Jt.size>=2&&qa():(Tt=null,n.style.cursor="grab");return}if(!vt)return;const q=vt.moved||vt.held;if(clearTimeout(vt.hold),vt=null,n.style.cursor="grab",q)return;if(r){const de=Sn(L);if(de.length>1){r(de,{x:L.clientX,y:L.clientY},"tap"),jt();return}}const te=Et(L);if(!te){s(null);return}te.kind==="light"&&ae.get(te.id).bump(),s(te),jt()}),m("pointercancel",L=>{Jt.delete(L.pointerId),Jt.size?Tt&&Jt.size>=2&&qa():(Tt=null,n.style.cursor="grab"),vt&&clearTimeout(vt.hold),vt=null}),m("contextmenu",L=>L.preventDefault()),m("pointerleave",()=>{vt||zt(null)}),m("wheel",L=>{L.preventDefault();const q=L.ctrlKey||L.metaKey,te=L.deltaMode===1||L.deltaX===0&&L.wheelDeltaY!==0&&L.wheelDeltaY%120===0;L.timeStamp-So>160&&(ni=te?"zoom":"pan"),So=L.timeStamp,qu=performance.now()+200;const de=L.deltaMode===1?16:1;if(q||ni==="zoom"){const Ke=Wa(L.clientX,L.clientY);Xa(le.zoom*Math.exp(L.deltaY*de*(q?.0075:.0015)),$a(Ke),Ke);return}const Me=we(L.deltaX*de,L.deltaY*de,le.goal.dist);le.pan.x+=Me.x,le.pan.z+=Me.z,ce(),ut(),jt()},{passive:!1}),m("gesturestart",L=>{if(Jt.size)return;L.preventDefault();const q=Wa(L.clientX,L.clientY);hn={zoom:le.zoom,spot:$a(q),m:q}}),m("gesturechange",L=>{hn&&(L.preventDefault(),Xa(hn.zoom/L.scale,hn.spot,hn.m))}),m("gestureend",()=>{hn=null}),n.style.cursor="grab";let pi=0,Ya=0,Us=0,bo=!1,Ju=I;function jt(L=2){Us=Math.max(Us,L),bo&&!pi&&(Ya=performance.now(),dr=0,pi=requestAnimationFrame(Za))}let ur=0,dr=0;function Up(L){if(!(h.maxFps>0))return!1;const q=1e3/h.maxFps;return ur+=dr?L-dr:q,dr=L,ur<q-1.5?!0:(ur=Math.min(ur-q,q),!1)}const Ka=.08,Np=.5,wo=()=>Math.min(window.devicePixelRatio||1,h.pixelRatio),ju=()=>h.motionPixelRatio>0?Math.min(wo(),h.motionPixelRatio):wo();let hr=Ka,Ns=0;function Qu(L,q=!1,te=!1){return!q&&L===Ns?!1:(Ns=L,v.setPixelRatio(L),v.setSize(gt,wt,!1),be?.setPixelRatio(L),be?.setSize(gt,wt),je&&(v.getDrawingBufferSize(pt),je.setSize(pt.x,pt.y,te)),!0)}function Za(L){if(pi=0,Up(L)){bo&&(pi=requestAnimationFrame(Za));return}const q=Math.min(.05,(L-Ya)/1e3);Ya=L;let te=Ye(q);hr=te&&lt>=Np||vt?0:hr+q;const de=Y.some(Te=>Te.movie.playing),Me=hr<Ka||de?ju():wo(),Ke=Me>Ns&&Ns>0&&h.sharpFade>0&&!!je&&h.glow&&h.glowLite;Qu(Me,!1,Ke)&&(te=!0,Ke&&je.startFade(h.sharpFade)),je?.fading&&(te=!0),te=ot(q)||te;for(const Te of ae.values())te=Te.update(q)||te;for(const Te of ct.values())te=Te.update(q)||te;te=Ee.update(q)||te;for(const Te of N.values()){const $e=Te.material.opacity,tt=Te.userData.goal;Math.abs($e-tt)>.005?(Te.material.opacity=$e+(tt-$e)*(1-Math.exp(-q*8)),te=!0):$e!==tt&&(Te.material.opacity=tt,te=!0)}if(k>0||!te&&(E||Math.abs(le.az-Ju)>1)){if(k>0||E)for(const Te of Ae)Te.needsUpdate=!0;v.shadowMap.needsUpdate=!0,k=Math.max(0,k-1),E=!1,Ju=le.az,te=!0}(te||Us>0)&&(Oe(q),Us=Math.max(0,Us-1),Le&&te&&i({...Le,...Pt(Le)})),bo&&(te||Us>0||Ns!==wo()&&!Y.some(Te=>Te.movie.playing))&&(pi=requestAnimationFrame(Za))}function fr(){const L=n.getBoundingClientRect();!L.width||!L.height||(gt=L.width,wt=L.height,Qu(hr<Ka?ju():wo(),!0),R.aspect=gt/wt,R.setViewOffset(gt,wt,C/2,-(tn-nn)/2,gt,wt),R.updateProjectionMatrix(),ce(),jt(3))}const pr={lights:ae,acs:ct,zoneMeshes:N,setInsets(L,q,te=0){tn=L,nn=q,C=te,fr()},resize:fr,get level(){return T.id},setLevel(L){const q=b.get(L);!q||q===T||(T=q,on(),le.focus&&td(le.focus)!==T.id&&(le.focus=null),Mn(le.az),ce(),ut(),jt(4),a(T.id))},focus(L){const q=L&&td(L);q&&q!==T.id&&pr.setLevel(q),le.focus=L,le.zoom=L?1:Je.zoom,L?le.pan.set(0,0,0):le.pan.copy(Je.pan),le.goal.az=It(L?.kind==="ac"?ed(ct.get(L.id).cfg):Je.az,le.goal.az),le.goal.el=L?.kind==="ac"?30:Je.el,ce(),Xe(),jt()},setTimers(L){let q=!1;for(const[te,de]of ae)q=de.setTimer(L.get(te)||null)||q;q&&jt(2)},setPresence(L,q){Ee.set(L,q),ae.get(L)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),jt(3)},setGraphics(L){const q=h.batch;if(Object.assign(h,L),("pixelRatio"in L||"motionPixelRatio"in L)&&fr(),("glow"in L||"glowLite"in L)&&h.glow&&(h.glowLite?j():nt()),"glowSamples"in L&&je&&(je.dispose(),je=null),h.glowLite&&be&&Be(),"shadowMix"in L&&h.shadowMix!==!1&&(w.castShadow=h.sunShadows),"lampShadows"in L||"lampShadowCap"in L||"lightBudget"in L||"shadowMix"in L){Bt="",Wt();for(const te of Ae)te.needsUpdate=!0}if("sunShadows"in L&&(w.castShadow=h.sunShadows),"sunDetail"in L&&(w.shadow.mapSize.setScalar(h.sunDetail),w.shadow.map?.dispose(),w.shadow.map=null),"windowLight"in L)for(const{beam:te}of he)te.visible=h.windowLight;return k=3,v.shadowMap.needsUpdate=!0,jt(4),"antialias"in L&&L.antialias!==v.getContextAttributes()?.antialias||"batch"in L&&!!L.batch!=!!q||"fastShaders"in L&&!!L.fastShaders!==g.oneTapLampShadows||"lightCull"in L&&!!L.lightCull!==g.lightCull},get graphics(){return{...h,drawnPixelRatio:v.getPixelRatio(),size:[Math.round(gt),Math.round(wt)],fault:Ie}},measure(L=3){return new Promise(q=>{const te=le.goal.az;let de=0;const Me=performance.now(),Ke=Te=>{de++,le.goal.az=te+(Te-Me)/1e3*40,ce(),jt(2),Te-Me<L*1e3?requestAnimationFrame(Ke):(le.goal.az=te,ce(),jt(3),q(Math.round(de/(Te-Me)*1e4)/10))};requestAnimationFrame(Ke)})},bench(L=4){return new Promise(q=>{const te=le.goal.az;ti=[],Hn=[],v.info.autoReset=!1;const de=performance.now(),Me=(Te,$e)=>{const tt=[...Te].sort((Ct,Yt)=>Ct-Yt);return tt.length?Math.round(tt[Math.min(tt.length-1,Math.floor(tt.length*$e))]*10)/10:null},Ke=Te=>{if(le.goal.az=te+(Te-de)/1e3*40,ce(),jt(2),Te-de<L*1e3){requestAnimationFrame(Ke);return}const $e=ti,tt=Hn,Ct=tt.slice(1).map((Yt,Ei)=>Yt-tt[Ei]);ti=null,v.info.autoReset=!0,le.goal.az=te,ce(),jt(3),q({fps:Math.round(tt.length/((Te-de)/1e3)*10)/10,frameMed:Me(Ct,.5),frameP90:Me(Ct,.9),frameP99:Me(Ct,.99),maxFps:h.maxFps||0,cpuMed:Me($e,.5),cpuP90:Me($e,.9),calls:G.calls,tris:G.tris,programs:v.info.programs?.length,lights:st?.filter(Yt=>Yt.visible&&ns(Yt)).length??null,fastShaders:{...eu},renderPixelRatio:Ns,graphics:pr.graphics})};requestAnimationFrame(Ke)})},setSun(L){pe=L&&Number.isFinite(L.azimuth)&&Number.isFinite(L.elevation)?L:null,ze(),k=2,jt(3)},setGroups(L){for(const q of N.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();N.clear();for(const q of e.levels){const{group:te,meshes:de}=tM(e,L,q);U.get(q.id).group.add(te);for(const[Me,Ke]of de)Ke.userData.goal=z,Ke.material.opacity=z,N.set(`${q.id}|${Me}`,Ke)}jt(3)},showGroup(L,q){for(const[te,de]of N)te.endsWith(`|${L}`)&&(de.userData.goal=q?1:z);jt()},highlight(L,q){const te=ae.get(L);return te?(te.cfg.level!==T.id&&pr.setLevel(te.cfg.level),te.highlight(q),jt(),!0):!1},resetView(){Je.az=I,Je.el=F,Je.zoom=1,Je.pan.set(0,0,0),le.zoom=1,le.pan.set(0,0,0),le.goal.az=It(le.focus?.kind==="ac"?ed(ct.get(le.focus.id).cfg):I,le.goal.az),le.goal.el=le.focus?.kind==="ac"?30:F,ce(),Xe(),jt()},intro(){ht({instant:!0});for(const L of ae.values())L.level=0,L.write();for(const L of ct.values())L.power=0;ht({stagger:!0}),ce(),le.az=le.goal.az-16,le.el=le.goal.el+9,le.dist=le.goal.dist*1.28,le.target.copy(le.goal.target),jt(4)},setRunning(L){bo=L,L?jt(4):pi&&(cancelAnimationFrame(pi),pi=0)},renderer:v,dispose({keepRenderer:L=!1}={}){Mt(),p.abort(),bo=!1,pi&&cancelAnimationFrame(pi),pi=0,Be(),Ze?.dispose(),je?.dispose();for(const de of O)de.dispose();if(!L){v.dispose(),v.forceContextLoss();return}const q=new Set,te=de=>{de&&!q.has(de)&&(q.add(de),de.dispose())};y.traverse(de=>{te(de.geometry);for(const Me of[].concat(de.material||[]))if(!vy(Me)){for(const Ke of Object.values(Me))Ke?.isTexture&&!Ke.userData.shared&&te(Ke);te(Me)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),y.environment?.isTexture&&te(y.environment),y.background?.isTexture&&te(y.background)},settle(L=6){for(let q=0;q<L;q+=.05){Ye(.05),ot(.05);for(const te of ae.values())te.update(.05);for(const te of ct.values())te.update(.05)}for(const q of Ae)q.needsUpdate=!0;v.shadowMap.needsUpdate=!0,Oe(0)}},ed=L=>I+(PM[L.wall]??0);function td(L){return L.kind==="room"?e.rooms.find(q=>q.id===L.id)?.level:(L.kind==="ac"?ct:ae).get(L.id)?.cfg.level}return ht({instant:!0}),fr(),Ye(0,!0),pr}const PM={north:-14,west:14,south:0,east:0};function _(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const qn=(n,e,t)=>Math.min(t,Math.max(e,n));function Vo({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=_("div.slider-fill"),c=_("div.slider-thumb"),f=_("div.slider-track",{vars:{"--gradient":s}},u,c),d=_(`div.slider${o?".compact":""}`,f,r?_("div.slider-scale",_("span",r[0]),_("span",r[1])):null);let h=i;const g=y=>{h=y,v(),a(h)},v=()=>{d.style.setProperty("--p",String(qn((h-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${f.clientWidth}px`)).observe(f);const p=y=>{const R=f.getBoundingClientRect(),M=R.height,A=qn((y.clientX-R.left-M/2)/(R.width-M),0,1),P=n+A*(e-n);return qn(Math.round(P/t)*t,n,e)};f.addEventListener("pointerdown",y=>{f.setPointerCapture(y.pointerId),d.classList.add("dragging");const R=p(y);R!==h&&g(R)}),f.addEventListener("pointermove",y=>{if(!d.classList.contains("dragging"))return;const R=p(y);R!==h&&g(R)});const m=()=>d.classList.remove("dragging");return f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m),v(),{el:d,set(y){y!==h&&!d.classList.contains("dragging")&&(h=y,v())}}}function LM(n,e,t,{onClose:i}={}){const s=_("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(_("hr"));continue}s.append(_(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},_("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),f=s.offsetWidth,d=s.offsetHeight,h=c.top-u.top<d+16,g=qn(c.right-u.left-f,10,u.width-f-10);s.style.left=`${g}px`,s.style.top=h?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const v=qn((c.left+c.width/2-u.left-g)/f*100,10,90);return s.style.setProperty("--origin",`${v}% ${h?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function DM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Gl(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Vl=.12;function IM({value:n,onInput:e}){const t=_("div.pad-thumb"),i=_("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,f)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=f},r=u=>{const c=u&&DM(u);if(!c){i.classList.add("empty");return}o(c.h/360,qn((1-c.s)/(1-Vl),0,1),Gl(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),f=qn((u.clientX-c.left)/c.width,0,1),d=qn((u.clientY-c.top)/c.height,0,1),h=Gl(Math.min(359.9,f*360),1-d*(1-Vl),1);o(f,d,h),e(h)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const f=qn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=qn((parseFloat(t.style.top)||0)/100+c[1],0,1),h=Gl(Math.min(359.9,f*360),1-d*(1-Vl),1);o(f,d,h),e(h)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=vp(s);i.appendChild(o)}),i},NM=(n,e={})=>{const i={...UM,...e};return vp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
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
 */const $h=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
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
 */const Xh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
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
 */const eb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Zh={power:YS,sun:Yh,sofa:cb,film:hS,moon:zS,door:lS,ceiling:bS,pendant:CS,spots:Vh,floor:ES,table:wS,strip:qh,chandelier:_S,sconce:AS,track:db,linear:Wh,cove:VS,mirror:KS,garden:pS,downlight:iS,pictureLight:vS,stepLight:gS,uplight:vb,lantern:TS,cluster:kM,ring:Mb,flood:Yh,utensils:Tb,pencil:$S,wand:Rb,car:YM,evCharger:dS,curtain:GS,shutter:$M,cool:lb,heat:fS,dry:uS,fan:$l,auto:JS,wind:Pb,leaf:LS,down:ZM,back:JM,plus:qS,minus:Wh,thermo:xb,sliders:rb,check:KM,home:yS,settings:nb,ac:OM,folder:mS,plug:$h,dim:gb,bright:mb,tv:bb,bed:VM,palette:HS,sparkles:qh,close:Lb,shield:ib,link:DS,copy:rS,chat:kS,book:XM,terminal:_b,rotate:jS,globe:xS,laptop:RS,clock:sS,box:Wl,download:cS,undo:wb,activity:FM,key:SS,external:HM,camera:qM,stop:pb,homeassistant:MS,phone:ab,radar:Xh,ok:nS,alert:tS,next:jM,unlink:Eb,spinner:US,bridge:eb,bulb:Vh,list:IS,trash:Sb,fit:tb,redo:ZS,map:FS,opening:aS,furniture:zM,layers:PS,stairs:eS,rotateCw:QS,zoomIn:Db,zoomOut:Ib,split:fb,duplicate:oS,window:BM,room:hb,switch:yb,outlet:$h,ceilingFan:$l,speaker:ub,soundbar:GM,appliance:Wl,washer:Kh,dryer:Kh,fridge:Wl,maximize:OS,minimize:BS,lock:NS,presence:Xh,bike:WM,floorFan:$l,volume:Ab,muted:Cb,play:XS,pause:WS,skipBack:sb,skipFwd:ob,up:QM};function De(n,e=18,t=1.8){const i=NM(Zh[n]||Zh.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const iu="house3d:kiosk",su="house3d-kiosk",Ub=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,Nb=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function _p(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function Jh(n,e){if(!n||n.getElementById(su))return!!n;const t=document.createElement("style");return t.id=su,t.textContent=e,n.appendChild(t),!0}function jh(n){n?.getElementById(su)?.remove()}const $u=()=>{try{return localStorage.getItem(iu)==="1"}catch{return!1}};function xp(){const{main:n,root:e}=_p(),t=Jh(n,Ub),i=Jh(e,Nb);return t&&i}function yp(){const{main:n,root:e}=_p();jh(n),jh(e)}function Fb(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function Ob(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function kb(){const n=!$u();try{n?localStorage.setItem(iu,"1"):localStorage.removeItem(iu)}catch{}return n?(Fb(),{on:n,ok:xp()}):(yp(),Ob(),{on:n,ok:!0})}function Bb(){if($u()){let n=0;const e=setInterval(()=>{(xp()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",yp)}const ln=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),Xl="house3d_auto_",zb=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],ql=n=>String(Math.abs(n)).padStart(2,"0"),rr=n=>JSON.parse(JSON.stringify(n??null)),Qt=n=>n==null?[]:Array.isArray(n)?n:[n],Yi=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let Si=null,ia=null;function ou(){return Si?Promise.resolve(Si):ia||(ia=(async()=>{const n=cn(),e=v=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(y=>{m||(m=!0,p(y))},{type:v}).then(y=>setTimeout(()=>y(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),t=async v=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:v}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=v=>l[`component.${v}.title`]||Yi(v),c={...o,...r,...a},f=(v,p,m)=>{const[y,R]=p.split(".");return c[`component.${y}.${v}.${R}.${m}`]},d=Object.entries(i).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("triggers",v,"name")||Yi(v.split(".")[1]),desc:f("triggers",v,"description")||"",def:p,field:m=>f("triggers",v,`fields.${m}.name`)||Yi(m)})),h=Object.entries(s).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("conditions",v,"name")||Yi(v.split(".")[1]),desc:f("conditions",v,"description")||"",def:p,field:m=>f("conditions",v,`fields.${m}.name`)||Yi(m)})),g=[];for(const[v,p]of Object.entries(n.services))for(const[m,y]of Object.entries(p)){const R=`${v}.${m}`;g.push({key:R,kind:"service",group:u(v),name:f("services",R,"name")||y.name||Yi(m),desc:f("services",R,"description")||y.description||"",def:y,field:M=>f("services",R,`fields.${M}.name`)||y.fields?.[M]?.name||Yi(M)})}return Si={triggers:d,conditions:h,actions:g,domainName:u},Si})(),ia)}function Xu(){const n=cn(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const Ra=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function Mp(n){const e=Qt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Qt(i.domain).includes(t.domain))&&(!i.device_class||Qt(i.device_class).includes(t.dc))):()=>!0}function cr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Xu().filter(i);let r=t?Qt(n):n||null;const a=_("input.rt-input",{type:"search",placeholder:s}),l=_("div.au-menu"),u=_("div.au-chips"),c=()=>{ln(u,...(t?r:r?[r]:[]).map(d=>_("span.au-chip",Ra(o.find(h=>h.id===d))||d,_("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(h=>h!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},f=()=>{const d=a.value.trim().toLowerCase(),h=(d?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);ln(l,...h.map(g=>_("button.au-opt",{onmousedown:v=>v.preventDefault(),onclick:()=>{r=t?[...new Set([...r,g.id])]:g.id,a.value="",ln(l),c(),e(r)}},_("b",g.name),_("small",g.area||g.domain))))};return a.addEventListener("input",f),a.addEventListener("focus",f),a.addEventListener("blur",()=>setTimeout(()=>ln(l),150)),c(),_("div.au-picker",u,a,l)}const kn=(n,e,t)=>{const i=_("div.disp-seg"),s=()=>ln(i,...n.map(([o,r])=>_(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},Qi=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>_("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),Ss=(n,e,t="",i=!1)=>i?_("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):_("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function Pa(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const Hb=n=>`${n<0?"-":""}${ql(Math.floor(Math.abs(n)/3600))}:${ql(Math.floor(Math.abs(n)%3600/60))}:${ql(Math.abs(n)%60)}`;function Ko(n,e,{signed:t=!1}={}){const i=Pa(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(Hb((s?-1:1)*(r.h*3600+r.m*60+r.s)));return _("div.au-line",t?kn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,Qi(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),_("span","h"),Qi(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),_("span","min"),Qi(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),_("span","s"))}function ar(n,e,t=3){const i=_("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function La(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return _("div.au-line",Qi(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?_("span",o.unit_of_measurement):null);case"boolean":return kn([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return Ss(e(),t,"",!!o.multiline);case"time":return _("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return _("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return _("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Ko(e(),t,{signed:o.mode==="offset"});case"select":{const r=Qt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Yi(a)]);if(o.multiple){const a=()=>Qt(e()),l=_("div.disp-seg"),u=()=>ln(l,...r.map(([c,f])=>_(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(h=>h!==c):[...d,c]),u()}},f)));return u(),l}return r.length<=8?kn(r,e,t):_("select.rt-input",{onchange:a=>t(a.target.value||void 0)},_("option",{value:""},"—"),r.map(([a,l])=>_("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?kn([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):kn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return cr(e(),t,{multi:!!o.multiple,filter:Mp(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Qt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return _("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return _("div.au-line",Qi(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),_("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Qt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),_("div.au-line",kn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),Qi(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?kn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):_("span",r[0]||""))}case"constant":return _("span.au-note",String(o.label||o.value));default:return ar(e(),t)}}function Gb(n,e,t){const i=_("div.au-fields"),s=[],o=(r,a)=>_("div.au-field",_("label",t(r),a.required?null:_("small"," optional")),La(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=rr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=_("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=_("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},De("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const Sp=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],bp=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],wp=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],Vb={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function Wb(n,e){const t=n==="trigger"?Si.triggers:n==="condition"?Si.conditions:Si.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?Sp:n==="condition"?bp:wp).map(p=>({...p,group:i,kind:"classic"})),...t],r=Vb[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const u=_("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=_("div.au-groups"),f=_("div.au-cat");let d=null;const h=p=>{d.remove(),e(p)},g=p=>_("button.au-cat-item",{onclick:()=>h(p)},_("b",p.name),_("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),v=()=>{const p=u.value.trim().toLowerCase();ln(c,_(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,v()}},"Popular"),a.map(y=>_(`button.pill${l===y?".on":""}`,{onclick:()=>{l=y,u.value="",v()}},y)));const m=p?o.filter(y=>`${y.name} ${y.desc} ${y.group} ${y.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(y=>y.group===l):r;ln(f,m.length?m.map(g):_("div.au-note","Nothing found"))};u.addEventListener("input",v),d=_("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},_("div.au-dialog",_("div.au-dialog-head",_("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),_("button.round",{"aria-label":"Close",onclick:()=>d.remove()},De("close",15))),u,c,f)),v(),document.body.append(d),u.focus()}function $b(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=rr(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function Xb(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=Si.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:wp.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?Si.triggers:Si.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Qt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?Sp:bp).find(o=>o.key===t)?.name||Yi(t),sub:"Classic",classic:t}}const sa=new WeakSet,qb=n=>{const e=Qt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=cn()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function xi(n,e){const t=_("div.au-steps"),i=(o,r)=>{const a=Xb(n,o),l=o.enabled===!1,u=sa.has(o),c=qb(o),f=()=>{u?sa.delete(o):sa.add(o),s()};return _(`div.au-step${l?".off":""}${u?".folded":""}`,_("div.au-step-head",_("button.au-fold",{title:u?"Open":"Fold",onclick:f},De(u?"down":"up",13)),_("div.au-step-title",{onclick:f},_("b",a.title),_("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),_("div.au-step-tools",r>0?_("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},De("up",13)):null,_("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},De(l?"ok":"power",13)),_("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,rr(o)),s()}},De("duplicate",13)),_("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},De("close",13)))),u?null:Ep(n,o,a))};function s(){ln(t,e.map(i),_("button.pill.au-add",{onclick:async()=>{await ou(),Wb(n,o=>{e.forEach(a=>sa.add(a));const r=$b(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},De("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function Yb(n,e){return n.target||={entity_id:[]},_("div.au-field",_("label","Devices"),cr(Qt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:Mp(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const Da=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function Ep(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return _("div.au-fields",t.it.def.target?Yb(e,t.it.def.target):null,Gb(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return _("div.au-field",_("label","At"),La({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return _("div.au-line",_("span","Every"),kn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return _("div.au-fields",_("div.au-field",_("label","Devices"),cr(Qt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),_("div.au-line",_("span","From"),Ss(e.from,i=>{i?e.from=i:delete e.from},"any"),_("span","To"),Ss(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),_("div.au-field",_("label","For at least"),Ko(e.for,i=>{Pa(i)?e.for=i:delete e.for})));case"numeric_state":return Tp(e);case"conversation":return _("div.au-field",_("label","Sentences (one per line)"),Ss(Qt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return kn([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return _("div.au-field",_("label","Template"),Ss(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return ar(e,i=>Da(e,i),4)}if(n==="condition"||t.block==="condition")return Kb(e);switch(t.block){case"delay":return _("div.au-field",_("label","Wait for"),Ko(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return _("div.au-fields",_("div.au-sub","Until"),xi("trigger",e.wait_for_trigger=Qt(e.wait_for_trigger)),_("div.au-field",_("label","Give up after"),Ko(e.timeout,i=>{Pa(i)?e.timeout=i:delete e.timeout})),_("div.au-field",_("label","If it gives up"),kn([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return _("div.au-fields",_("div.au-sub","If"),xi("condition",e.if=Qt(e.if)),_("div.au-sub","Then"),xi("action",e.then=Qt(e.then)),_("div.au-sub","Else (optional)"),xi("action",e.else=Qt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=_("div"),r=()=>ln(o,s()==="count"?_("div.au-line",_("span","Times"),Qi(i.count,a=>{i.count=a||1},{min:1,width:70})):xi("condition",i[s()]=Qt(i[s()])));return r(),_("div.au-fields",kn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,_("div.au-sub","Do"),xi("action",i.sequence=Qt(i.sequence)))}case"parallel":return xi("action",e.parallel=Qt(e.parallel));case"stop":return _("div.au-field",_("label","Reason (optional)"),Ss(e.stop,i=>{e.stop=i}));default:return ar(e,i=>Da(e,i),4)}}function Tp(n){return _("div.au-fields",_("div.au-field",_("label","Sensor"),cr(Qt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),_("div.au-line",_("span","Above"),Qi(n.above,e=>{e===void 0?delete n.above:n.above=e}),_("span","Below"),Qi(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function Kb(n){const e=n.condition;if(e==="state"&&Qt(n.entity_id)[0]==="sun.sun")return _("div.au-note","After sunset and before sunrise.");if(e==="state")return _("div.au-fields",_("div.au-field",_("label","Devices"),cr(Qt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),_("div.au-field",_("label","Is"),kn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),_("div.au-field",_("label","For at least"),Ko(n.for,i=>{Pa(i)?n.for=i:delete n.for})));if(e==="numeric_state")return Tp(n);if(e==="time"){const i=()=>Qt(n.weekday),s=_("div.disp-seg"),o=()=>ln(s,...zb.map(([r,a])=>_(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),_("div.au-fields",_("div.au-line",_("span","After"),La({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),_("span","Before"),La({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),_("div.au-field",_("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return xi("condition",n.conditions=Qt(n.conditions));if(e==="template")return _("div.au-field",_("label","Template"),Ss(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return _("div.au-line",_("span","After"),kn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),_("span","Before"),kn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=Si.conditions.find(i=>i.key===e);return t?Ep("condition",n,{it:t}):ar(n,i=>Da(n,i),4)}function Zb(){const n=Xu(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(cn()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${Ra(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ra(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Ap=()=>Object.keys(cn()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function Jb(n){const e=cn(),t=Ap();if(!t)throw new Error("no-ai");const i=Xu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ra(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function jb(n,e){const t=cn();if(!t?.callApi||!t.user?.is_admin){ln(n,_("div.sheet-note","Automations need Home Assistant and an admin user."));return}ou();function i(){ln(e.headSlot);const o=Object.values(t.states).filter(h=>h.entity_id.startsWith("automation.")),r=o.filter(h=>String(h.attributes.id||"").startsWith(Xl)),a=o.filter(h=>!String(h.attributes.id||"").startsWith(Xl)),l=_("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=_("button.pill.primary",{onclick:()=>f()},De("sparkles",14),"Make it"),c=_("div.au-ai-note");async function f(){const h=l.value.trim();if(!h){e.toast("Write your idea first");return}if(!Ap()){ln(c,De("alert",14),_("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,ln(c,De("spinner",14),_("span","Thinking…"));try{const g=await Jb(h);ln(c),e.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){ln(c,De("alert",14),_("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(h,g)=>{const v=h.state==="on",p=h.attributes.id;return _("div.rt-row",_("span.rt-ic",De("wand",17)),_("div.rt-txt",_("b",h.attributes.friendly_name),_("small",v?h.attributes.last_triggered?`Last ran ${new Date(h.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),_("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:h.entity_id}),e.toast("Running")}},De("play",15)),_(`button.round${v?".on":""}`,{title:v?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",v?"turn_off":"turn_on",{entity_id:h.entity_id}),setTimeout(i,400)}},De("power",15)),p?_("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},De("pencil",15)):null,g?_("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${h.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},De("trash",15)):null)};ln(n,_("div.au-ai",l,_("div.au-ai-row",u,_("button.pill",{onclick:()=>s(null,null)},De("plus",14),"Build step by step"))),c,_("div.field-label",_("span","Ideas")),_("div.au-ideas",Zb().map(h=>_("button.au-idea-btn",{onclick:()=>s(rr(h.cfg),null)},De("wand",14),h.title))),_("div.field-label",_("span",`Made here (${r.length})`)),r.length?_("div.rt-list",r.map(h=>d(h,!0))):_("div.sheet-note","None yet."),a.length?_("div.field-label",_("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?_("div.rt-list",a.map(h=>d(h,!1))):null)}async function s(o,r){ln(n,_("div.au-note",De("spinner",14)," Loading Home Assistant’s triggers and actions…")),await ou();const a=o?rr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Qt(a.triggers??a.trigger),delete a.trigger,a.conditions=Qt(a.conditions??a.condition),delete a.condition,a.actions=Qt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:h=>{a.alias=h.target.value}}),u=_("div.au-editor");let c=!1;const f=()=>{if(c){ln(u,ar(a,R=>Da(a,R),18),_("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const h=_("div.field-label.au-sec",_("span","1 · When")),g=_("div.field-label.au-sec",_("span","2 · And if (optional)")),v=_("div.field-label.au-sec",_("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),m=_("div.au-jump"),y=()=>ln(m,_("button.pill",{onclick:()=>p(h)},"When"),_("button.pill",{onclick:()=>p(g)},"And if"),_("button.pill",{onclick:()=>p(v)},"Then do"));y(),u.addEventListener("au-changed",y),ln(u,m,h,xi("trigger",a.triggers),g,xi("condition",a.conditions),v,xi("action",a.actions),_("div.field-label",_("span","If it starts again while still running")),kn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const h=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>h?.[p]&&!h[p].valid);if(g){e.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${h[g].error}`);return}const v=r||`${Xl}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${v}`,{...a,id:v,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}ln(n,_("div.field-label",_("span","Name")),l,_("div.au-line.au-view",_("span","View"),kn([[!1,"Simple"],[!0,"JSON"]],()=>c,h=>{c=h,f()})),u,_("div.rt-actions",_("button.pill",{onclick:()=>i()},"Cancel"),_("button.pill.primary",{onclick:d},De("check",15),"Save"))),ln(e.headSlot,_("button.pill.primary.rt-save-top",{onclick:d},De("check",15),"Save")),f(),requestAnimationFrame(()=>{const h=n.closest(".sheet")?.querySelector(".rt-sticky");h&&u.style.setProperty("--au-jump-top",`${h.offsetHeight}px`)})}i()}const Yl=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),Qb=["sun","moon","bed","sofa","film","utensils","door","sparkles"],ru=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],e2=[-60,-30,-15,0,15,30,60],t2=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Cp(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":ru.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function n2(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&ai(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function i2(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function Qh(n,e,{remove:t=!1}={}){const i=cn();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=n2(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=i2(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Cp(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function ef(){return structuredClone(await vf()||await fu())}function s2(n,e,t,{tab:i="scenes"}={}){const s=_("div.rt-body"),o=_("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=_("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=_("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,M])=>_(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),f()}},M))),f=()=>l==="autos"?jb(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],h=n.lights.filter(R=>!R.dumb&&!(R.plate&&!ai(R))),g=new Map(n.rooms.map(R=>[R.id,R.name])),v=new Map;for(const R of h)v.has(R.room)||v.set(R.room,[]),v.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;Yl(s,_("button.pill.primary.rt-new",{onclick:()=>{m(null)}},De("plus",15),"New scene"),R.length?_("div.rt-list",R.map(M=>_("div.rt-row",_("span.rt-ic",De(M.icon,18)),_("div.rt-txt",_("b",M.name),_("small",M.routine?Cp(M.routine.when):"Button only")),_("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(M.id),t.toast(`${M.name} on`)}},De("play",15)),_("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},De("pencil",15)),_("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>y(M)},De("trash",15))))):null,_("div.sheet-note",De("sparkles",16),_("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(R){const M=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},A=M.routine.when;A.days||=ru.map(([U])=>U),A.at||="22:30",A.offset??=0;const P=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:U=>{M.name=U.target.value}}),B=_("div.disp-seg"),S=()=>B.replaceChildren(...Qb.map(U=>_(`button.pill.rt-icon${M.icon===U?".on":""}`,{onclick:()=>{M.icon=U,S()}},De(U,16)))),x=_("div.rt-devices"),b=()=>x.replaceChildren(...[...v].map(([U,N])=>_("div.rt-room",_("div.rt-room-head",_("b",g.get(U)||U),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:1}:{}};b()}},"All on"),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!1};b()}},"All off"),_("button.pill",{onclick:()=>{for(const $ of N)delete M.lights[$.id];b()}},"Not in scene")),N.map($=>{const z=M.lights[$.id],se=z?z.on?"on":"off":"skip",ae=Ae=>{Ae==="skip"?delete M.lights[$.id]:Ae==="off"?M.lights[$.id]={on:!1}:M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},b()},Ee=se==="on"&&$.capabilities.includes("brightness")?Vo({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Ae=>{M.lights[$.id].brightness=Ae/100}}).el:null;return _(`div.rt-dev${se!=="skip"?".picked":""}`,{"data-id":$.id},_("div.rt-dev-top",_("span.rt-dev-ic",De($.type,15)),_("span.rt-dev-name",$.name,ai($)?null:_("small"," · not linked")),_("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Ae,qe])=>_(`button.pill${se===Ae?".on":""}`,{onclick:()=>ae(Ae)},qe)))),Ee)})))),T=_("div.disp-seg"),I=_("div.rt-when"),F=()=>{T.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([N,$])=>_(`button.pill${A.kind===N?".on":""}`,{onclick:()=>{A.kind=N,F()}},$)));const U=_("div.disp-seg",ru.map(([N,$])=>_(`button.pill${A.days.includes(N)?".on":""}`,{onclick:()=>{A.days=A.days.includes(N)?A.days.filter(z=>z!==N):[...A.days,N],A.days.length||(A.days=[N]),F()}},$)));Yl(I,A.kind==="time"?_("input.rt-input.rt-time",{type:"time",value:A.at,oninput:N=>{A.at=N.target.value||"22:30"}}):null,A.kind==="sunset"||A.kind==="sunrise"?_("div.disp-seg",e2.map(N=>_(`button.pill${A.offset===N?".on":""}`,{onclick:()=>{A.offset=N,F()}},N===0?"On time":`${N>0?"+":"−"}${Math.abs(N)} min`))):null,A.kind!=="none"?_("div.field-label",_("span","Days")):null,A.kind!=="none"?U:null)},O=new Set(h.map(U=>U.id)),D=e.on(U=>{if(!x.isConnected){D();return}if(U.type!=="light"||!O.has(U.id))return;const N=h.find(se=>se.id===U.id),$=e.state.lights[U.id];M.lights[U.id]=$.on?{on:!0,...N.capabilities.includes("brightness")&&$.brightness!=null?{brightness:$.brightness}:{}}:{on:!1},b();const z=x.querySelector(`[data-id="${CSS.escape(U.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),k=_("button.pill.primary",{onclick:()=>E()},De("check",15),"Save");async function E(){if(!M.name.trim()){t.toast("Give the scene a name"),P.focus();return}if(!Object.keys(M.lights).length){t.toast("Pick at least one light (On or Off)");return}k.disabled=!0;try{const U=await ef();U.scenes||=[],M.name=M.name.trim(),M.id||=`${t2(M.name)}_${Math.random().toString(36).slice(2,6)}`;const N={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...A}}};A.kind==="none"&&(N.routine.when={kind:"none"});const $=U.scenes.findIndex(se=>se.id===M.id);$>=0?U.scenes[$]={...U.scenes[$],...N}:U.scenes.push(N);const z=await Qh(N,e);await rc(U),t.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){k.disabled=!1,t.toast(`Could not save: ${U?.message||U}`)}}Yl(s,_("div.field-label",_("span","Name")),P,_("div.field-label",_("span","Icon")),B,_("div.field-label",_("span","Lights")),_("div.rt-tip",De("sparkles",14),_("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),_("div.disp-seg",_("button.pill",{onclick:()=>{M.lights={};for(const U of h){const N=e.state.lights[U.id];N?.on&&(M.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}})}b(),t.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),_("button.pill",{onclick:()=>{for(const U of h)M.lights[U.id]={on:!1};b()}},"Everything off"),_("button.pill",{onclick:()=>{M.lights={},b()}},"Clear")),x,_("div.field-label",_("span","When")),T,I,_("div.rt-actions",_("button.pill",{onclick:()=>p()},"Cancel"),k)),r.replaceChildren(_("button.pill.primary.rt-save-top",{onclick:()=>E()},De("check",15),"Save")),S(),b(),F(),P.focus()}async function y(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const M=await ef();M.scenes=(M.scenes||[]).filter(A=>A.id!==R.id),await Qh(R,e,{remove:!0}),await rc(M),t.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){t.toast(`Could not delete: ${M?.message||M}`)}}return c(),f(),{nodes:d,update(){}}}const Kl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},o2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},r2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},tf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],a2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",nf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",l2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Zl=new et("#17274f"),Ms=new et,Jl=n=>`#${n.getHexString()}`;function jl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function c2(n,e){const t=qn((n-e.min)/(e.max-e.min),0,1);return Ms.set("#1c4fc0").lerp(new et("#8a3d12"),t).clone()}function u2(n,e,t,{onFocus:i,onMenu:s}){const{state:o}=t,r={room:"all",sheet:null,level:e.levels[0].id};let a=null;const l=new Map(e.rooms.map(G=>[G.id,G.name])),u=e.lights.filter(G=>!G.plate&&!G.dumb&&!G.device);let c=new Map,f=new Map;const d=[];function h(G,re){const ge=G.members.filter(Re=>t.lightCfg.get(Re)?.critical);if(!ge.length){p.toggle(G,re);return}for(const Re of G.members)ge.includes(Re)||t.setLight(Re,{on:re});se(`${G.name}: left ${ge.map(Re=>t.lightCfg.get(Re).name).join(", ")} as it is (critical)`)}let g=0;const v=G=>(G?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const y=new Map(e.rooms.map(G=>[G.id,G.level])),R=e.levels.length>1,M=_("canvas",{tabindex:-1}),A=_("div.tooltip"),P=_("div.home-sub"),B=_("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:un},De("power",21,2.2)),S=_("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(S)},De("settings",17)),x=_("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(x,"scan")},De("camera",17)),b=_("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(b,"kiosk")},De($u()?"minimize":"maximize",17)),T=_("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>be({kind:"routines",tab:"autos"})},De("wand",17)),I=_("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(I,"layout")},De("split",17)),F=_("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(F,"agent")},De("sparkles",13,2.2),_("span","AI")),O=_("div.scenes"),D=_("div.groups");D.style.display="none";const k=_("div.rooms"),E=_("span.title"),U=_("div.grid"),N=_("section.panel",O,D,k,_("div.list-head",E,_("button.pill",{onclick:()=>Z(!0)},"All on"),_("button.pill",{onclick:()=>Z(!1)},"All off")),_("div.devices",U));e.hideRoomList&&N.classList.add("no-list");const $=_("section.sheet.hidden");$.inert=!0;const z=_("div.panel-toast");function se(G,re=null){z.replaceChildren(...re?[_("span.toast-ai",De("sparkles",13,2.2),re),_("span",G)]:[G]),z.classList.toggle("ai",!!re),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const ae=_("div.confirm.hidden"),Ee=_("div.ring.hidden"),Ae=new Map,qe=_("div.floors",{role:"group","aria-label":"Floors",hidden:!R},e.levels.map(G=>{const re=_("span.count.zero","0"),ge=_("button.floor",{"aria-label":G.name,onclick:()=>{Mn(G.id)}},_("span",G.name),re);return Ae.set(G.id,{b:ge,count:re}),ge})),Y=_("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},De("fit",15,2)),J=_("div.card-clip",_("div.stage",M,qe,Y),_("div.tint"),_("header.top",_("div.home",_("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Wt()},De("home",17)),_("div",_("div.home-name",e.name),P)),F,b,I,x,T,S,B),_("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),A,N,$,z,ae,Ee),ye=_("div.card.booting",_("div.notch"),J);n.replaceChildren(ye);const Qe=new Map;for(const G of e.scenes){const re=_("button.scene",{onclick:()=>{t.applyScene(G.id)}},De(G.icon,19),G.name);Qe.set(G.id,re),O.append(re)}O.append(_("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{be({kind:"routines"})}},De("plus",19),"New"));const Fe="house3d:room",yt=120*1e3,$t=()=>{try{return localStorage.getItem(Fe)||null}catch{return null}},ft=G=>{try{G?localStorage.setItem(Fe,G):localStorage.removeItem(Fe)}catch{}};let Dt=Date.now();for(const G of["pointerdown","keydown","wheel"])n.addEventListener(G,()=>{Dt=Date.now()},{capture:!0,passive:!0});function Wt(){r.sheet&&Be(),r.room!=="all"&&on("all"),a?.resetView()}function ct(){const G=$t();G&&Ot.has(G)&&r.room!==G&&on(G)}setInterval(()=>{!r.sheet&&$t()&&Date.now()-Dt>yt&&ct()},15e3);const Ot=new Map;for(const G of[{id:"all",name:"All"},...e.rooms.filter(re=>!re.hidden&&re.active!==!1)]){const re=_("span.count.zero","0"),ge=_("button.room",{onclick:()=>{on(G.id)}},G.name,re);Ot.set(G.id,{b:ge,count:re}),k.append(ge)}function on(G){G!=="all"&&!Ot.has(G)||(r.room===G&&(G="all"),r.room=G,ze(),Hn(),Ot.get(G).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(G==="all"?null:{kind:"room",id:G}))}function Mn(G){r.room!=="all"&&y.get(r.room)!==G&&(r.room="all",ze()),a?.setLevel(G),qt(G)}function qt(G){r.level!==G&&(r.level=G,R&&r.room==="all"&&ze(),Hn())}function kt(G){return r.room==="all"||G.room===r.room}function Z(G){if(r.room==="all"){t.setAllLights(G);return}for(const re of u)re.room===r.room&&!re.critical&&t.setLight(re.id,{on:G})}function un(){if(Object.values(o.lights).some(re=>re.on)||Object.values(o.acs).some(re=>re.on)){t.setAllLights(!1);for(const re of Object.keys(o.acs))t.acCfg.get(re).critical||t.setAC(re,{on:!1})}else t.setAllLights(!0)}const Lt=new Map;function W(G){const re=G.capabilities.includes("brightness"),ge=()=>G.capabilities.length>0||v(G)||c.has(G.id),Re=_("div.tile-sub"),Ie=Zn?null:_("button.tile-more",{"aria-label":`${G.name} settings`,onclick:Ne=>{Ne.stopPropagation(),be({kind:"light",id:G.id})}},De("sliders",15)),Ue=_(`div.tile${re?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":G.name},_("div.bubble",De(G.plate||G.device||G.capabilities.length?G.type:"plug",19)),_("div.tile-text",_("div.tile-name",G.name),Re),G.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},De("lock",14,2.2)):null,Ie,_("div.tile-level"));let Pe=null;Ue.addEventListener("pointerdown",Ne=>{if(Ne.target.closest(".tile-more")||Ne.button!==0)return;Ue.setPointerCapture(Ne.pointerId);const lt=o.lights[G.id];Pe={x:Ne.clientX,y:Ne.clientY,start:lt.on?lt.brightness:0,moved:!1,step:null},Ue.classList.add("pressed"),Zn&&ge()&&(Pe.hold=setTimeout(()=>{!Pe||Pe.moved||(Pe=null,Ue.classList.remove("pressed"),be({kind:"light",id:G.id}))},420))}),Ue.addEventListener("pointermove",Ne=>{if(!Pe)return;const lt=Ne.clientX-Pe.x;if(Math.hypot(lt,Ne.clientY-Pe.y)>8&&clearTimeout(Pe.hold),!Pe.moved&&re&&Math.abs(lt)>6&&Math.abs(lt)>Math.abs(Ne.clientY-Pe.y)&&(Pe.moved=!0,Ue.classList.add("dragging")),Pe.moved){const le=qn(Pe.start+lt/Ue.clientWidth,0,1),Je=Math.round(le*20);Je!==Pe.step&&(Pe.step,Pe.step=Je),t.setLight(G.id,le<.04?{on:!1}:{on:!0,brightness:le})}});const Oe=Ne=>{if(!Pe)return;const lt=!Pe.moved&&Ne.type==="pointerup";clearTimeout(Pe.hold),Pe=null,Ue.classList.remove("pressed","dragging"),lt&&Ce(G.id)};return Ue.addEventListener("pointerup",Oe),Ue.addEventListener("pointercancel",Oe),Ue.addEventListener("keydown",Ne=>{(Ne.key===" "||Ne.key==="Enter")&&(Ne.preventDefault(),Ce(G.id))}),{el:Ue,cfg:G,kind:"light",update(){const Ne=o.lights[G.id];Ue.classList.toggle("on",Ne.on),Ue.style.setProperty("--c",Jl(ma(Ne,Ms))),Ue.style.setProperty("--level",Ne.on?String(Ne.brightness):"0");const lt=f.get(G.id),le=lt?`${jl(G,Ne)} · off in ${op(lt.left)}`:jl(G,Ne);Re.textContent=r.room==="all"&&!Zn?`${le} · ${l.get(G.room)}`:le,Ue.classList.toggle("timing",!!lt),Ie&&(Ie.hidden=!ge())}}}function w(G){const re=_("div.tile-sub"),ge=_("div.value"),Re=_("div.bubble"),Ie=Oe=>Ne=>{Ne.stopPropagation();const lt=o.acs[G.id];t.setAC(G.id,{on:!0,target:lt.target+Oe})},Ue=_("div.tile.ac",{role:"button",tabindex:0,"aria-label":G.name,onclick:()=>be({kind:"ac",id:G.id})},Re,_("div.tile-text",_("div.tile-name",G.name),re),G.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},De("lock",14,2.2)):null,_("div.stepper",_("button",{"aria-label":"Cooler",onclick:Ie(-1)},De("minus",15,2.2)),ge,_("button",{"aria-label":"Warmer",onclick:Ie(1)},De("plus",15,2.2))),_("button.mini-power",{"aria-label":`${G.name} power`,onclick:Oe=>{Oe.stopPropagation();const Ne=!o.acs[G.id].on;pe(G,Ne,()=>{t.setAC(G.id,{on:Ne})})}},De("power",16,2.2)));Ue.addEventListener("keydown",Oe=>{Oe.key==="Enter"&&be({kind:"ac",id:G.id})});let Pe=null;return{el:Ue,cfg:G,kind:"ac",update(){const Oe=o.acs[G.id];Ue.classList.toggle("on",Oe.on),Ue.classList.toggle("idle",Oe.on&&Oe.idle),Ue.style.setProperty("--c",Xn[Oe.mode]),Pe!==Oe.mode&&(Re.replaceChildren(De(G.type==="thermostat"?"thermo":Oe.mode,19)),Pe=Oe.mode),ge.textContent=`${Oe.target}°`,re.textContent=`${Oe.on?Oe.idle?"Idle":Kl[Oe.mode]:"Off"} · Room ${Oe.roomTemp.toFixed(Zn?0:1)}°`}}}for(const G of e.acs)Lt.set(G.id,w(G));const ne=new Set(e.lights.filter(G=>ai(G)).map(G=>G.id)),ue=new Set(e.lights.filter(G=>G.plate).map(G=>G.id)),he=G=>G.plate?ne.has(G.id):G.dumb?ne.has(G.poweredBy)&&ue.has(G.poweredBy):!0;for(const G of e.lights)he(G)&&Lt.set(G.id,W(G));function Ce(G){const re=t.lightCfg.get(G);pe(re,!o.lights[G].on,()=>{a?.lights.get(G)?.bump(),t.toggleLight(G)})}const ke=G=>["tv","soundbar"].includes(G?.type)||(G?.link?.id||"").startsWith("media_player."),fe=(G,re)=>G?.confirm===!0||ke(G)&&G?.confirm!==!1||!re&&G?.confirmOff===!0;function pe(G,re,ge){if(!fe(G,re)){ge();return}const Re=()=>{ae.classList.add("hidden"),ae.replaceChildren()};ae.replaceChildren(_("div.confirm-box",_("div.confirm-title",`Turn ${G.name} ${re?"on":"off"}?`),_("div.confirm-actions",_("button.pill",{onclick:Re},"Cancel"),_("button.pill.primary",{onclick:()=>{Re(),ge()}},re?"Turn on":"Turn off")))),ae.classList.remove("hidden"),ae.onclick=Ie=>{Ie.target===ae&&Re()}}function ze(){const G=[];let re=0;const ge=Ie=>{Ie.el.style.setProperty("--i",re++),G.push(Ie.el)},Re=[...e.levels].sort((Ie,Ue)=>(Ue.id===r.level)-(Ie.id===r.level));for(const Ie of Re){const Ue=G.length;for(const Pe of e.rooms){if(Pe.level!==Ie.id||r.room!=="all"&&Pe.id!==r.room)continue;const Oe=[...Lt.values()].filter(Ne=>Ne.cfg.room===Pe.id);Oe.length&&(r.room==="all"&&G.push(_("div.group-label",Pe.name)),Oe.filter(Ne=>Ne.kind==="ac").forEach(ge),Oe.filter(Ne=>Ne.kind==="light").forEach(ge))}R&&r.room==="all"&&G.length>Ue&&G.splice(Ue,0,_("div.level-label",Ie.name))}G.length?Zn&&e.lights.some(Ie=>Ie.capabilities.length&&kt(Ie))&&G.push(_("div.grid-hint","Touch and hold a light for brightness and colour")):G.push(_("div.group-label","No devices in this room yet")),U.replaceChildren(...G),U.parentElement.scrollTop=0}let Ze=null;function be(G){r.sheet=G,G.kind==="group"&&p?.show(m.get(G.id),!0),Ze=G.kind==="routines"?s2(e,t,{sheetHead:nt,toast:se,close:Be},{tab:G.tab||"scenes"}):G.kind==="display"?j():G.kind==="ac"?pt(G.id):G.kind==="group"?Nt(G.id):v(t.lightCfg.get(G.id))?Bt(G.id):zn(G.id),clearInterval(g),Ze.live&&(g=setInterval(()=>Ze?.update(),1e3)),$.replaceChildren(...Ze.nodes),N.classList.add("hidden"),$.classList.remove("hidden"),N.inert=!0,$.inert=!1,ye.classList.add("detail"),ns(),G.kind!=="display"&&G.kind!=="routines"&&i(G.kind==="ac"?G:{kind:"room",id:t.lightCfg.get(G.kind==="group"?m.get(G.id).members[0]:G.id).room}),Hn()}function Be(){return r.sheet?(clearInterval(g),r.sheet.kind==="group"&&p?.show(m.get(r.sheet.id),!1),r.sheet=null,Ze=null,$.classList.add("hidden"),N.classList.remove("hidden"),N.inert=!1,$.inert=!0,ye.classList.remove("detail"),i(r.room==="all"?null:{kind:"room",id:r.room}),Hn(),!0):!1}function nt(G,re,ge){return _("div.sheet-head",_("button.round",{"aria-label":"Back",onclick:Be},De("back",19,2.2)),_("div.sheet-title",_("div.sheet-name",G),re),ge)}function je(G){const re=_("span.num"),ge=_("div.big",re,_("small",G));let Re=null;return{el:ge,set(Ie,Ue){ge.classList.toggle("off",Ue),Ie!==Re&&(Re!==null&&(re.classList.remove("tick-up","tick-down"),re.offsetWidth,re.classList.add(Ie>Re?"tick-up":"tick-down")),re.textContent=Ie,Re=Ie)}}}function pt(G){const re=t.acCfg.get(G),ge=()=>o.acs[G],Re=V=>t.setAC(G,V),Ie=t.acCfg.get(G),Ue=_("div.sheet-sub"),Pe=_("button.round.power",{"aria-label":"Power",onclick:()=>{const V=!ge().on;pe(Ie,V,()=>{Re({on:V})})}},De("power",21,2.2)),Oe=je("°C"),Ne=_("button.toggle-chip",{onclick:()=>{Re({eco:!ge().eco})}},De("leaf",17),"Eco Mode",_("span.switch")),lt=Vo({min:re.min,max:re.max,value:ge().target,gradient:a2,labels:[`${re.min}°`,`${re.max}°`],onInput:V=>Re({on:!0,target:V})}),le=()=>t.acFeatures(G),Je=(V,oe,Q,ie,ve)=>{const Se=_("div.option-value");let ce=_("span");const we=_("button.option",{onclick:()=>{we.classList.add("open"),LM(J,we,ie().map(Xe=>({label:Q[Xe],selected:ge()[V]===Xe,icon:ge()[V]===Xe?De("check",16,2.4):null,action:()=>{Re(V==="mode"?{on:!0,mode:Xe}:{[V]:Xe})}})),{onClose:()=>we.classList.remove("open")})}},ce,_("span.corner",De("down",15,2.2)),_("div.option-label",oe),Se);let _e=null;return{el:we,update(){Se.textContent=Q[ge()[V]];const Xe=ve||ge().mode;if(_e!==Xe){const ut=De(Xe,24,1.6);ce.replaceWith(ut),ce=ut,_e=Xe}}}},It=Je("mode","Mode",Kl,()=>le().modes,null),gt=Je("fan",Zn?"Fan":"Fan speed",o2,()=>le().fans,"fan"),wt=Je("swing","Airflow",r2,()=>v0,"wind"),tn=_("div.option-value"),nn=_("button.option",{onclick:()=>{Re({sleep:!ge().sleep})}},De("moon",24,1.6),_("span.corner.dot"),_("div.option-label","Sleep"),tn),C=_("div.options",It.el,gt.el,nn,wt.el);return{nodes:[nt(re.name,Ue,Pe),_("div.readout",Oe.el,Ne),_("div.slider-row",_("button.round",{"aria-label":"Cooler",onclick:()=>{Re({on:!0,target:ge().target-1})}},De("minus",18,2.2)),lt.el,_("button.round",{"aria-label":"Warmer",onclick:()=>{Re({on:!0,target:ge().target+1})}},De("plus",18,2.2))),C],update(){const V=ge(),oe=le(),Q=[[It.el,oe.modes.length>0],[gt.el,oe.fans.length>0],[nn,oe.sleep],[wt.el,oe.swing]];for(const[ie,ve]of Q)ie.hidden=!ve;Ne.hidden=!oe.eco,C.style.gridTemplateColumns=`repeat(${Q.filter(([,ie])=>ie).length||1}, 1fr)`,Pe.classList.toggle("on",V.on),Ue.replaceChildren(De("thermo",14),"Room ",_("b",`${V.roomTemp.toFixed(1)}°C`),_("span.live",{style:{background:V.on?Xn[V.mode]:"rgba(255,255,255,.25)",boxShadow:V.on&&!V.idle?`0 0 8px ${Xn[V.mode]}`:"none"}})),Oe.set(V.target,!V.on),lt.set(V.target),Ne.classList.toggle("on",V.eco),It.update(),gt.update(),wt.update(),nn.classList.toggle("active",V.sleep),tn.textContent=V.sleep?"On":"Off"}}}function j(){const G=_("div.sheet-sub"),re=()=>a?a.graphics:oi();let ge=null;const Re=ce=>{Gh(ce),nu(),a?.setGraphics(ce)&&se("This one takes effect after a refresh (button below)"),Se.update()},Ie=(ce,we,_e)=>{const Xe=_("div.disp-seg");return{el:Xe,draw:()=>Xe.replaceChildren(...ce.map(([Ye,ot])=>_(`button.pill${we()===Ye?".on":""}`,{onclick:()=>{_e(Ye)}},ot)))}},Ue=(()=>{const ce=_("button.disp-toggle",{onclick:()=>{Re({maxFps:(re().maxFps||0)>0?0:60})}},_("span.disp-knob"),_("span",_("b","Lock to 60 fps"),_("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ce,draw:()=>ce.classList.toggle("on",(re().maxFps||0)>0)}})(),Pe=(ce,we,_e)=>{const Xe=_("button.disp-toggle",{onclick:()=>{Re({[ce]:!re()[ce]})}},_("span.disp-knob"),_("span",_("b",we),_e?_("small",_e):null));return{el:Xe,draw:()=>Xe.classList.toggle("on",!!re()[ce])}},Oe=Ie([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],fp,ce=>{yM(ce),Se.update()}),Ne=Ie([[null,"Whole home"],...[...Ot.keys()].filter(ce=>ce!=="all").map(ce=>[ce,l.get(ce)])],$t,ce=>{ft(ce),ce&&ct(),Se.update()}),lt=Ie([["low","Low power"],["full","Full"],["device","Device default"]],()=>bM()?Object.entries(Hh).find(([,ce])=>Object.entries(ce).every(([we,_e])=>oi()[we]===_e))?.[0]||null:"device",ce=>{const we=ce==="device"?SM():Gh(Hh[ce]);nu(),a?.setGraphics({...we})&&se("This one takes effect after a refresh (button below)"),Se.update()}),le=Ie([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>oi().pixelRatio,ce=>Re({pixelRatio:ce})),Je=Ie([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>oi().motionPixelRatio>0?oi().motionPixelRatio:null,ce=>Re({motionPixelRatio:ce})),It=Ie([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>oi().sharpFade??0,ce=>Re({sharpFade:ce})),gt=Ie([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>oi().sunDetail,ce=>Re({sunDetail:ce})),wt=Ie([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>oi().lampShadowCap,ce=>Re({lampShadowCap:ce})),tn=Ie([[0,"Off"],[4,"4×"]],()=>oi().glowSamples,ce=>Re({glowSamples:ce})),nn=[Ue,Pe("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Pe("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Pe("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Pe("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Pe("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],C=[Pe("glow","Glow","bloom around lit lamps"),Pe("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Pe("sunShadows","Sun shadows"),Pe("windowLight","Window light","soft daylight beams"),Pe("antialias","Smooth edges","MSAA; after a refresh"),Pe("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],V=_("span.disp-fps","—"),oe=_("p.timer-note.disp-note.disp-fault"),Q=_("button.pill",{onclick:async()=>{a&&(Q.disabled=!0,V.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},Q.disabled=!1,Se.update())}},De("activity",14),"Benchmark"),ie=_("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},De("rotate",14),"Refresh dashboard (load updates)"),Se={nodes:[nt("Display",G,null),_("div.field-label",_("span","Layout")),Oe.el,_("div.field-label",_("span","Room on this device")),Ne.el,_("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),_("div.field-label",_("span","Graphics on this device")),lt.el,_("div.field-label",_("span","Resolution when still (pixels per screen point)")),le.el,_("div.field-label",_("span","Resolution while moving")),Je.el,_("div.field-label",_("span","Sharpen after moving")),It.el,_("div.disp-toggles",C.map(ce=>ce.el)),_("div.field-label",_("span","Sun shadow detail")),gt.el,_("div.field-label",_("span","Performance")),_("div.disp-toggles",nn.map(ce=>ce.el)),_("div.field-label",_("span","Lamps casting shadows, at most")),wt.el,_("div.field-label",_("span","Glow smoothing (MSAA; costly on old tablets)")),tn.el,_("div.disp-row",Q,V),oe,ie,_("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ce=re();Oe.draw(),Ne.draw(),lt.draw(),le.draw(),Je.draw(),It.draw(),gt.draw(),wt.draw(),tn.draw();for(const Xe of[...C,...nn])Xe.draw();G.replaceChildren(`${Ts.gpu||"GPU unknown"} · started ${Ts.low?"low power":"full"} (${Ts.source})`),oe.hidden=!ce.fault,oe.textContent=ce.fault?`Graphics fallback: ${ce.fault}. Refresh to try again.`:"";const we=ce.size?`${ce.size[0]}×${ce.size[1]}`:"",_e=ge;V.textContent=_e==null?`drawing ${we} at ${ce.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${_e.fps} fps`,_e.frameP90!=null?`p90 ${_e.frameP90} ms`:null,_e.calls!=null?`${_e.calls} draws`:null,_e.cpuMed!=null?`CPU ${_e.cpuMed} ms`:null,_e.renderPixelRatio?`while moving at ${_e.renderPixelRatio}× (${we})`:`${we} at ${ce.drawnPixelRatio}×`,_e.fastShaders?`fast shaders ${Object.values(_e.fastShaders).filter(Boolean).length}/${Object.keys(_e.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Se}const He={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},me=G=>G?.tvColour?{...G.tvColour}:{...He},Ge=G=>G?.tvColour?e.lights.find(re=>re.id===G.tvColour.light&&re.follow):e.lights.find(re=>re.follow),Ve=()=>e.lights.filter(G=>(G.capabilities||[]).includes("color")&&G.link?.service==="homeassistant"&&String(G.link.id||"").startsWith("light.")),xe=G=>!!an(`script.lamp_step_${String(G).split(".")[1]}`)||/KAJPLATS/i.test(sd(G));function st(G){let re=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const Re=Ge(ge),Ie=an(me(ge).target)?.state;if(!(!Re||!Ie)){if(Ie===G.link?.id)return Re.follow;Re.id===G.id&&(re=!0)}}return re?null:G.follow||null}function it(G){const re=me(G);if(!an(re.interval)&&!an(re.band))return null;const ge=Ge(G),Re=(ve,Se)=>is("input_number","set_value",{value:Se},ve).catch(ce=>se(ce.message||String(ce))),Ie=ve=>e.lights.find(Se=>Se.link?.id===ve)?.name||an(ve)?.attributes?.friendly_name||ve,Ue=()=>an(re.target)?an(re.target).state:null,Pe=_("b"),Oe=ge?_("button.disp-toggle",{onclick:ve=>{ve.currentTarget.classList.toggle("on"),is("input_boolean","toggle",{},ge.follow).catch(Se=>se(Se.message||String(Se)))}},_("span.disp-knob"),_("span",Pe,_("small","takes the colour of the top of the screen"))):null,Ne=async ve=>{const Se=an(re.target)?.attributes?.options||[];try{Se.includes(ve)||await is("input_select","set_options",{options:[...Se,ve]},re.target),await is("input_select","select_option",{option:ve},re.target)}catch(ce){se(ce.message||String(ce))}},lt=_("div.field-label",_("span","Light that follows")),le=_("div.tv-target");let Je=null;const It=()=>{const ve=Ue();lt.style.display=le.style.display=ve==null?"none":"";const Se=Ve(),ce=JSON.stringify([ve,Se.map(_e=>[_e.id,_e.name])]);if(ve==null||ce===Je)return;Je=ce;const we=Se.filter((_e,Xe)=>Se.findIndex(ut=>ut.link.id===_e.link.id)===Xe).map(_e=>[_e.link.id,_e.name]);if(we.some(([_e])=>_e===ve)||we.push([ve,Ie(ve)]),we.length<=4)le.replaceChildren(_("div.disp-seg",...we.map(([_e,Xe])=>_(`button.pill${_e===ve?".on":""}`,{onclick:()=>{Ne(_e)}},Xe))));else{const _e=_("select.media-select",{"aria-label":"Light that follows",onchange:()=>Ne(_e.value)},...we.map(([Xe,ut])=>_("option",{value:Xe},ut)));_e.value=ve,le.replaceChildren(_e)}},gt=(ve,Se)=>{const ce=_("div.disp-seg");let we=null;return{row:ce,draw:()=>{const Xe=Number(an(ve)?.state);Xe!==we&&(we=Xe,ce.replaceChildren(...Se.map(([ut,Ye])=>_(`button.pill${Xe===ut?".on":""}`,{onclick:()=>{Re(ve,ut)}},Ye))))}}},wt=gt(re.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),tn=gt(re.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),nn=gt(re.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),C=_("div.field-label",_("span","Fade")),V=_("p.timer-note","This lamp can’t fade; steps only."),oe=_("span"),Q=_("span");return{el:_("div.tv-colour",Oe,lt,le,_("div.field-label",_("span","Colour sampled every"),oe),wt.row,_("div.field-label",_("span","Top band of the picture"),Q),tn.row,_("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Oe?.classList.toggle("on",an(ge.follow)?.state==="on");const ve=Ue();Oe&&(Pe.textContent=`${ve?Ie(ve):ge.name} follows the picture`),It();const Se=!!(ve&&an(re.fade)),ce=Se&&!xe(ve);C.style.display=nn.row.style.display=ce?"":"none",V.style.display=Se&&!ce?"":"none",Se&&!ce&&(V.textContent=/KAJPLATS/i.test(sd(ve))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ce&&nn.draw(),wt.draw(),tn.draw();const we=Number(an(re.interval)?.state),_e=Number(an(re.band)?.state);oe.textContent=Number.isFinite(we)?we===0?"as fast as it can":`${we} s + sampling`:"—",Q.textContent=Number.isFinite(_e)?`top ${_e} %`:"—"}}}function Bt(G){const re=t.lightCfg.get(G),ge=re.link.id,Re=()=>an(ge),Ie=(ot,ht)=>gr(ge,ot,ht).catch(Mt=>se(`${re.name}: ${Mt.message||Mt.code||Mt}`)),Ue=_("div.sheet-sub"),Pe=_("button.round.power",{"aria-label":"Power",onclick:()=>Ce(G)},De("power",21,2.2)),Oe=je("%"),Ne=[nt(re.name,Ue,Pe),_("div.readout",Oe.el)];let lt=0;const le=Vo({min:0,max:100,value:Math.round((Re()?.attributes?.volume_level??0)*100),gradient:nf,detent:5,onInput:ot=>{lt=Date.now(),Oe.set(ot,!1),clearTimeout(le.t),le.t=setTimeout(()=>Ie("volume_set",{volume_level:ot/100}),150)}}),Je=_("button.round",{"aria-label":"Mute",onclick:()=>{Ie("volume_mute",{is_volume_muted:!Re()?.attributes?.is_volume_muted})}},De("speaker",18)),It=_("div.slider-row",Je,le.el,_("button.round",{"aria-label":"Louder",onclick:()=>{Ie("volume_up")}},De("plus",18))),gt=_("div.media-transport",_("button.round",{"aria-label":"Previous",onclick:()=>Ie("media_previous_track")},De("skipBack",18,2.2)),_("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Ie("media_play_pause")}},De("play",20,2.2)),_("button.round",{"aria-label":"Next",onclick:()=>Ie("media_next_track")},De("skipFwd",18,2.2))),wt=gt.children[1],tn=_("select.media-select",{onchange:()=>Ie("select_source",{source:tn.value})}),nn=_("select.media-select",{onchange:()=>Ie("select_sound_mode",{sound_mode:nn.value})}),C=_("label.media-field",_("span","Input"),tn),V=_("label.media-field",_("span","Sound mode"),nn),oe=_("div.sheet-note");let Q=null,ie=null,ve=null,Se=null,ce=null,we=null;if(re.remote||re.volumeScript){const ot=Pt=>is("remote","send_command",{command:Pt},re.remote).catch(mt=>se(`Remote: ${mt.message||mt.code||mt}`)),ht=Pt=>(re.volumeScript?is("script",re.volumeScript.replace(/^script\./,""),{steps:Pt}):gr(ge,Pt>0?"volume_up":"volume_down")).catch(mt=>se(`Volume: ${mt.message||mt.code||mt}`)),Mt=(Pt,mt,zt,Jt="")=>{let Tt=0;const hn=()=>{clearInterval(Tt),Tt=0};return _(`button.round${Jt}`,{"aria-label":Pt,onpointerdown:ni=>{ni.preventDefault(),zt(),hn(),Tt=setInterval(zt,260)},onpointerup:hn,onpointerleave:hn,onpointercancel:hn,oncontextmenu:ni=>ni.preventDefault()},mt)},St=(Pt,mt,zt,Jt="")=>_(`button.round${Jt}`,{"aria-label":Pt,onclick:()=>{zt()}},mt);ie=re.volumeScript?e.lights.find(Pt=>Pt.type==="soundbar"&&Pt.room===re.room&&Pt.link?.service==="homeassistant"&&Pt.link.id.startsWith("media_player."))?.link.id||null:ge;const Xt=ie;ve=_("div.vol-track",_("i.vol-fill")),Se=_("span.vol-pct",""),ce=_("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Xt&&gr(Xt,"volume_mute",{is_volume_muted:!an(Xt)?.attributes?.is_volume_muted}).catch(Pt=>se(`Mute: ${Pt.message||Pt.code||Pt}`))}},De("volume",20,2));let Le=null;const vt=Pt=>{const mt=ve.getBoundingClientRect();return qn(1-(Pt.clientY-mt.top)/mt.height,0,1)},Et=Pt=>{lt=Date.now(),ve.style.setProperty("--v",String(Pt)),Se.textContent=`${Math.round(Pt*100)}%`};ve.addEventListener("pointerdown",Pt=>{!Xt||an(Xt)?.attributes?.volume_level==null||(Pt.preventDefault(),ve.setPointerCapture(Pt.pointerId),Le=!0,Et(vt(Pt)))}),ve.addEventListener("pointermove",Pt=>{Le&&Et(vt(Pt))});const dn=Pt=>{if(!Le)return;Le=null;const mt=vt(Pt);Et(mt),gr(Xt,"volume_set",{volume_level:Math.round(mt*100)/100}).catch(zt=>se(`Volume: ${zt.message||zt.code||zt}`))};ve.addEventListener("pointerup",dn),ve.addEventListener("pointercancel",()=>{Le=null});const Sn=re.remote?_("div.dpad-ring",Mt("Up",De("up",26,2.4),()=>ot("DPAD_UP"),".arrow.up"),Mt("Left",De("back",26,2.4),()=>ot("DPAD_LEFT"),".arrow.left"),Mt("Right",De("next",26,2.4),()=>ot("DPAD_RIGHT"),".arrow.right"),Mt("Down",De("down",26,2.4),()=>ot("DPAD_DOWN"),".arrow.down"),St("OK",_("span","OK"),()=>ot("DPAD_CENTER"),".ok")):null;we=re.remote?St("Play or pause",De("play",20,2.2),()=>ot("MEDIA_PLAY_PAUSE")):null;const Gn=re.remote?_("div.remote-keys",St("Back",De("undo",20,2.2),()=>ot("BACK")),St("Home",De("home",20,2),()=>ot("HOME")),we):null;Q=_("div.remote-body",_("div.remote-main",Sn,Gn),_("div.vol-pill",ce,Mt("Volume up",De("plus",20,2.4),()=>ht(1),".vol-key"),ve,Mt("Volume down",De("minus",20,2.4),()=>ht(-1),".vol-key"),Se))}const _e=re.type==="tv"?it(re):null,Xe=_("div.field-label",_("span","Volume")),ut=_("div.field-label",_("span","Playback"));Ne.push(...Q?[_("div.field-label",_("span","Remote")),Q]:[],Xe,It,ut,gt,..._e?[_("div.field-label",_("span","Backlight from the picture")),_e.el]:[],C,V,oe);const Ye=(ot,ht,Mt)=>{const St=JSON.stringify(ht);ot.dataset.key!==St&&(ot.dataset.key=St,ot.replaceChildren(...ht.map(Xt=>_("option",{value:Xt},Xt)))),Mt!=null&&document.activeElement!==ot&&(ot.value=Mt)};return{nodes:Ne,live:!0,update(){const ot=Re(),ht=ot?.attributes||{},Mt=o.lights[G].on;Pe.classList.toggle("on",Mt);const St=[ht.app_name,ht.media_title].filter(Boolean).join(" · ");Ue.replaceChildren(l.get(re.room)," · ",_("b",ot?ot.state==="unavailable"?"Offline":ot.state[0].toUpperCase()+ot.state.slice(1):"Not found"),St?` · ${St}`:"");const Le=ht.volume_level!=null&&!re.volumeScript&&!Q;It.style.display=Xe.style.display=Le?"":"none",Le&&Date.now()-lt>2500&&(le.set(Math.round(ht.volume_level*100)),Oe.set(Math.round(ht.volume_level*100),!Mt||ht.is_volume_muted)),Le||Oe.set(Mt?100:0,!Mt),Ne[1].style.display=Q?"none":"",Je.classList.toggle("on",!!ht.is_volume_muted);const vt=ot?.state==="playing";wt.replaceChildren(De(vt?"pause":"play",20,2.2)),we?.replaceChildren(De(vt?"pause":"play",20,2.2));const Et=["playing","paused","buffering"].includes(ot?.state)||!!ht.media_title;if(ut.style.display=gt.style.display=Et?"":"none",ve){const dn=ie?an(ie)?.attributes||{}:{},Sn=dn.volume_level!=null;ve.classList.toggle("unknown",!Sn),Sn&&Date.now()-lt>2500&&(ve.style.setProperty("--v",String(dn.volume_level)),Se.textContent=dn.is_volume_muted?"muted":`${Math.round(dn.volume_level*100)}%`),Sn||(Se.textContent=""),ce.replaceChildren(De(dn.is_volume_muted?"muted":"volume",20,2)),ce.classList.toggle("on",!!dn.is_volume_muted)}C.style.display=Array.isArray(ht.source_list)&&ht.source_list.length?"":"none",Array.isArray(ht.source_list)&&Ye(tn,ht.source_list,ht.source),V.style.display=Array.isArray(ht.sound_mode_list)&&ht.sound_mode_list.length?"":"none",Array.isArray(ht.sound_mode_list)&&Ye(nn,ht.sound_mode_list,ht.sound_mode),oe.textContent=ot?`${ge}${ht.source?` · input ${ht.source}`:""}`:`${ge} is not in Home Assistant right now`,_e?.update()}}}function Nt(G){const re=m.get(G),ge=re.members.filter(Ue=>o.lights[Ue]),Re=[...new Set(ge.flatMap(Ue=>t.lightCfg.get(Ue).capabilities))],Ie=()=>o.lights[ge.find(Ue=>o.lights[Ue].on)||ge[0]];return zn(ge[0],{name:re.name,caps:Re,s:Ie,set:Ue=>{for(const Pe of ge)t.setLight(Pe,Ue)},toggle:()=>{const Ue=!ge.some(Pe=>o.lights[Pe].on);h(re,Ue)},sub:()=>{const Ue=ge.filter(Pe=>o.lights[Pe].on).length;return[`Group · ${ge.length} lamps`," · ",_("b",Ue?`${Ue} on`:"Off")]}})}function In(G){const re=c.get(G);if(!re)return null;const ge=_("span.timer-text"),Re=_("i"),Ie=(le,Je,It,gt)=>is(le,Je,It,gt).catch(wt=>se(wt.message||String(wt))),Ue=[_("div.timer-line",De("clock",15,2.2),ge),_("div.timer-bar",Re)];let Pe=null,Oe=null;const Ne=re.tplink;if(Ne?.enabled||Ne?.minutes){const le=[];if(Ne.enabled&&(Pe=_("button.disp-toggle.timer-auto",{onclick:()=>{Ie("switch","toggle",{},Ne.enabled)}},_("span.disp-knob"),_("span",_("b","Auto-off"),_("small","the plug switches itself off after a while"))),le.push(Pe)),Ne.minutes){Oe=_("span.timer-mins");const Je=It=>()=>{const gt=an(Ne.minutes),wt=gt?.attributes||{},tn=Math.min(wt.max??1440,Math.max(wt.min??1,(Number(gt?.state)||0)+It));Ie("number","set_value",{value:tn},Ne.minutes)};le.push(_("div.timer-step",_("button.round",{"aria-label":"15 minutes less",onclick:Je(-15)},De("minus",16,2.4)),Oe,_("button.round",{"aria-label":"15 minutes more",onclick:Je(15)},De("plus",16,2.4))))}Ue.push(...le)}if(re.countdown){const le=()=>an(re.countdown),Je=()=>({s:1,sec:1,min:60,h:3600})[le()?.attributes?.unit_of_measurement]||1,It=gt=>()=>{Ie("number","set_value",{value:Math.round(gt/Je())},re.countdown)};Ue.push(_("div.timer-pills",_("span.timer-pre","Turn off in"),_("button.pill",{onclick:It(1800)},"30 min"),_("button.pill",{onclick:It(3600)},"1 h"),_("button.pill",{onclick:It(2*3600)},"2 h"),_("button.pill",{onclick:It(0)},"Cancel")))}for(const le of re.autos)Ue.push(_("p.timer-note",`“${le.name}” switches it off ${Nl(le.delay)} after it comes on.`));const lt=_("div.timer-box",...Ue);return{el:lt,update(){const le=f.get(G);if(lt.classList.toggle("running",!!le),le)ge.replaceChildren("Turns off in ",_("b",Ny(le.left)),_("span.timer-how",` · ${le.how}`)),Re.style.width=`${Math.max(0,Math.min(100,le.left/le.total*100))}%`;else{const Je=Ne?.enabled?an(Ne.enabled)?.state==="on":!!Ne,It=Number(an(Ne?.minutes)?.state);ge.replaceChildren(Ne&&Je&&It>0?`Auto-off ${Nl(It*60)} after it comes on`:re.autos.length?"Switched off by an automation after a while":Ne&&!Je?"Auto-off is off":"No timer running"),Re.style.width="0%"}if(Pe?.classList.toggle("on",an(Ne.enabled)?.state==="on"),Oe){const Je=Number(an(Ne.minutes)?.state);Oe.textContent=Number.isFinite(Je)?`after ${Nl(Je*60)}`:"—"}}}}function zn(G,re=null){const ge=re?{...t.lightCfg.get(G),name:re.name,capabilities:re.caps}:t.lightCfg.get(G),Re=re?re.s:()=>o.lights[G],Ie=re?re.set:V=>t.setLight(G,V),Ue=ge.capabilities,Pe=_("div.sheet-sub"),Oe=_("button.round.power",{"aria-label":"Power",onclick:()=>re?re.toggle():Ce(G)},De("power",21,2.2)),Ne=je("%"),lt=[nt(ge.name,Pe,Oe),_("div.readout",Ne.el)],le={};Ue.includes("brightness")&&(le.brightness=Vo({min:5,max:100,value:Math.round(Re().brightness*100),gradient:nf,detent:5,onInput:V=>Ie({on:!0,brightness:V/100})}),lt.push(_("div.slider-row",_("button.round",{"aria-label":"Dimmer",onclick:()=>{Ie({on:!0,brightness:Re().brightness-.1})}},De("dim",18)),le.brightness.el,_("button.round",{"aria-label":"Brighter",onclick:()=>{Ie({on:!0,brightness:Re().brightness+.1})}},De("bright",18)))));let Je=null;Ue.includes("temp")&&(Je=_("span"),le.temp=Vo({min:2200,max:6500,step:100,value:Re().temp,gradient:l2,compact:!0,detent:500,onInput:V=>Ie({on:!0,temp:V})}),lt.push(_("div.field-label",_("span","Colour temperature"),Je),_("div.slider-row",le.temp.el)));let It=null;const gt=re?null:st(ge);gt&&(It=_("button.disp-toggle.follow",{onclick:()=>{It.classList.toggle("on"),is("input_boolean","toggle",{},gt).catch(V=>se(V.message||String(V)))}},_("span.disp-knob"),_("span",_("b",ge.followLabel||"Follow the TV picture"),_("small","its colour comes from the top of the TV screen"))),lt.push(It));const wt=re?null:In(G);wt&&lt.push(wt.el);let tn=[],nn=null,C=null;return Ue.includes("color")?(C=_("span"),nn=IM({value:Re().color,onInput:V=>Ie({on:!0,color:V})}),tn=tf.map(V=>_("button.swatch",{"aria-label":`Colour ${V}`,vars:{"--sw":V},onclick:()=>{Ie({on:!0,color:V})}})),lt.push(_("div.field-label",_("span","Colour"),C),nn.el,_("div.swatches",tn))):lt.push(_("div.sheet-note",De(ge.type,20),`${l.get(ge.room)} · drag across a light tile to dim it, or ${Zn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:lt,live:!!It,update(){const V=Re();Oe.classList.toggle("on",V.on),It&&It.classList.toggle("on",an(gt)?.state==="on"),wt?.update(),re?Pe.replaceChildren(...re.sub()):Pe.replaceChildren(l.get(ge.room)," · ",_("b",V.on?"On":"Off")),Ne.set(Ue.includes("brightness")?Math.round(V.brightness*100):V.on?100:0,!V.on),le.brightness?.set(Math.round(V.brightness*100)),le.temp?.set(V.temp),Je&&(Je.textContent=V.color?"—":`${V.temp} K`),tn.forEach((oe,Q)=>oe.classList.toggle("selected",V.color?.toLowerCase()===tf[Q])),nn?.set(V.color),C&&(C.textContent=V.color?V.color.toUpperCase():"White")}}}function ns(){A.classList.remove("show")}function Mo(G){if(!G){ns();return}let re,ge,Re,Ie;if(G.kind==="light"){const Ue=t.lightCfg.get(G.id),Pe=o.lights[G.id];re=Ue.name,ge=jl(Ue,Pe),Re=Pe.on,Ie=Jl(ma(Pe,Ms))}else if(G.kind==="group"){const Ue=m.get(G.id);if(!Ue){ns();return}const Pe=Ue.members.filter(Oe=>o.lights[Oe]?.on).length;re=Ue.name,ge=`${Pe}/${Ue.members.length} on · hold for controls`,Re=Pe>0,Ie=Ue.color||"#7fb0ff"}else{const Ue=t.acCfg.get(G.id),Pe=o.acs[G.id];re=Ue.name,ge=Pe.on?`${Pe.idle?"Idle":Kl[Pe.mode]} ${Pe.target}°`:"Off",Re=Pe.on&&!Pe.idle,Ie=Xn[Pe.mode]}A.replaceChildren(_("i.dot"),re,_("span",ge)),A.classList.toggle("on",Re),A.style.setProperty("--dot",Ie),A.style.left=`${qn(G.x,70,ye.clientWidth-70)}px`,A.style.top=`${Math.max(64,G.y)}px`,A.classList.add("show")}function ti(){if(r.sheet?.kind==="ac"){const ge=o.acs[r.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?c2(ge.target,t.acCfg.get(r.sheet.id)):new et(Xn[ge.mode]).multiplyScalar(.38):Zl.clone().multiplyScalar(.8)}const G=new et(0,0,0);let re=0;for(const ge of e.lights){const Re=o.lights[ge.id];if(!Re.on)continue;const Ie=ge.capabilities.includes("brightness")?Re.brightness:1;ma(Re,Ms),G.r+=Ms.r*Ie,G.g+=Ms.g*Ie,G.b+=Ms.b*Ie,re+=Ie}return re?(G.multiplyScalar(.42/re),Zl.clone().lerp(G,qn(re/3.5,.25,.8))):Zl.clone()}function Hn(){const G=u.map(Oe=>o.lights[Oe.id]),re=G.filter(Oe=>Oe.on).length,ge=Object.values(o.acs).filter(Oe=>Oe.on),Re=re>0||ge.length>0;P.replaceChildren(_("span.hs-count",_("span.live",{style:Re?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),_("b",re?`${re} of ${G.length}`:"No")),_("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),B.classList.toggle("on",Re);for(const[Oe,Ne]of Qe)Ne.classList.toggle("active",t.sceneActive(Oe));for(const[Oe,{b:Ne,count:lt}]of Ot){Ne.classList.toggle("active",r.room===Oe);const le=u.filter(Je=>(Oe==="all"||Je.room===Oe)&&o.lights[Je.id].on).length;lt.textContent=le,lt.classList.toggle("zero",le===0||Oe==="all")}for(const[Oe,{b:Ne,count:lt}]of Ae){Ne.classList.toggle("active",r.level===Oe),Ne.setAttribute("aria-pressed",String(r.level===Oe));const le=u.filter(Je=>Je.level===Oe&&o.lights[Je.id].on).length;lt.textContent=le,lt.classList.toggle("zero",le===0)}const Ie=u.filter(kt),Ue=Ie.filter(Oe=>o.lights[Oe.id].on).length;E.replaceChildren(_("b",r.room==="all"?"Whole home":l.get(r.room)),` · ${Ue} of ${Ie.length} on`);for(const Oe of Lt.values())Oe.update();for(const Oe of d)Oe();Ze?.update();const Pe=Jl(ti());ye.style.setProperty("--mood",Pe)}return t.on(()=>Hn()),window.addEventListener("keydown",G=>{G.key==="Escape"&&!Be()&&s(null,"escape")}),ze(),Hn(),{canvas:M,card:ye,attach(G){a=G,ye.classList.remove("booting"),qt(G.level),ct()},setTimerSources(G){c=G;for(const re of G.keys())Lt.get(re)?.update()},setTimers(G){const re=new Set([...f.keys(),...G.keys()]);f=G;for(const ge of re)Lt.get(ge)?.update();r.sheet?.kind==="light"&&(re.has(r.sheet.id)||c.has(r.sheet.id))&&Ze?.update()},levelShown:qt,viewMoved(G){Y.classList.toggle("show",G)},showTooltip:Mo,openSheet:be,closeSheet:Be,selectRoom:on,toggleLight:Ce,get room(){return r.room},setNotch(G){ye.style.setProperty("--notch-x",`${G}px`)},setAgentLive(G){F.hidden=!G},relayout(){ye.classList.remove("relayout"),ye.offsetWidth,ye.classList.add("relayout"),clearTimeout(ye.relayoutTimer),ye.relayoutTimer=setTimeout(()=>ye.classList.remove("relayout"),600)},setGroups(G,re){d.length=0,p=re,m=new Map(G.map(ge=>[ge.id,ge])),D.replaceChildren(...G.map(ge=>{const Re=_("span.group-dot",{style:{background:ge.color}}),Ie=_("span.group-n");let Ue=0,Pe=!1;const Oe=_("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Pe){Pe=!1;return}const Ne=!ge.members.some(lt=>o.lights[lt]?.on);h(ge,Ne),re.show(ge,!0),setTimeout(()=>re.show(ge,!1),1600)},onpointerdown:()=>{Pe=!1,Ue=setTimeout(()=>{Pe=!0,be({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Ue),onpointercancel:()=>clearTimeout(Ue),onpointerenter:()=>re.show(ge,!0),onpointerleave:()=>{clearTimeout(Ue),r.sheet?.id!==ge.id&&re.show(ge,!1)},oncontextmenu:Ne=>Ne.preventDefault()},Re,_("span.group-name",ge.name),Ie);return d.push(()=>{const Ne=ge.members.filter(lt=>o.lights[lt]?.on).length;Oe.classList.toggle("on",Ne>0),Ie.textContent=`${Ne}/${ge.members.length}`}),Oe})),D.style.display=G.length?"":"none",Hn()},confirmPower:pe,setKioskIcon(G){b.replaceChildren(De(G?"minimize":"maximize",17))},choose(G,re,ge,{onHover:Re=()=>{}}={}){const Ie=ye.getBoundingClientRect(),Ue=re.x-Ie.left,Pe=re.y-Ie.top,Oe=G.length,Ne=Oe<=2?62:Oe<=4?74:88,lt=()=>{Ee.classList.add("hidden"),Ee.replaceChildren(),Re(null)},le=G.slice(0,8).map((Je,It)=>{const gt=Je.kind==="ac"?t.acCfg.get(Je.id):t.lightCfg.get(Je.id),wt=-Math.PI/2+It*2*Math.PI/Math.min(Oe,8),tn=Je.kind==="ac"?o.acs[Je.id]?.on:o.lights[Je.id]?.on,nn=(gt?.name||Je.id).length>16?`${(gt?.name||Je.id).slice(0,15)}…`:gt?.name||Je.id;return _(`button.ring-item${tn?".on":""}`,{style:{left:`${Ue+Math.cos(wt)*Ne}px`,top:`${Pe+Math.sin(wt)*Ne}px`},onclick:C=>{C.stopPropagation(),lt(),ge(Je)},onpointerenter:()=>Re(Je),onpointerleave:()=>Re(null)},_("span.ring-icon",De(Je.kind==="ac"?gt?.type==="thermostat"?"thermo":"ac":gt?.type||"bulb",17)),_("span.ring-name",nn))});Ee.replaceChildren(_("div.ring-dot",{style:{left:`${Ue}px`,top:`${Pe}px`}}),...le),Ee.classList.remove("hidden"),Ee.onpointerdown=Je=>{Je.target===Ee&&lt()}},toast:se,anchorMenu:J}}const au=["sun","sofa","film","moon","door","bed","tv","sparkles"],lu=["north","south","east","west"],d2=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],sf=["id","name","room","type","pos","y","rot","length","capabilities","color"],of=["id","name","room","wall","pos","y","min","max"];class Rp extends Error{}const _t=n=>{throw new Rp(n)},Ki=n=>typeof n=="number"&&Number.isFinite(n),Ia=n=>Array.isArray(n)&&n.length===2&&n.every(Ki),Li=n=>Math.round(n*100)/100,Zo=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function h2(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(Qo.some(s=>i[s])){for(const s of Qo)delete i[s];i.linked=!0}return e}function f2(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Zo(s,Qo)]));for(const s of n[t]||[]){delete s.linked;for(const o of Qo)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ga(n,e){(!n||typeof n!="object")&&_t(`${e}: a furniture item must be an object`),Aa.includes(n.type)||_t(`${e}: unknown furniture type "${n.type}". Use one of: ${Aa.join(", ")}`),Ia(n.pos)||_t(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Zo(n,d2);t.pos=t.pos.map(Li),t.rot!=null&&(Ki(t.rot)||_t(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Ki(t[i])&&t[i]>.1&&t[i]<12)&&_t(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(Ia(t.size)&&t.size.every(i=>i>.1&&i<15))&&_t(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&_t(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&_t(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Jo(n,[e,t],i){const s=hu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const cu=(n,e)=>e?.level??hu(n)[0].id,Ql=(n,e,t)=>cu(n,e)===cu(n,t);function ys(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&_t(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function rf(n,e){return Array.isArray(n)&&n.length===4&&n.every(Ki)&&n[2]>.3&&n[3]>.3||_t(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Li)}function p2(n,e){(!Array.isArray(e)||!e.length)&&_t('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,f)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&_t(`${f}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&_t(`${f}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,f)=>{const d=`Operation ${f+1} (${c?.op})`;switch((!c||typeof c!="object")&&_t(`Operation ${f+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Ki(c.outdoorTemp)||_t(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_t(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...Zo(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_t(`${d}: "id" must be a short word like "office"`),t.rooms.some(g=>g.id===c.id)&&_t(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!zo.includes(c.floor)&&_t(`${d}: "floor" must be one of ${zo.join(", ")}`);const h={id:c.id,name:String(c.name||c.id),rect:rf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(h.level=String(c.level)),t.rooms.push(h),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const h=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_t(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const p of t[v])p.level??="ground"}let g=t.levels.find(v=>v.id===c.id);h&&g&&_t(`${d}: a floor "${c.id}" already exists`),!h&&!g&&_t(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(v=>v.id).join(", ")}`),h&&(g={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(g):t.levels.push(g)),c.name!=null&&(g.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_t(`${d}: wallHeight must be 1.8–6 m`),g.wallHeight=c.wallHeight),l.push(`${h?"added":"changed"} floor ${g.name}`);break}case"update_room":{const h=t.rooms[ys(t.rooms,c.id,"room")];if(c.name!=null&&(h.name=String(c.name)),c.rect!=null){const g=rf(c.rect,d),[v,p]=[g[0]-h.rect[0],g[1]-h.rect[1]];if(c.moveContents!==!1&&(v||p)){const m=y=>Jo({rooms:[h]},y);for(const y of t.furniture)Ql(t,y,h)&&m(y.pos)&&(y.pos=[Li(y.pos[0]+v),Li(y.pos[1]+p)]);for(const y of[...t.lights,...t.acs])y.room===h.id&&(y.pos=[Li(y.pos[0]+v),Li(y.pos[1]+p)])}h.rect=g}c.floor!=null&&(zo.includes(c.floor)||_t(`${d}: "floor" must be one of ${zo.join(", ")}`),h.floor=c.floor),l.push(`updated room ${h.name}`);break}case"remove_room":{const h=ys(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(ai)&&_t(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const v=t.rooms[h];t.furniture.forEach((p,m)=>{m<i&&Ql(t,p,v)&&Jo({rooms:[v]},p.pos)&&o.add(m)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(h,1),l.push(`removed room ${v.name}`);break}case"furnish_room":{const h=t.rooms[ys(t.rooms,c.room,"room")];Array.isArray(c.items)||_t(`${d}: "items" must be a list of furniture`),t.furniture.forEach((g,v)=>{v<i&&Array.isArray(g.pos)&&Ql(t,g,h)&&Jo({rooms:[h]},g.pos)?.id===h.id&&o.add(v)}),c.items.forEach((g,v)=>a.push(ga(h.level&&!g?.level?{...g,level:h.level}:g,`${d}, item ${v+1}`))),l.push(`refurnished ${h.name} (${c.items.length} pieces)`);break}case"add_furniture":{const h=c.items||[c.item];h.forEach((g,v)=>a.push(ga(g,`${d}, item ${v+1}`))),l.push(`added ${h.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const h=u(c,d);t.furniture[h]=ga({...t.furniture[h],...c.set||{}},d),l.push(`changed ${t.furniture[h].type} #${h}`);break}case"remove_furniture":{const h=u(c,d);o.add(h),l.push(`removed ${t.furniture[h].type} #${h}`);break}case"add_opening":{const h=c.type||"door";["door","window","open"].includes(h)||_t(`${d}: "type" must be door, window or open`),(!Ia(c.from)||!Ia(c.to))&&_t(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&_t(`${d}: an opening must be horizontal or vertical`);const g={type:h,from:c.from.map(Li),to:c.to.map(Li)};c.level!=null&&(g.level=String(c.level)),h==="window"&&(Ki(c.sill)&&(g.sill=c.sill),Ki(c.head)&&(g.head=c.head)),t.openings.push(g),l.push(`added a ${h}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&_t(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const h=c.op==="add_light",g=h?t.lights:t.acs,v=Zo(c,h?sf:of);(typeof v.id!="string"||!v.id)&&_t(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===v.id)&&_t(`${d}: id "${v.id}" is taken`),h&&!cc.includes(v.type)&&_t(`${d}: "type" must be one of ${cc.join(", ")}`),!h&&!lu.includes(v.wall)&&_t(`${d}: "wall" must be one of ${lu.join(", ")}`),g.push(v),l.push(`added ${h?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const h=c.op==="update_light",g=h?t.lights:t.acs,v=ys(g,c.id,h?"light":"AC"),p=Zo(c.set,(h?sf:of).filter(m=>m!=="id"));(Qo.some(m=>c.set?.[m])||c.set?.linked!=null)&&_t(`${d}: links to real devices are made in the editor, not here`),Object.assign(g[v],p),l.push(`changed ${g[v].name||g[v].id}`);break}case"remove_light":case"remove_ac":{const h=c.op==="remove_light",g=h?t.lights:t.acs,v=ys(g,c.id,h?"light":"AC");ai(g[v])&&_t(`${d}: "${g[v].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(v,1);for(const m of t.scenes)delete m[h?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const h=c.op==="add_scene",g=h?c:{...t.scenes[ys(t.scenes,c.id,"scene")],...c.set||{}};h&&t.scenes.some(p=>p.id===c.id)&&_t(`${d}: a scene "${c.id}" already exists`),(typeof g.id!="string"||!g.id)&&_t(`${d}: "id" is required`),g.icon!=null&&!au.includes(g.icon)&&_t(`${d}: "icon" must be one of ${au.join(", ")}`);const v={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(v.lights))p!=="*"&&!t.lights.some(y=>y.id===p)&&_t(`${d}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&_t(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(v.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&_t(`${d}: unknown AC "${p}"`);h?t.scenes.push(v):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=v,l.push(`${h?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const h=ys(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[h].name}`),t.scenes.splice(h,1);break}default:_t(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,f)=>!o.has(f)).concat(a),t.openings=t.openings.filter((c,f)=>!r.has(f)),{plan:t,changes:l,warnings:Pp(t)}}function Pp(n){try{pu(structuredClone(n))}catch(t){_t(t.message)}const e=[];n.furniture.forEach((t,i)=>{Aa.includes(t.type)||_t(`Furniture #${i} has unknown type "${t.type}"`),Jo(n,t.pos,cu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Jo({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function m2(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&_t('"plan" must be a floor plan object with a "rooms" list');const t=f2(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>ga(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ai(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&_t(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Pp(t)}}const g2={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function ec(){return Aa.map(n=>{const[e,t]=Ry({type:n});return{type:n,footprint:[Li(e),Li(t)],about:g2[n]||n}})}const ko={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Bo={warm:2700,neutral:4e3,cool:6500},oa=(n,e,t)=>Math.min(t,Math.max(e,n)),af=n=>`${Math.round(n*100)}%`;class uu extends Error{}const On=n=>{throw new uu(n)};function v2({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(E=>[E.id,E.name]));function a(E){const U=E.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(E,U=o.lights[E.id]){if(!U.on)return"off";const N=["on"];return E.capabilities.includes("brightness")&&N.push(af(U.brightness)),U.color&&E.capabilities.includes("color")?N.push(`colour ${U.color}`):E.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function u(E,U=o.acs[E.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const c=E=>({id:E.id,name:E.name,room:E.room,type:E.type,abilities:E.capabilities,real:ai(E),...o.lights[E.id],brightness:Math.round(o.lights[E.id].brightness*100)}),f=E=>({id:E.id,name:E.name,room:E.room,real:ai(E),min:E.min,max:E.max,modes:n.acFeatures(E.id).modes,fans:n.acFeatures(E.id).fans,on:o.acs[E.id].on,target:o.acs[E.id].target,mode:o.acs[E.id].mode,fan:o.acs[E.id].fan,roomTemp:o.acs[E.id].roomTemp});function d(){const E=e.lights.filter(z=>o.lights[z.id].on).length,U=e.acs.filter(z=>o.acs[z.id].on).length,N=e.scenes.find(z=>z.id===o.scene),$=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${E} on), ${e.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const z of e.rooms){const se=e.lights.filter(Ee=>Ee.room===z.id),ae=e.acs.filter(Ee=>Ee.room===z.id);if(!se.length&&!ae.length){$.push("",`${z.name} [${z.id}] — no devices`);continue}$.push("",`${z.name} [${z.id}]`);for(const Ee of se)$.push(`  • ${Ee.name} [${Ee.id}] — light (${Ee.type}; ${a(Ee)}): ${l(Ee)}`);for(const Ee of ae)$.push(`  • ${Ee.name} [${Ee.id}] — air conditioner (${Ee.min}–${Ee.max}°C): ${u(Ee)}`)}return e.scenes.length&&$.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),$.join(`
`)}function h(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(E=>({id:E.id,name:E.name,lights:e.lights.filter(U=>U.room===E.id).map(c),acs:e.acs.filter(U=>U.room===E.id).map(f)})),scenes:e.scenes.map(E=>({id:E.id,name:E.name}))}}const g=E=>String(E).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(E,U,N){E==null&&On(`Say which ${N} to change: ids, room ids, names, or "all".`);const $=Array.isArray(E)?E:[E];$.length||On(`The list of ${N} is empty.`);const z=new Set;for(const se of $){const ae=g(se);if(ae==="all"||ae==="*"||ae==="everything"){for(const J of U)z.add(J);continue}const Ee=U.find(J=>J.id===se);if(Ee){z.add(Ee);continue}const Ae=e.rooms.find(J=>J.id===se||g(J.name)===ae);if(Ae){const J=U.filter(ye=>ye.room===Ae.id);J.length||On(`${Ae.name} has no ${N}.`);for(const ye of J)z.add(ye);continue}const qe=U.filter(J=>g(J.name)===ae||g(`${r.get(J.room)} ${J.name}`)===ae);if(qe.length===1){z.add(qe[0]);continue}const Y=U.filter(J=>g(`${r.get(J.room)} ${J.name} ${J.id}`).includes(ae));if((qe.length>1||Y.length>1)&&On(`"${se}" matches several ${N}: ${(qe.length>1?qe:Y).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),Y.length===1){z.add(Y[0]);continue}On(`No ${N.replace(/s$/,"")} matches "${se}". Known: ${U.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...z]}function p(E){const U=g(E);if(ko[U])return ko[U];const N=String(E).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(On(`Colour "${E}" is not understood. Use #rrggbb or one of ${Object.keys(ko).join(", ")}.`),null)}function m(E){const U=v(E.lights??E.targets??E.target,e.lights,"lights"),N=[],$=[];for(const z of U){const se=z.capabilities,ae={};if(E.on!=null&&(ae.on=!!E.on),E.brightness!=null){const Ee=Number(E.brightness);Number.isFinite(Ee)||On('"brightness" is a percentage, 1–100.'),se.includes("brightness")?(ae.brightness=oa(Ee>1||Ee===0?Ee/100:Ee,.05,1),ae.on??=!0):N.push(`${z.name} cannot dim.`)}E.white!=null&&E.color_temperature==null&&(E.color_temperature=Bo[g(E.white)]??On('"white" is warm, neutral or cool.')),E.color_temperature!=null&&(se.includes("temp")?(ae.temp=oa(Number(E.color_temperature),2200,6500),ae.color=null,ae.on??=!0):N.push(`${z.name} has no adjustable white.`)),E.color!=null&&(se.includes("color")?(ae.color=p(E.color),ae.on??=!0):N.push(`${z.name} cannot change colour.`)),E.toggle&&(ae.on=!o.lights[z.id].on),Object.keys(ae).length&&(n.setLight(z.id,ae),$.push(z))}return!$.length&&!N.length&&On('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:$,notes:N}}function y(E){const U=v(E.acs??E.targets??E.target,e.acs,"air conditioners"),N=[],$=[];for(const z of U){const se=n.acFeatures(z.id),ae={};if(E.temperature!=null){const Ee=Math.round(Number(E.temperature));Number.isFinite(Ee)||On('"temperature" is in °C.'),(Ee<z.min||Ee>z.max)&&N.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${oa(Ee,z.min,z.max)}.`),ae.target=oa(Ee,z.min,z.max)}E.mode!=null&&(se.modes.includes(E.mode)||On(`${z.name} modes: ${se.modes.join(", ")}.`),ae.mode=E.mode),E.fan!=null&&(se.fans.includes(E.fan)||On(`${z.name} fan speeds: ${se.fans.join(", ")}.`),ae.fan=E.fan),E.on!=null?ae.on=!!E.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(z.id,ae),$.push(z))}return $.length||On('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:$,notes:N}}function R(E){const U=g(E.scene??""),N=e.scenes.find($=>$.id===E.scene||g($.name)===U);return N||On(`No scene "${E.scene}". Scenes: ${e.scenes.map($=>`${$.name} [${$.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function M(E,U,N){return[...E.map(z=>N==="light"?`${r.get(z.room)} · ${z.name}: ${l(z)}`:`${r.get(z.room)} · ${z.name}: ${u(z)}`),...U].join(`
`)}function A(E,U){const N=E.map(se=>se.name),$=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const se=E.filter(qe=>o.lights[qe.id].on).length,ae=se===E.length?"On":se===0?"Off":"Set",Ee=o.lights[E[0].id],Ae=E.length===1&&Ee.on&&E[0].capabilities.includes("brightness")?` · ${af(Ee.brightness)}`:"";return`${ae}: ${$}${Ae}`}const z=o.acs[E[0].id];return z.on?`${$} → ${z.target}° ${z.mode}`:`Off: ${$}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:ec().map(E=>E.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},S=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:h(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Bo)},color:{type:"string",description:`#rrggbb or ${Object.keys(ko).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=m(E);return{text:M(U,N,"light")||N.join(`
`),summary:U.length?A(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:xf},fan:{type:"string",enum:yf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=y(E);return{text:M(U,N,"ac"),summary:A(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const U=R(E),N=e.lights.filter($=>o.lights[$.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map($=>`${$.name} (${l($)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const E=h2(t),U=(E.furniture||[]).map((N,$)=>({index:$,...N}));return{text:`${lf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+ec().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...E,furniture:U},null,1)}`,data:{plan:{...E,furniture:U},catalogue:ec()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:zo,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${cc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:lu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:au},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(E){const{plan:U,changes:N,warnings:$}=p2(t,E.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+($.length?`
Check: ${$.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:E.note||_2(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(E){const U=typeof E.plan=="string"?JSON.parse(E.plan):E.plan;for(const z of U?.furniture||[])delete z.index;const{plan:N,warnings:$}=m2(t,U);return{text:"Saved. The 3D model on the user's screen is updating now."+($.length?`
Check: ${$.join("; ")}.`:""),summary:E.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(E){E.room&&!e.rooms.some(z=>z.id===E.room)&&On(`No room "${E.room}".`);const U=await i?.(E.room||null);U||On("The 3D view cannot draw right now.");const[N,$]=U.split(",");return{image:{data:$,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${E.room?` of ${r.get(E.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(E,U)=>E.group==="read"||E.group==="control"&&U?.control!==!1||E.group==="edit"&&U?.edit!==!1;function b(E){return S.filter(U=>x(U,E)).map(({name:U,title:N,description:$,inputSchema:z,annotations:se})=>({name:U,title:N,description:$,inputSchema:z,annotations:se}))}async function T(E,U,N,$){const z=S.find(se=>se.name===E);if(!z)return I(`Unknown tool "${E}". Tools: ${b(N).map(se=>se.name).join(", ")}.`,`Unknown tool ${E}`);if(!x(z,N))return I(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const se=await z.run(U||{});z.group==="control"&&s?.({client:$,summary:se.summary});const ae=[];se.image&&ae.push({type:"image",...se.image}),ae.push({type:"text",text:se.text});const Ee={content:ae,isError:!1,summary:se.summary,quiet:se.quiet||!1};return se.data&&(Ee.structuredContent=se.data),se.savePlan&&(Ee.savePlan=se.savePlan),se.undo&&(Ee.undo=!0),Ee}catch(se){return!(se instanceof uu)&&!(se instanceof Rp)&&!(se instanceof SyntaxError)&&console.error(se),I(se.message,`${z.title} failed: ${se.message.length>80?`${se.message.slice(0,78)}…`:se.message}`)}}function I(E,U){return{content:[{type:"text",text:`Error: ${E}`}],isError:!0,summary:U}}function F(E,U,N,$){const[z,se,ae,Ee]=E,Ae=(Y,J)=>({text:`${Y}

${O(U)}`,summary:J,ok:!0}),qe=(Y,J=400)=>({text:`Not done: ${Y}

The guide with every link: ${U}`,status:J,ok:!1,summary:`Link refused: ${Y}`});try{if(z==="state"||!z)return{text:`${d()}

${O(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return qe("the owner has not allowed controlling devices through this link.",403);let Y;if(z==="light"){const J={lights:[se]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="toggle")J.toggle=!0;else if(ae==="brightness")J.brightness=Number(Ee);else if(Bo[ae])J.color_temperature=Bo[ae];else if(ae==="kelvin")J.color_temperature=Number(Ee);else if(ae==="color")J.color=Ee;else return qe(`unknown light action "${ae}".`);return Y=m(J),s?.({client:$,summary:A(Y.changed,"light")}),Ae(`Done.
${M(Y.changed,Y.notes,"light")}`,A(Y.changed,"light"))}if(z==="ac"){const J={acs:[se]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="temp")J.temperature=Number(Ee);else if(ae==="mode")J.mode=Ee;else if(ae==="fan")J.fan=Ee;else return qe(`unknown AC action "${ae}".`);return Y=y(J),s?.({client:$,summary:A(Y.changed,"ac")}),Ae(`Done.
${M(Y.changed,Y.notes,"ac")}`,A(Y.changed,"ac"))}if(z==="scene"){const J=R({scene:se});return s?.({client:$,summary:`Scene · ${J.name}`}),Ae(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(z==="room"||z==="all"){const J=z==="room"?se:"all",[ye,Qe]=z==="room"?[ae,Ee]:[se,ae];if(z==="all"&&ye==="off"){n.setAllLights(!1);for(const Fe of e.acs)n.setAC(Fe.id,{on:!1});return s?.({client:$,summary:"Everything off"}),Ae("Done. Every light and air conditioner is off.","Everything off")}if(ye==="lights"&&(Qe==="on"||Qe==="off")){Y=m({lights:[J],on:Qe==="on"});const Fe=`${Qe==="on"?"On":"Off"}: ${J==="all"?"all lights":`${r.get(J)||J} lights`}`;return s?.({client:$,summary:Fe}),Ae(`Done.
${M(Y.changed,Y.notes,"light")}`,Fe)}if(ye==="acs"&&(Qe==="on"||Qe==="off")){Y=y({acs:[J],on:Qe==="on"});const Fe=`${Qe==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${r.get(J)||J} ACs`}`;return s?.({client:$,summary:Fe}),Ae(`Done.
${M(Y.changed,Y.notes,"ac")}`,Fe)}}return qe(`"${E.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof uu||console.error(Y),qe(Y.message)}}const O=E=>`The home now:
${d()}

All actions: ${E}`;function D(E){const U=[E?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",E?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(E?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function k(E,U){const N=U?.control!==!1,$=U?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${E}/mcp\` (Streamable HTTP, no sign-in). Tools: ${b(U).map(se=>se.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${E}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${E}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${E}/api/tools\`; OpenAPI: \`${E}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${E}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${E}/do/state`,""),N){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${E}/do/all/lights/on`),z.push(`- All lights off: ${E}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${E}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${E}/do/all/off`);for(const se of e.scenes)z.push(`- Scene "${se.name}": ${E}/do/scene/${encodeURIComponent(se.id)}`);for(const se of e.rooms){const ae=e.lights.filter(Ae=>Ae.room===se.id),Ee=e.acs.filter(Ae=>Ae.room===se.id);if(!(!ae.length&&!Ee.length)){z.push("",`### ${se.name}`),ae.length>1&&z.push(`- All ${se.name} lights: on ${E}/do/room/${se.id}/lights/on · off ${E}/do/room/${se.id}/lights/off`);for(const Ae of ae){const qe=`${E}/do/light/${encodeURIComponent(Ae.id)}`,Y=[`on ${qe}/on`,`off ${qe}/off`];if(Ae.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])Y.push(`${J}% ${qe}/brightness/${J}`);if(Ae.capabilities.includes("temp"))for(const J of Object.keys(Bo))Y.push(`${J} white ${qe}/${J}`);if(Ae.capabilities.includes("color"))for(const J of Object.keys(ko))Y.push(`${J} ${qe}/color/${J}`);z.push(`- ${Ae.name} [${l(Ae)}]: ${Y.join(" · ")}`)}for(const Ae of Ee){const qe=`${E}/do/ac/${encodeURIComponent(Ae.id)}`,Y=n.acFeatures(Ae.id),J=[];for(let ye=Math.max(Ae.min,17);ye<=Math.min(Ae.max,28);ye++)J.push(`${ye}° ${qe}/temp/${ye}`);z.push(`- ${Ae.name} [${u(Ae)}]: on ${qe}/on · off ${qe}/off`),z.push(`  - temperature (switches it on): ${J.join(" · ")}`),z.push(`  - mode: ${Y.modes.map(ye=>`${ye} ${qe}/mode/${ye}`).join(" · ")}`),z.push(`  - fan: ${Y.fans.map(ye=>`${ye} ${qe}/fan/${ye}`).join(" · ")}`)}}}z.push("")}if($){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${E}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const se=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${se}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(lf,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(E){const{op:U,permissions:N,base:$,client:z}=E;switch(U){case"tools":return{tools:b(N)};case"call":return T(E.tool,E.arguments,N,z);case"guide":return{text:k($,N)};case"instructions":return{text:D(N)};case"link":return F(E.path||[],$,N,z);default:return{error:`Unknown request ${U}`}}}}}const _2=n=>n.charAt(0).toUpperCase()+n.slice(1),lf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,x2=720,cf=360,uf=480,y2=600;function M2(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(uf,Math.max(cf,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=x2&&n>e*.8){const s=Math.min(uf,Math.max(cf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=y2&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const S2=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function b2(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const w2=900;let tc=0,df=0;function E2(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function hf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function ff(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const nc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function T2(){const n=E2();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(hf(n)){ff(n,e),tc=i+w2,nc(t);return}if(i<tc){nc(t);return}e!=="pointermove"&&i-df>1e3&&(df=i,ff(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<tc||hf(n))&&nc(t)},{capture:!0,passive:!1})}}nu();const ic=[62,50],lo=document.getElementById("app");Zn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Zn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function sc(){const n=document.body.appendChild(_("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function A2(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function C2(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function jo(n,e){console.error(e),lo.replaceChildren(_("div.fatal",_("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",_("code",String(e?.message||e)))),String(e?.message||e)}async function R2(){let n,e;try{e=await fu(),n=pu(structuredClone(e))}catch(T){jo("Could not open this home",T);return}const t=y0(n);Kp(n);const i=[...n.lights,...n.acs].some(ai);if(!t.restored&&!i){const T=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];T&&t.applyScene(T.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=u2(lo,n,t,{onFocus:T=>s?.focus(T),onMenu:(T,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")A2("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:F,ok:O}=kb();o.setKioskIcon(F),o.toast(O?F?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):C2()}}});try{let T=function(F){if(F.kind==="ac"||F.kind==="group"){o.openSheet({kind:F.kind,id:F.id});return}const O=t.lightCfg.get(F.id);if(O.dumb||O.plate&&!ai(O)){I(F);return}o.openSheet({kind:"light",id:F.id})},I=function(F){if(F)if(F.kind==="light"){const O=t.lightCfg.get(F.id);if(O.dumb){const D=O.poweredBy&&t.lightCfg.get(O.poweredBy);D&&s.highlight(D.id),o.toast(D?`${O.name} is powered by ${D.name}${ai(D)?"":" (a plain switch)"}`:`${O.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(O.plate&&!ai(O)){s.highlight(O.id,2);const D=n.lights.filter(k=>k.poweredBy===O.id).map(k=>k.name);o.toast(`${O.name} is a plain switch${D.length?` for ${D.join(", ")}`:""}`);for(const k of n.lights)k.poweredBy===O.id&&s.highlight(k.id,2);return}o.confirmPower(O,!t.state.lights[F.id].on,()=>{t.toggleLight(F.id);for(const D of n.lights)D.poweredBy===F.id&&s.highlight(D.id,2)})}else F.kind==="ac"?o.openSheet(F):F.kind==="room"&&o.selectRoom(F.id)};s=gp(o.canvas,n,t,{level:P2(n),onLevel(F){o.levelShown(F);try{localStorage.setItem(Lp(n),F)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onPick:F=>I(F),onAmbiguous:(F,O,D)=>o.choose(F,O,k=>D==="hold"?T(k):I(k),{onHover:k=>{k?.kind==="light"&&s.highlight(k.id,1.2)}}),onHold:F=>T(F)})}catch(T){jo("3D view failed to start",T);return}o.attach(s),Bb(),i0(n,(T,I)=>s.setPresence(T,I));let r=new Map;Fy(n,{sources(T){o.setTimerSources(T);const I=new Map;for(const[F,O]of T)I.set(O.entity,[...I.get(O.entity)||[],F]);r=new Map;for(const F of I.values()){const O=F.filter(D=>!n.lights.find(k=>k.id===D)?.plate);for(const D of O.length?O:F)r.set(D,!0)}},tick(T){o.setTimers(T),s.setTimers(new Map([...T].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[T,I]=a.split(",").map(Number);s.setSun({azimuth:T,elevation:I})}else n0(T=>s.setSun(T));const l=e0(n).map((T,I)=>({...T,color:Ca[I%Ca.length]}));l.length&&(s.setGroups(l),o.setGroups(l,{toggle:(T,I)=>t0(T.id,I).catch(F=>o.toast(`${T.name}: ${F.message||F}`)),show:(T,I)=>s.showGroup(T.id,I)}));const u=document.documentElement,[c,f,d,h]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(h?{x:c,y:f,width:d,height:h}:null),v=null,p=innerWidth>=600;function m(){if(!Zn)return;const T=M2(innerWidth,innerHeight,g,fp()),I=innerWidth>=600;if(v&&I&&!p&&s.intro(),p=I,S2(v,T))return;const F=v&&v.kind!==T.kind;v=T,u.classList.toggle("split",T.kind==="split"),u.classList.toggle("table",T.kind==="table");for(const[O,D]of[["--split-start",T.start],["--split-end",T.end]])D==null?u.style.removeProperty(O):u.style.setProperty(O,`${Math.round(D)}px`);F&&(o.relayout(),A())}li.setFold=T=>{g=T||null,m()},window.addEventListener("house3d:layout",m),window.addEventListener("resize",m),m();const y=n.levels.length>1?44:0,R=n.hideRoomList===!0;u.classList.toggle("no-list",R);const M=n.scenesDock;u.dataset.dock=M;function A(){const T=Zn?50+sc():ic[0],I=innerWidth<600;R&&I?s.setInsets(sc()+104,y+86):R&&M==="top"?s.setInsets(T+84,y):R&&M==="bottomRight"?s.setInsets(T,y+90):R?s.setInsets(T,y,M==="rail"?84:112):Zn?s.setInsets(50+sc(),(v?.kind==="stack"?36:0)+y):s.setInsets(ic[0],ic[1]+y)}A(),new ResizeObserver(()=>Zn?A():s.resize()).observe(o.canvas);const P=()=>{s.setRunning(!0),s.intro()},B=()=>{s.setRunning(!1)};if(li.shown=P,li.hidden=()=>{B(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},li.setNotch=T=>o.setNotch(T),Zn){let T=null;window.addEventListener("pointerdown",I=>{const F=v?.kind==="split"?v.end:0;T=I.clientX>=F&&I.clientX-F<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const F=T&&I.clientX-T.x>56&&Math.abs(I.clientY-T.y)<80;T=null,F&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{T=null},!0)}li.applyRemote=T=>t.applyRemote(T),t.onSettled=Jp,jp(T=>t.applyRemote(T)),li.adopt=T=>t.adopt(T),li.share=()=>t.share(),li.widget=T=>{t.source="Widget";try{for(const I of[].concat(T))b2(t,n,I)}finally{t.source=null}},li.openDevice=T=>{t.acCfg.has(T)?o.openSheet({kind:"ac",id:T}):t.lightCfg.has(T)?o.openSheet({kind:"light",id:T}):n.rooms.some(I=>I.id===T)&&(o.closeSheet(),o.selectRoom(T))};const S=v2({store:t,config:n,raw:e,render:T=>L2(n,t,T),onAction:({client:T,summary:I})=>{I&&o.toast(I,T||"AI")}});li.agent=async T=>{t.source=T.client||"AI";try{return JSON.stringify(await S.handle(T))}finally{t.source=null}},li.agentLive=T=>o.setAgentLive(!!T),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,li.openAtLogin=T=>{},t.onDeviceError=(T,I)=>{const F=t.lightCfg.get(T)?.name||t.acCfg.get(T)?.name||T;o.toast(`${F}: ${I}`)};const x=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?B():x());for(const T of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(T,x,{passive:!0});const b=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(b)?o.openSheet({kind:"ac",id:b}):t.lightCfg.has(b)&&o.openSheet({kind:"light",id:b}),P(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const Lp=n=>`house.level:${n.name}`;function P2(n){try{return localStorage.getItem(Lp(n))}catch{return null}}async function L2(n,e,t){const i=_("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=_("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=gp(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}T2();const ra=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";ra==="editor"?(document.documentElement.classList.add("mode-editor"),mr(()=>import("./editor-C0enNAtd.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(lo)).catch(n=>jo("Editor failed to start",n))):ra==="scan"?(document.documentElement.classList.add("mode-scan"),mr(()=>import("./scan-D7ifzdkP.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(lo)).catch(n=>jo("Scan page failed to start",n))):ra==="agent"?mr(()=>import("./console-CIdESNaq.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(lo)).catch(n=>jo("AI Access failed to start",n)):ra==="island"?(document.documentElement.classList.add("mode-island"),mr(()=>import("./island-C_OClHbc.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(lo)).catch(n=>console.error(n))):R2();export{y0 as A,ma as B,et as C,Aa as F,I2 as L,Xn as M,Ts as Q,rd as R,U2 as S,r0 as W,g0 as a,F2 as b,_f as c,fu as d,hu as e,Zn as f,cn as g,_ as h,De as i,ai as j,gp as k,p0 as l,Ry as m,pu as n,l0 as o,qn as p,li as q,c0 as r,f0 as s,O2 as t,k2 as u,vM as v,_M as w,zo as x,cc as y,N2 as z};

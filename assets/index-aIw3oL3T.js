const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-Cxf0TeiV.js","./editor-j_BiE2LQ.css","./scan-zqGcZ7Hd.js","./scan-DrPONqNR.css","./console-CHB9SpFC.js","./console-keppEKOa.css","./island-D2kdTpFH.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ip="modulepreload",Up=function(n,e){return new URL(n,e).href},Qu={},mr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=Up(c,i),c in Qu)return;Qu[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===c&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":Ip,f||(g.as="script"),g.crossOrigin="",g.href=c,u&&g.setAttribute("nonce",u),document.head.appendChild(g),f)return new Promise((v,p)=>{g.addEventListener("load",v),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},du="homeassistant";function cn(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const aa=(n,e,t)=>Math.min(t,Math.max(e,n)),Np=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(aa(i,0,255)).toString(16).padStart(2,"0")).join(""),Fp=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},Ua=n=>!n||n.state==="unavailable"||n.state==="unknown";function df(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const Op=["auto","low","medium","high","turbo"],kp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function hf(n=[]){const e={};for(const[t,i]of Object.entries(kp)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function Bp(n){if(Ua(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:aa(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=aa(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=aa(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Np(...e.rgb_color)),t}function zp(n){if(Ua(n))return null;const e=n.attributes||{},t=df(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=hf(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:Op.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function Hp(n){if(Ua(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const ed="script.light_soft_fade",Gp=.6;function Vp([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function Wp(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=Vp(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function $p(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,h={},g=o)=>[g,d,{...r,...h}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const h=Fp(e.color);if(h&&(d.rgb_color=h),!Object.keys(d).length&&e.on!==!0)return[];const g=Object.keys(d).length&&s?.[ed]?Wp(e,i,h,t):null;return g?[["script","turn_on",{entity_id:ed,variables:{lights:n,to:g,seconds:Gp}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=df(l.hvac_modes),c=hf(l.fan_modes),f=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",h=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",g=e.mode||(d?h:t?.mode)||h,v=u[g]||Object.values(u)[0];v&&f.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(e.target)&&f.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&f.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&f.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&f.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return f}const Wo=new Map;function Xp(n){Wo.clear();const e=t=>t?.service===du&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Wo.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Wo.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function qp({id:n,patch:e,state:t}){const i=Wo.get(n),s=cn();if(!i?.entity||!s)return;const o=$p(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const ff=new Set,Yp=n=>{ff.add(n)};function Kp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=cn();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of Wo){const f=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,h=t.get(u);if(ff.delete(u)||i||!h||h.s!==f||h.t!==d)if(t.set(u,{s:f,t:d}),c.kind==="light"){const p=Bp(f);p&&(a.lights[u]=p,l=!0)}else{const p=f?zp(f):null,m=p?{...p.ac}:{},y=Hp(d);y!=null&&(m.roomTemp=y),Object.keys(m).length&&(a.acs[u]=m,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function Zp(){const n=cn();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:du,id:i,name:a.friendly_name||i,room:e(i),online:!Ua(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(f=>f!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(f=>["hs","xy","rgb","rgbw","rgbww"].includes(f))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const oc="house3d-data";async function pf(){const n=cn();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:oc}))?.house3d_plan||null}catch{return null}}async function rc(n){const e=cn();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:oc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:oc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function Jp(n){const e=cn();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===du&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function jp(n,e){const t=cn();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function Qp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=cn()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const an=n=>cn()?.states?.[n]||null;function td(n){const e=cn();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function gr(n,e,t={}){const i=cn();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function ss(n,e,t={},i=null){const s=cn();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function e0(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=cn()?.states;if(l)for(const u of i){const c=l[u.distance];let f=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?f/=100:d==="mm"?f/=1e3:d==="ft"&&(f*=.3048);const h={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(f)?Math.round(f*20)/20:null,inBed:o(l[u.inBed])},g=JSON.stringify(h);s.get(u.id)!==g&&(s.set(u.id,g),e(u.id,h))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const ac=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],t0=["switch","outlet"],n0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],P2=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],i0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],s0=["curtain","shutter"],o0=n=>n0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),r0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},nd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],a0={switch:1.2,outlet:.3},vr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},l0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},c0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},id={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function u0([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in vr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??c0[o.type])+.04,a=l0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],f=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(f)>r/2||Math.abs(d)>a/2)continue;const h=typeof vr[o.type]=="function"?vr[o.type](o):vr[o.type];(!s||h>s.top)&&(s={type:o.type,top:h})}return s}function sd([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,f,d,h,[g,v],p]of u)for(let m=c+.1;m<=f-.1+1e-6;m+=a){const[y,R]=h==="x"?[m,d]:[d,m];if(s(y+g*.06,R+v*.06)||o(y,R))continue;const M=Math.hypot(n-y,e-R);(!r||M<r.d)&&(r={d:M,pos:[Math.round(y*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const od=["north","south","east","west"];class lc extends Error{}const cc=ac,Qo=["tuya","link","sensor"];function d0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ri=n=>!!d0(n),L2={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},zo=["oak","walnut","tile","stone","marble","carpet","paving","grass"],va=.3;function hu(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function fu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await pf();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new lc(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new lc(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function D2(){return pu(await fu())}function pn(n,e){if(!n)throw new lc(e)}const _r=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function pu(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(x,S)=>{pn(typeof x=="string"&&x,`${S} is missing an "id"`),pn(!e.has(x),`Duplicate id "${x}"`),e.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=hu(n).map(x=>{pn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const S=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,T={id:x.id,name:x.name||x.id,wallHeight:S,elevation:o,wallColor:[x.wallColor,n.wallColor].find(I=>typeof I=="string"&&/^#[0-9a-f]{6}$/i.test(I))||null};return o+=S+va,T}),a=r[0].id,l=(x,S)=>x.level==null?a:(pn(s.has(x.level),`${S} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{t(x.id,"A room"),pn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[S,T,I,F]=x.rect;return pn(I>0&&F>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:S,z:T,w:I,d:F,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),f=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const S=x.partOf?f.get(x.partOf):x;pn(S,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:S.id,part:x.id,name:S.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?S.floor:x.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const d=[...f.values()].map(x=>{const S=u.filter(L=>L.id===x.id),T=Math.min(...S.map(L=>L.x)),I=Math.min(...S.map(L=>L.z)),F=Math.max(...S.map(L=>L.x+L.w)),O=Math.max(...S.map(L=>L.z+L.d));return{id:x.id,name:x.name,x:T,z:I,w:F-T,d:O-I,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),h=new Set(d.map(x=>x.id)),g=new Map(c.map(x=>[x.id,x.partOf||x.id])),v=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,S)=>(pn(_r(x.from)&&_r(x.to),`Opening #${S+1} needs "from" and "to" points`),pn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${S+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${S+1}`)})),m=(n.lights||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};return t(S.id,"A light"),pn(h.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),pn(ac.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${ac.join(", ")})`),pn(_r(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:v.get(S.room),...R(S)}}),y=new Set(m.map(x=>x.id));for(const x of m)pn(!x.poweredBy||y.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),pn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function R(x){const S=t0.includes(x.type),T=!!(x.link?.id||x.tuya?.deviceId),I=s0.includes(x.type),F={plate:S,dumb:!S&&!I&&!T&&(!!x.poweredBy||nd.includes(x.type)),device:nd.includes(x.type),poweredBy:x.poweredBy||null};if(S){F.capabilities=[];const O=sd(x.pos,u.filter(L=>L.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot),F.y=x.y??a0[x.type]}if(i0.includes(x.type)){const O=sd(x.pos,u.filter(L=>L.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot)}if((F.dumb||F.device)&&!I&&(F.capabilities=[]),I&&(F.cover=!0),x.type==="tv"&&(F.color=x.color||"#7fb0ff"),x.type==="washer"&&(F.color=x.color||"#9cc8ff"),x.type==="dryer"&&(F.color=x.color||"#ffb27a"),x.type==="bike"&&(F.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(F.color=x.color||"#4dff9a"),id[x.type]&&x.ySnap!==!1){const O=u0(x.pos,n.furniture||[],x.level);O&&(F.surface=O,F.y=Math.round((O.top+id[x.type](x))*1e3)/1e3)}return F}const M=(n.acs||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};t(S.id,"An AC"),pn(h.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),pn(_r(S.pos),`AC "${S.id}" needs "pos": [x, z]`),pn(od.includes(S.wall),`AC "${S.id}" needs "wall": one of ${od.join(", ")}`);const T=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",I=n.wallHeight??2.6,F={thermostat:1.5,cassette:I,ducted:I,floor:0,ac:2.2}[T];return{...S,name:S.name||S.id,type:T,y:S.y??F,min:S.min??16,max:S.max??30,level:v.get(S.room)}}),A=(n.scenes||[]).map(x=>(pn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),P=(n.furniture||[]).map((x,S)=>{const T=l(x,`Furniture #${S+1}`),I=r.find(F=>F.id===T).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:T,height:I+va}:{...x,level:T}}),B=x=>({minX:Math.min(...x.map(S=>S.x)),minZ:Math.min(...x.map(S=>S.z)),maxX:Math.max(...x.map(S=>S.x+S.w)),maxZ:Math.max(...x.map(S=>S.z+S.d))}),b=B(d);for(const x of r){const S=d.filter(T=>T.level===x.id);x.bounds=S.length?B(S):b}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:P,lights:m,acs:M,scenes:A,bounds:b}}const I2=!1,rd=new URLSearchParams(location.search),h0=rd.get("platform")||(rd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Zn=h0==="ios",mf=()=>!!cn();function U2(){}function N2(){}const ai=window.house=window.house||{};async function f0(n,e={}){if(n==="command")return qp(e);if(n==="services.info")return{homeassistant:{connected:mf(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Zp(),errors:{}};if(n==="savePlan")return await rc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const ad="house-control:state:v1",gf=["cool","heat","dry","fan","auto"],vf=["auto","low","medium","high","turbo"],p0=["swing","l1","l2","l3","l4","l5","off"],ja=(n,e,t)=>Math.min(t,Math.max(e,n));function m0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const _f=n=>!n.plate&&!n.dumb&&!n.device,Qa=n=>_f(n)&&!n.critical;function g0(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function v0(n){const e=new Set,t=new Map(n.lights.map(L=>[L.id,L])),i=new Map(n.acs.map(L=>[L.id,L])),s={lights:{},acs:{},scene:null};for(const L of n.lights)s.lights[L.id]=m0(L);for(const L of n.acs)s.acs[L.id]=g0(L,n.outdoorTemp);const o={};let r=!1;try{const L=JSON.parse(localStorage.getItem(ad)||"null");if(L&&L.home===n.name){for(const[k,E]of Object.entries(L.lights||{}))s.lights[k]&&Object.assign(s.lights[k],E);for(const[k,E]of Object.entries(L.acs||{}))s.acs[k]&&Object.assign(s.acs[k],E);for(const[k,E]of Object.entries(L.features||{}))s.acs[k]&&(o[k]=E);s.scene=L.scene||null,r=!0}}catch{}for(const L of n.lights)o0(L)&&Object.assign(s.lights[L.id],r0(L));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(ad,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(L=>L.dumb&&L.poweredBy);function c(){for(const L of u)s.lights[L.id].on=!!s.lights[L.poweredBy]?.on}function f(L){c();for(const k of e)k(L);L.type!=="tick"&&(l(),F(),L.adopted||(s.lights,s.acs,s.scene,L.source??O.source,void 0))}const d={light:300,ac:900},h=new Map,g={light:2500,ac:6e3},v=new Map,p=L=>typeof L=="string"&&/^#[0-9a-f]{6}$/i.test(L)?[1,3,5].map(k=>parseInt(L.slice(k,k+2),16)):null,m=(L,k,E)=>{if(L===k)return!0;if(typeof L=="number"&&typeof k=="number")return Math.abs(L-k)<(E==="temp"?60:E==="target"?.5:.015);const U=p(L),N=p(k);return!!(U&&N&&U.every(($,z)=>Math.abs($-N[z])<=8))};function y(L,k){const E=v.get(L)||{want:{},timer:0};Object.assign(E.want,k),clearTimeout(E.timer),E.timer=0,v.set(L,E)}function R(L,k){const E=v.get(k);E&&(clearTimeout(E.timer),E.timer=setTimeout(()=>{v.get(k)===E&&v.delete(k),O.onSettled?.(k)},g[L]))}function M(L,k){const E=v.get(L);if(!E)return k;const U={};for(const[N,$]of Object.entries(k))N in E.want?m($,E.want[N],N)&&(delete E.want[N],U[N]=$):U[N]=$;return U}function A(L,k,E){if(!mf())return Promise.resolve();const U=L==="light"?s.lights[k]:s.acs[k],N=f0("command",{id:k,patch:E,state:{...U}});return Promise.race([N,new Promise($=>setTimeout($,2e4))])}function P(L,k,E,U){const N=h.get(k);if(N){N.pending={...N.pending,...E},N.before={...U,...N.before};return}const $={pending:null,before:null};h.set(k,$),B(L,k,E,U,$)}function B(L,k,E,U,N){const $=performance.now();A(L,k,E).catch(z=>b(L,k,E,U,N,z)).then(()=>setTimeout(()=>{if(!N.pending){h.delete(k),R(L,k);return}const[z,oe]=[N.pending,N.before];N.pending=N.before=null,B(L,k,z,oe,N)},Math.max(0,d[L]-(performance.now()-$))))}function b(L,k,E,U,N,$){const z=L==="light"?s.lights[k]:s.acs[k];let oe=!1;for(const ae of $.detail?.failed||Object.keys(E))if(ae in E){if(N.pending&&ae in N.pending){N.before[ae]=U[ae];continue}z[ae]===E[ae]&&(z[ae]=U[ae],oe=!0)}oe&&f({type:L,id:k,reverted:!0}),O.onDeviceError?.(k,$.message)}function x(L,k){const E=t.get(L).capabilities,U={};return"on"in k&&(U.on=!!k.on),"brightness"in k&&E.includes("brightness")&&(U.brightness=ja(k.brightness,.05,1)),"temp"in k&&E.includes("temp")&&(U.temp=ja(k.temp,2200,6500),U.color=null),"color"in k&&E.includes("color")&&(U.color=k.color),U}function S(L,k,{remote:E=!1}={}){const U=s.lights[L];if(!U)return!1;const N=x(L,k),$=Object.fromEntries(Object.entries(N).filter(([oe,ae])=>U[oe]!==ae));if(!E&&t.get(L).tuya?.sceneSwitch&&"on"in N&&($.on=N.on),!Object.keys($).length)return!1;const z=Object.fromEntries(Object.keys($).map(oe=>[oe,U[oe]]));return Object.assign(U,N),E||(y(L,$),P("light",L,$,z)),!0}function T(L,k,{remote:E=!1}={}){const U=s.acs[L],N=i.get(L);if(!U)return!1;const $={...k};"target"in $&&($.target=ja(Math.round($.target),N.min,N.max)),!E&&$.on===!0&&!U.on&&($.idle=!1);const z=Object.fromEntries(Object.entries($).filter(([$e,Y])=>U[$e]!==Y));if(!Object.keys(z).length)return!1;const oe=Object.fromEntries(Object.keys(z).map($e=>[$e,U[$e]]));Object.assign(U,$);const{roomTemp:ae,idle:Te,...Re}=z;return!E&&Object.keys(Re).length&&(y(L,Re),P("ac",L,Re,oe)),!0}function I(L,k="lights"){const E=L[k]||{},U=Object.keys(k==="lights"?s.lights:s.acs),N=$=>k==="lights"?Qa(t.get($))?E["*"]?.on:void 0:i.get($)?.critical?void 0:E["*"]?.on;return U.filter($=>(E[$]?.on??N($))===!0)}function F(){const L=Object.entries(s.lights).filter(([E])=>_f(t.get(E))).map(([,E])=>E),k=Object.entries(s.acs).filter(([,E])=>E.on);return{lightsOn:L.filter(E=>E.on).length,lightsTotal:L.length,acOn:k.length,acTarget:k.length?k[0][1].target:null,acMode:k.length?k[0][1].mode:null}}const O={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:F,onDeviceError:null,source:null,acFeatures(L){return o[L]||{modes:gf,fans:vf,sleep:!0,eco:!0,swing:!0}},on(L){return e.add(L),()=>e.delete(L)},setLight(L,k){const E=t.get(L);if(E?.dumb){E.poweredBy&&"on"in k&&O.setLight(E.poweredBy,{on:k.on});return}S(L,k)&&(s.scene=null,f({type:"light",id:L}))},toggleLight(L){O.setLight(L,{on:!s.lights[L].on})},setAllLights(L){let k=!1;for(const E of Object.keys(s.lights))Qa(t.get(E))&&(k=S(E,{on:L})||k);k&&(s.scene=null,f({type:"bulk"}))},setAC(L,k){T(L,k)&&f({type:"ac",id:L})},sceneActive(L){const k=n.scenes.find(E=>E.id===L);return k?.toggle?I(k).some(E=>s.lights[E]?.on):s.scene===L},applyScene(L){const k=n.scenes.find(E=>E.id===L);if(k){if(k.toggle&&O.sceneActive(L)){for(const E of I(k))S(E,{on:!1});for(const E of I(k,"acs"))T(E,{on:!1});s.scene===L&&(s.scene=null),f({type:"bulk"});return}for(const E of Object.keys(s.lights)){if(t.get(E).dumb)continue;const U={...Qa(t.get(E))?k.lights["*"]||{}:{},...k.lights[E]||{}};!("color"in U)&&"temp"in U&&(U.color=null),S(E,U)}for(const E of Object.keys(s.acs)){const U={...i.get(E).critical?{}:k.acs["*"]||{},...k.acs[E]||{}};Object.keys(U).length&&T(E,U)}s.scene=L,f({type:"bulk",scene:L})}},share(){s.lights,s.acs,s.scene},adopt(L){let k=!1;for(const[U,N]of Object.entries(L.lights||{}))k=S(U,N,{remote:!0})||k;for(const[U,N]of Object.entries(L.acs||{}))k=T(U,N,{remote:!0})||k;const E=L.scene??null;E!==s.scene&&(s.scene=E,k=!0),k&&f({type:"bulk",remote:!0,adopted:!0,source:L.source||null})},applyRemote(L){let k=!1;for(const[E,U]of Object.entries(L.lights||{}))k=S(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(L.acs||{}))k=T(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(L.features||{}))!s.acs[E]||JSON.stringify(o[E])===JSON.stringify(U)||(o[E]=U,k=!0);k&&f({type:"bulk",remote:!0})}};return setInterval(()=>{let L=!1;for(const[k,E]of Object.entries(s.acs)){const U=i.get(k);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),$=E.on&&E.mode!=="fan"?E.target:N,z=E.on?.2:.1,oe=Math.abs($-E.roomTemp)<=z?$:E.roomTemp+Math.sign($-E.roomTemp)*z;oe!==E.roomTemp&&(E.roomTemp=Math.round(oe*10)/10,L=!0)}if(L){for(const k of e)k({type:"tick"});l()}},3e3),O}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="186",_0=0,ld=1,x0=2,$o=1,y0=2,Ho=3,Cs=0,ei=1,ui=2,Oi=0,Xo=1,_a=2,cd=3,ud=4,M0=5,ro=100,b0=101,S0=102,w0=103,E0=104,T0=200,A0=201,C0=202,R0=203,xf=204,yf=205,P0=206,L0=207,D0=208,I0=209,U0=210,N0=211,F0=212,O0=213,k0=214,uc=0,dc=1,hc=2,er=3,fc=4,pc=5,mc=6,gc=7,Mf=0,B0=1,z0=2,ki=0,gu=1,vu=2,_u=3,Na=4,xu=5,yu=6,Mu=7,bf=300,Rs=301,fo=302,el=303,tl=304,Fa=306,xa=1e3,Ji=1001,vc=1002,Rn=1003,H0=1004,xr=1005,vn=1006,nl=1007,ws=1008,oi=1009,Sf=1010,wf=1011,tr=1012,bu=1013,Bi=1014,Ui=1015,kn=1016,Su=1017,wu=1018,nr=1020,Ef=35902,Tf=35899,Af=1021,Cf=1022,yi=1023,ts=1026,Es=1027,Rf=1028,Eu=1029,Ps=1030,Tu=1031,Au=1033,la=33776,ca=33777,ua=33778,da=33779,_c=35840,xc=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Ec=37488,Tc=37489,ya=37490,Ac=37491,Cc=37808,Rc=37809,Pc=37810,Lc=37811,Dc=37812,Ic=37813,Uc=37814,Nc=37815,Fc=37816,Oc=37817,kc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,$c=36283,Xc=36284,Ma=36285,qc=36286,G0=3200,Yc=0,V0=1,hs="",gn="srgb",ba="srgb-linear",Sa="linear",Kt="srgb",il=7680,W0=519,$0=512,X0=513,q0=514,Cu=515,Y0=516,K0=517,Ru=518,Z0=519,Pf=35044,dd=35048,hd="300 es",Ni=2e3,ir=2001;function J0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){const n=wa("canvas");return n.style.display="block",n}const fd={};function Ea(...n){const e="THREE."+n.shift();console.log(e,...n)}function Lf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function yt(...n){n=Lf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function zt(...n){n=Lf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function uo(...n){const e=n.join(" ");e in fd||(fd[e]=!0,yt(...n))}function Q0(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const em={[uc]:dc,[hc]:mc,[fc]:gc,[er]:pc,[dc]:uc,[mc]:hc,[gc]:fc,[pc]:er};class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pd=1234567;const qo=Math.PI/180,po=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function Pu(n,e){return(n%e+e)%e}function tm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nm(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function im(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function sm(n,e=1){return e-Math.abs(Pu(n,e*2)-e)}function om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function am(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lm(n,e){return n+Math.random()*(e-n)}function cm(n){return n*(.5-Math.random())}function um(n){n!==void 0&&(pd=n);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(n){return n*qo}function hm(n){return n*po}function fm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gm(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),f=o((e-i)/2),d=r((e-i)/2),h=o((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*f,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*f,a*u);break;case"ZXZ":n.set(l*f,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*h,a*u);break;case"YXY":n.set(l*h,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*h,a*c,a*u);break;default:yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ns={DEG2RAD:qo,RAD2DEG:po,generateUUID:ji,clamp:wt,euclideanModulo:Pu,mapLinear:tm,inverseLerp:nm,lerp:Yo,damp:im,pingpong:sm,smoothstep:om,smootherstep:rm,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:um,degToRad:dm,radToDeg:hm,isPowerOfTwo:fm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:Zt,denormalize:xi};class lt{static{lt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],d=o[r+0],h=o[r+1],g=o[r+2],v=o[r+3];if(f!==v||l!==d||u!==h||c!==g){let p=l*d+u*h+c*g+f*v;p<0&&(d=-d,h=-h,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){const y=Math.acos(p),R=Math.sin(y);m=Math.sin(m*y)/R,a=Math.sin(a*y)/R,l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a}else{l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a;const y=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=y,u*=y,c*=y,f*=y}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],f=o[r],d=o[r+1],h=o[r+2],g=o[r+3];return e[t]=a*g+c*f+l*h-u*d,e[t+1]=l*g+c*d+u*f-a*h,e[t+2]=u*g+c*h+a*d-l*f,e[t+3]=c*g-a*f-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),f=a(o/2),d=l(i/2),h=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"YXZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"ZXY":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"ZYX":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"YZX":this._x=d*c*f+u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f-d*h*g;break;case"XZY":this._x=d*c*f-u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f+d*h*g;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(o-u)*h,this._z=(r-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(c-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+u)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(o-u)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(r-s)/h,this._x=(o+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+l*u+r*f-a*c,this.y=i+l*c+a*u-o*f,this.z=s+l*f+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sl=new X,md=new vo;class St{static{St.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],R=s[4],M=s[7],A=s[2],P=s[5],B=s[8];return o[0]=r*v+a*y+l*A,o[3]=r*p+a*R+l*P,o[6]=r*m+a*M+l*B,o[1]=u*v+c*y+f*A,o[4]=u*p+c*R+f*P,o[7]=u*m+c*M+f*B,o[2]=d*v+h*y+g*A,o[5]=d*p+h*R+g*P,o[8]=d*m+h*M+g*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*r-a*u,d=a*l-c*o,h=u*o-r*l,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*u-c*i)*v,e[2]=(a*i-s*r)*v,e[3]=d*v,e[4]=(c*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=h*v,e[7]=(i*l-u*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(e,t)),this}rotate(e){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ol=new St,gd=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){const n={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Kt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Kt&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return uo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return uo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ba]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const It=vm();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Os;class _m{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=wa("canvas")),Os.width=e.width,Os.height=e.height;const s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xm=0;class Lu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(rl(s[r].image)):o.push(rl(s[r]))}else o=rl(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_m.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}let ym=0;const al=new X;class Pn extends Is{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=Ji,s=Ji,o=vn,r=ws,a=yi,l=oi,u=Pn.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ji(),this.name="",this.source=new Lu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=bf;Pn.DEFAULT_ANISOTROPY=1;class jt{static{jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],h=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(u+1)/2,M=(h+1)/2,A=(m+1)/2,P=(c+d)/4,B=(f+v)/4,b=(g+p)/4;return R>M&&R>A?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=B/i):M>A?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=P/s,o=b/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=B/o,s=b/o),this.set(i,s,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-v)/y,this.z=(d-c)/y,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mm extends Is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Pn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Mm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Df extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bm extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qt{static{Qt.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p)}set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=u,m[6]=c,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),o=1/ks.setFromMatrixColumn(e,1).length(),r=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=h+g*u,t[5]=d-v*u,t[9]=-a*l,t[2]=v-d*u,t[6]=g+h*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d+v*a,t[4]=g*a-h,t[8]=r*u,t[1]=r*f,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d-v*a,t[4]=-r*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=v-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=g*u-h,t[8]=d*u+v,t[1]=l*f,t[5]=v*u+d,t[9]=h*u-g,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=v-d*f,t[8]=g*f+h,t[1]=f,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=h*f+g,t[10]=d-v*f}else if(e.order==="XZY"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+v,t[5]=r*c,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*c,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,wm)}lookAt(e,t,i){const s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),os.crossVectors(i,ni),os.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),os.crossVectors(i,ni)),os.normalize(),yr.crossVectors(ni,os),s[0]=os.x,s[4]=yr.x,s[8]=ni.x,s[1]=os.y,s[5]=yr.y,s[9]=ni.y,s[2]=os.z,s[6]=yr.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],R=i[7],M=i[11],A=i[15],P=s[0],B=s[4],b=s[8],x=s[12],S=s[1],T=s[5],I=s[9],F=s[13],O=s[2],L=s[6],k=s[10],E=s[14],U=s[3],N=s[7],$=s[11],z=s[15];return o[0]=r*P+a*S+l*O+u*U,o[4]=r*B+a*T+l*L+u*N,o[8]=r*b+a*I+l*k+u*$,o[12]=r*x+a*F+l*E+u*z,o[1]=c*P+f*S+d*O+h*U,o[5]=c*B+f*T+d*L+h*N,o[9]=c*b+f*I+d*k+h*$,o[13]=c*x+f*F+d*E+h*z,o[2]=g*P+v*S+p*O+m*U,o[6]=g*B+v*T+p*L+m*N,o[10]=g*b+v*I+p*k+m*$,o[14]=g*x+v*F+p*E+m*z,o[3]=y*P+R*S+M*O+A*U,o[7]=y*B+R*T+M*L+A*N,o[11]=y*b+R*I+M*k+A*$,o[15]=y*x+R*F+M*E+A*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],h=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*h-u*d,R=a*h-u*f,M=a*d-l*f,A=r*h-u*c,P=r*d-l*c,B=r*f-a*c;return t*(v*y-p*R+m*M)-i*(g*y-p*A+m*P)+s*(g*R-v*A+m*B)-o*(g*M-v*P+p*B)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],h=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*a-i*r,R=t*l-s*r,M=t*u-o*r,A=i*l-s*a,P=i*u-o*a,B=s*u-o*l,b=c*v-f*g,x=c*p-d*g,S=c*m-h*g,T=f*p-d*v,I=f*m-h*v,F=d*m-h*p,O=y*F-R*I+M*T+A*S-P*x+B*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=(a*F-l*I+u*T)*L,e[1]=(s*I-i*F-o*T)*L,e[2]=(v*B-p*P+m*A)*L,e[3]=(d*P-f*B-h*A)*L,e[4]=(l*S-r*F-u*x)*L,e[5]=(t*F-s*S+o*x)*L,e[6]=(p*M-g*B-m*R)*L,e[7]=(c*B-d*M+h*R)*L,e[8]=(r*I-a*S+u*b)*L,e[9]=(i*S-t*I-o*b)*L,e[10]=(g*P-v*M+m*y)*L,e[11]=(f*M-c*P-h*y)*L,e[12]=(a*x-r*T-l*b)*L,e[13]=(t*T-i*x+s*b)*L,e[14]=(v*R-g*A-p*y)*L,e[15]=(c*A-f*R+d*y)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,f=a+a,d=o*u,h=o*c,g=o*f,v=r*c,p=r*f,m=a*f,y=l*u,R=l*c,M=l*f,A=i.x,P=i.y,B=i.z;return s[0]=(1-(v+m))*A,s[1]=(h+M)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(h-M)*P,s[5]=(1-(d+m))*P,s[6]=(p+y)*P,s[7]=0,s[8]=(g+R)*B,s[9]=(p-y)*B,s[10]=(1-(d+v))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=ks.set(s[0],s[1],s[2]).length();const a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();o<0&&(r=-r),pi.copy(this);const u=1/r,c=1/a,f=1/l;return pi.elements[0]*=u,pi.elements[1]*=u,pi.elements[2]*=u,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2*o/(t-e),f=2*o/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(l)g=o/(r-o),v=r*o/(r-o);else if(a===Ni)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===ir)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(l)g=1/(r-o),v=r/(r-o);else if(a===Ni)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===ir)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ks=new X,pi=new Qt,Sm=new X(0,0,0),wm=new X(1,1,1),os=new X,yr=new X,ni=new X,_d=new Qt,xd=new vo;class fs{constructor(e=0,t=0,i=0,s=fs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-wt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,h),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fs.DEFAULT_ORDER="XYZ";let Du=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0;const yd=new X,Bs=new vo,Gi=new Qt,Mr=new X,Eo=new X,Tm=new X,Am=new vo,Md=new X(1,0,0),bd=new X(0,1,0),Sd=new X(0,0,1),wd={type:"added"},Cm={type:"removed"},zs={type:"childadded",child:null},ll={type:"childremoved",child:null};class xn extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new X,t=new fs,i=new vo,s=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new St}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Eo,Mr,this.up):Gi.lookAt(Mr,Eo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),zs.child=e,this.dispatchEvent(zs),zs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),f=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new X(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rm={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(u,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),h=.02,g=.005;u.inputState.pinching&&d>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},br={h:0,s:0,l:0};function ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=It.workingColorSpace){if(e=Pu(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=ul(r,o,e+1/3),this.g=ul(r,o,e),this.b=ul(r,o,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(o){o!==void 0&&parseFloat(o)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=If[e.toLowerCase()];return i!==void 0?this.setHex(i,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return It.workingToColorSpace(Un.copy(this),e),Math.round(wt(Un.r*255,0,255))*65536+Math.round(wt(Un.g*255,0,255))*256+Math.round(wt(Un.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,o=Un.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const f=r-a;switch(u=c<=.5?f/(r+a):f/(2-r-a),r){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=gn){It.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,s=Un.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(br);const i=Yo(rs.h,br.h,t),s=Yo(rs.s,br.s,t),o=Yo(rs.l,br.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new et;et.NAMES=If;class Pm extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new X,Vi=new X,dl=new X,Wi=new X,Hs=new X,Gs=new X,Ed=new X,hl=new X,fl=new X,pl=new X,ml=new jt,gl=new jt,vl=new jt;class di{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){mi.subVectors(s,t),Vi.subVectors(i,t),dl.subVectors(e,t);const r=mi.dot(mi),a=mi.dot(Vi),l=mi.dot(dl),u=Vi.dot(Vi),c=Vi.dot(dl),f=r*u-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,h=(u*l-a*c)*d,g=(r*c-a*l)*d;return o.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,i),vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ml,o.x),r.addScaledVector(gl,o.y),r.addScaledVector(vl,o.z),r}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Vi.subVectors(e,t),mi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),mi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return di.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;Hs.subVectors(s,i),Gs.subVectors(o,i),hl.subVectors(e,i);const l=Hs.dot(hl),u=Gs.dot(hl);if(l<=0&&u<=0)return t.copy(i);fl.subVectors(e,s);const c=Hs.dot(fl),f=Gs.dot(fl);if(c>=0&&f<=c)return t.copy(s);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(Hs,r);pl.subVectors(e,o);const h=Hs.dot(pl),g=Gs.dot(pl);if(g>=0&&h<=g)return t.copy(o);const v=h*u-l*g;if(v<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Gs,a);const p=c*g-h*f;if(p<=0&&f-c>=0&&h-g>=0)return Ed.subVectors(o,s),a=(f-c)/(f-c+(h-g)),t.copy(s).addScaledVector(Ed,a);const m=1/(p+v+d);return r=v*m,a=d*m,t.copy(i).addScaledVector(Hs,r).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),wr.subVectors(this.max,To),Vs.subVectors(e.a,To),Ws.subVectors(e.b,To),$s.subVectors(e.c,To),as.subVectors(Ws,Vs),ls.subVectors($s,Ws),ms.subVectors(Vs,$s);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-ms.z,ms.y,as.z,0,-as.x,ls.z,0,-ls.x,ms.z,0,-ms.x,-as.y,as.x,0,-ls.y,ls.x,0,-ms.y,ms.x,0];return!_l(t,Vs,Ws,$s,wr)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,Vs,Ws,$s,wr))?!1:(Er.crossVectors(as,ls),t=[Er.x,Er.y,Er.z],_l(t,Vs,Ws,$s,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new X,new X,new X,new X,new X,new X,new X,new X],gi=new X,Sr=new bi,Vs=new X,Ws=new X,$s=new X,as=new X,ls=new X,ms=new X,To=new X,wr=new X,Er=new X,gs=new X;function _l(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){gs.fromArray(n,o);const a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),u=t.dot(gs),c=i.dot(gs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const mn=new X,Tr=new lt;let Lm=0;class Qn extends Is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pf,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Uf extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Nf extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Dm=new bi,Ao=new X,xl=new X;class lr{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Dm.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const t=Ao.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(xl)),this.expandByPoint(Ao.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Im=0;const li=new Qt,yl=new xn,Xs=new X,ii=new bi,Co=new bi,En=new X;class fn extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J0(e)?Nf:Uf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new St().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];ii.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ii.min,Co.min),ii.expandByPoint(En),En.addVectors(ii.max,Co.max),ii.expandByPoint(En)):(ii.expandByPoint(Co.min),ii.expandByPoint(Co.max))}ii.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)En.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(En));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)En.fromBufferAttribute(a,u),l&&(Xs.fromBufferAttribute(e,u),En.add(Xs)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new X,l[b]=new X;const u=new X,c=new X,f=new X,d=new lt,h=new lt,g=new lt,v=new X,p=new X;function m(b,x,S){u.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,S),d.fromBufferAttribute(o,b),h.fromBufferAttribute(o,x),g.fromBufferAttribute(o,S),c.sub(u),f.sub(u),h.sub(d),g.sub(d);const T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),p.copy(f).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(T),a[b].add(v),a[x].add(v),a[S].add(v),l[b].add(p),l[x].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,x=y.length;b<x;++b){const S=y[b],T=S.start,I=S.count;for(let F=T,O=T+I;F<O;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const R=new X,M=new X,A=new X,P=new X;function B(b){A.fromBufferAttribute(s,b),P.copy(A);const x=a[b];R.copy(x),R.sub(A.multiplyScalar(A.dot(x))).normalize(),M.crossVectors(P,x);const T=M.dot(l[b])<0?-1:1;r.setXYZW(b,R.x,R.y,R.z,T)}for(let b=0,x=y.length;b<x;++b){const S=y[b],T=S.start,I=S.count;for(let F=T,O=T+I;F<O;F+=3)B(e.getX(F+0)),B(e.getX(F+1)),B(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,u=new X,c=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let h=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*c;for(let m=0;m<c;m++)d[g++]=u[h++]}return new Qn(d,c,f)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const h=u[f];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],f=o[u];for(let d=0,h=f.length;d<h;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const f=r[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ff{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Gn=new X;class Fi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ml=new X,Um=new X,Nm=new St;class ds{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ml.subVectors(i,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ml),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Fm=0;class _o extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Xo,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xf,this.blendDst=yf,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ds().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sr extends _o{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qs;const Ro=new X,Ys=new X,Ks=new X,Zs=new lt,Po=new lt,Of=new Qt,Ar=new X,Lo=new X,Cr=new X,Td=new lt,bl=new lt,Ad=new lt;class Ta extends xn{constructor(e=new sr){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ff(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Fi(i,3,0,!1)),qs.setAttribute("uv",new Fi(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Ks.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Rr(Ar.set(-.5,-.5,0),Ks,r,Ys,s,o),Rr(Lo.set(.5,-.5,0),Ks,r,Ys,s,o),Rr(Cr.set(.5,.5,0),Ks,r,Ys,s,o),Td.set(0,0),bl.set(1,0),Ad.set(1,1);let a=e.ray.intersectTriangle(Ar,Lo,Cr,!1,Ro);if(a===null&&(Rr(Lo.set(-.5,.5,0),Ks,r,Ys,s,o),bl.set(0,1),a=e.ray.intersectTriangle(Ar,Cr,Lo,!1,Ro),a===null))return;const l=e.ray.origin.distanceTo(Ro);l<e.near||l>e.far||t.push({distance:l,point:Ro.clone(),uv:di.getInterpolation(Ro,Ar,Lo,Cr,Td,bl,Ad,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rr(n,e,t,i,s,o){Zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Po.x=o*Zs.x-s*Zs.y,Po.y=s*Zs.x+o*Zs.y):Po.copy(Zs),n.copy(e),n.x+=Po.x,n.y+=Po.y,n.applyMatrix4(Of)}const Xi=new X,Sl=new X,Pr=new X,Lr=new X;class kf{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sl.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Sl);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Pr),a=Lr.dot(this.direction),l=-Lr.dot(Pr),u=Lr.lengthSq(),c=Math.abs(1-r*r);let f,d,h,g;if(c>0)if(f=r*l-a,d=r*a-l,g=o*c,f>=0)if(d>=-g)if(d<=g){const v=1/c;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*l)+u}else d=o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d=-o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+u):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sl).addScaledVector(Pr,d),h}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-r.x,d=e.y-r.y,h=e.z-r.z,g=t.x-r.x,v=t.y-r.y,p=t.z-r.z,m=i.x-r.x,y=i.y-r.y,R=i.z-r.z,M=Math.abs(l),A=Math.abs(u),P=Math.abs(c);let B,b,x,S,T,I,F,O,L,k,E,U;if(M>=A&&M>=P?(x=l,I=f,L=g,U=m,l>=0?(B=u,b=c,S=d,T=h,F=v,O=p,k=y,E=R):(B=c,b=u,S=h,T=d,F=p,O=v,k=R,E=y)):A>=P?(x=u,I=d,L=v,U=y,u>=0?(B=c,b=l,S=h,T=f,F=p,O=g,k=R,E=m):(B=l,b=c,S=f,T=h,F=g,O=p,k=m,E=R)):(x=c,I=h,L=p,U=R,c>=0?(B=l,b=u,S=f,T=d,F=g,O=v,k=m,E=y):(B=u,b=l,S=d,T=f,F=v,O=g,k=y,E=m)),x===0)return null;const N=B/x,$=b/x,z=1/x,oe=S-N*I,ae=T-$*I,Te=F-N*L,Re=O-$*L,$e=k-N*U,Y=E-$*U,J=$e*Re-Y*Te,ye=oe*Y-ae*$e,Qe=Te*ae-Re*oe;if(s){if(J<0||ye<0||Qe<0)return null}else if((J<0||ye<0||Qe<0)&&(J>0||ye>0||Qe>0))return null;const Ne=J+ye+Qe;if(Ne===0)return null;const Mt=z*(J*I+ye*L+Qe*U);return(Ne>0?Mt<0:Mt>0)?null:this.at(Mt/Ne,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cd=new Qt,vs=new kf,Dr=new lr,Rd=new X,Ir=new X,Ur=new X,Nr=new X,wl=new X,Fr=new X,Pd=new X,Or=new X;class pt extends xn{constructor(e=new fn,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Fr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],f=o[l];c!==0&&(wl.fromBufferAttribute(f,e),r?Fr.addScaledVector(wl,c):Fr.addScaledVector(wl.sub(t),c))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(o),vs.copy(e.ray).recast(e.near),!(Dr.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Dr,Rd)===null||vs.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Cd.copy(o).invert(),vs.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,f=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=a.getX(M),B=a.getX(M+1),b=a.getX(M+2);s=kr(this,m,e,i,u,c,f,P,B,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=M,B=M+1,b=M+2;s=kr(this,m,e,i,u,c,f,P,B,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=p,R=p+1,M=p+2;s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Om(n,e,t,i,s,o,r,a){let l;if(e.side===ei?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Cs,a),l===null)return null;Or.copy(a),Or.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Or);return u<t.near||u>t.far?null:{distance:u,point:Or.clone(),object:n}}function kr(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Ir),n.getVertexPosition(l,Ur),n.getVertexPosition(u,Nr);const c=Om(n,e,t,i,Ir,Ur,Nr,Pd);if(c){const f=new X;di.getBarycoord(Pd,Ir,Ur,Nr,f),s&&(c.uv=di.getInterpolatedAttribute(s,a,l,u,f,new lt)),o&&(c.uv1=di.getInterpolatedAttribute(o,a,l,u,f,new lt)),r&&(c.normal=di.getInterpolatedAttribute(r,a,l,u,f,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};di.getNormal(Ir,Ur,Nr,d.normal),c.face=d,c.barycoord=f}return c}class km extends Pn{constructor(e=null,t=1,i=1,s,o,r,a,l,u=Rn,c=Rn,f,d){super(null,r,a,l,u,c,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _s=new lr,Bm=new lt(.5,.5),Br=new X;class Iu{constructor(e=new ds,t=new ds,i=new ds,s=new ds,o=new ds,r=new ds){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],f=o[5],d=o[6],h=o[7],g=o[8],v=o[9],p=o[10],m=o[11],y=o[12],R=o[13],M=o[14],A=o[15];if(s[0].setComponents(u-r,h-c,m-g,A-y).normalize(),s[1].setComponents(u+r,h+c,m+g,A+y).normalize(),s[2].setComponents(u+a,h+f,m+v,A+R).normalize(),s[3].setComponents(u-a,h-f,m-v,A-R).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,h-d,m-p,A-M).normalize();else if(s[4].setComponents(u-l,h-d,m-p,A-M).normalize(),t===Ni)s[5].setComponents(u+l,h+d,m+p,A+M).normalize();else if(t===ir)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=Bm.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zm extends Pn{constructor(e,t,i,s,o=vn,r=vn,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const c=this;function f(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Bf extends Pn{constructor(e=[],t=Rs,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Us extends Pn{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or extends Pn{constructor(e,t,i=Bi,s,o,r,a=Rn,l=Rn,u,c=ts,f=1){if(c!==ts&&c!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hm extends or{constructor(e,t=Bi,i=Rs,s,o,r=Rn,a=Rn,l,u=ts){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zf extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends fn{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(f,2));function g(v,p,m,y,R,M,A,P,B,b,x){const S=M/B,T=A/b,I=M/2,F=A/2,O=P/2,L=B+1,k=b+1;let E=0,U=0;const N=new X;for(let $=0;$<k;$++){const z=$*T-F;for(let oe=0;oe<L;oe++){const ae=oe*S-I;N[v]=ae*y,N[p]=z*R,N[m]=O,u.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=P>0?1:-1,c.push(N.x,N.y,N.z),f.push(oe/B),f.push(1-$/b),E+=1}}for(let $=0;$<b;$++)for(let z=0;z<B;z++){const oe=d+z+L*$,ae=d+z+L*($+1),Te=d+(z+1)+L*($+1),Re=d+(z+1)+L*$;l.push(oe,ae,Re),l.push(ae,Te,Re),U+=6}a.addGroup(h,U,x),h+=U,d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Uu extends fn{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+o,v=s+1,p=new X,m=new X;for(let y=0;y<=g;y++){let R=0,M=0,A=0,P=0;if(y<=i){const x=y/i,S=x*Math.PI/2;M=-c-e*Math.cos(S),A=e*Math.sin(S),P=-e*Math.cos(S),R=x*f}else if(y<=i+o){const x=(y-i)/o;M=-c+x*t,A=e,P=0,R=f+x*d}else{const x=(y-i-o)/i,S=x*Math.PI/2;M=c+e*Math.sin(S),A=e*Math.cos(S),P=e*Math.sin(S),R=f+d+x*f}const B=Math.max(0,Math.min(1,R/h));let b=0;y===0?b=.5/s:y===g&&(b=-.5/s);for(let x=0;x<=s;x++){const S=x/s,T=S*Math.PI*2,I=Math.sin(T),F=Math.cos(T);m.x=-A*F,m.y=M,m.z=A*I,a.push(m.x,m.y,m.z),p.set(-A*F,P,A*I),p.normalize(),l.push(p.x,p.y,p.z),u.push(S+b,B)}if(y>0){const x=(y-1)*v;for(let S=0;S<s;S++){const T=x+S,I=x+S+1,F=y*v+S,O=y*v+S+1;r.push(T,I,F),r.push(I,O,F)}}}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Nu extends fn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new X,c=new lt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends fn{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],f=[],d=[],h=[];let g=0;const v=[],p=i/2;let m=0;y(),r===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(h,2));function y(){const M=new X,A=new X;let P=0;const B=(t-e)/i;for(let b=0;b<=o;b++){const x=[],S=b/o,T=S*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,O=F*l+a,L=Math.sin(O),k=Math.cos(O);A.x=T*L,A.y=-S*i+p,A.z=T*k,f.push(A.x,A.y,A.z),M.set(L,B,k).normalize(),d.push(M.x,M.y,M.z),h.push(F,1-S),x.push(g++)}v.push(x)}for(let b=0;b<s;b++)for(let x=0;x<o;x++){const S=v[x][b],T=v[x+1][b],I=v[x+1][b+1],F=v[x][b+1];(e>0||x!==0)&&(c.push(S,T,F),P+=3),(t>0||x!==o-1)&&(c.push(T,I,F),P+=3)}u.addGroup(m,P,0),m+=P}function R(M){const A=g,P=new lt,B=new X;let b=0;const x=M===!0?e:t,S=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*S,0),d.push(0,S,0),h.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const O=I/s*l+a,L=Math.cos(O),k=Math.sin(O);B.x=x*k,B.y=p*S,B.z=x*L,f.push(B.x,B.y,B.z),d.push(0,S,0),P.x=L*.5+.5,P.y=k*.5*S+.5,h.push(P.x,P.y),g++}for(let I=0;I<s;I++){const F=A+I,O=T+I;M===!0?c.push(O,O+1,F):c.push(O+1,O,F),b+=3}u.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oa extends fn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const R=new X,M=new X,A=new X;for(let P=0;P<t.length;P+=3)h(t[P+0],R),h(t[P+1],M),h(t[P+2],A),l(R,M,A,y)}function l(y,R,M,A){const P=A+1,B=[];for(let b=0;b<=P;b++){B[b]=[];const x=y.clone().lerp(M,b/P),S=R.clone().lerp(M,b/P),T=P-b;for(let I=0;I<=T;I++)I===0&&b===P?B[b][I]=x:B[b][I]=x.clone().lerp(S,I/T)}for(let b=0;b<P;b++)for(let x=0;x<2*(P-b)-1;x++){const S=Math.floor(x/2);x%2===0?(d(B[b][S+1]),d(B[b+1][S]),d(B[b][S])):(d(B[b][S+1]),d(B[b+1][S+1]),d(B[b+1][S]))}}function u(y){const R=new X;for(let M=0;M<o.length;M+=3)R.x=o[M+0],R.y=o[M+1],R.z=o[M+2],R.normalize().multiplyScalar(y),o[M+0]=R.x,o[M+1]=R.y,o[M+2]=R.z}function c(){const y=new X;for(let R=0;R<o.length;R+=3){y.x=o[R+0],y.y=o[R+1],y.z=o[R+2];const M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;r.push(M,1-A)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){const R=r[y+0],M=r[y+2],A=r[y+4],P=Math.max(R,M,A),B=Math.min(R,M,A);P>.9&&B<.1&&(R<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function h(y,R){const M=y*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function g(){const y=new X,R=new X,M=new X,A=new X,P=new lt,B=new lt,b=new lt;for(let x=0,S=0;x<o.length;x+=9,S+=6){y.set(o[x+0],o[x+1],o[x+2]),R.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),P.set(r[S+0],r[S+1]),B.set(r[S+2],r[S+3]),b.set(r[S+4],r[S+5]),A.copy(y).add(R).add(M).divideScalar(3);const T=p(A);v(P,S+0,y,T),v(B,S+2,R,T),v(b,S+4,M,T)}}function v(y,R,M,A){A<0&&y.x===1&&(r[R]=y.x-1),M.x===0&&M.z===0&&(r[R]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.vertices,e.indices,e.radius,e.detail)}}class Fu extends Oa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class Ou extends Oa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ou(e.radius,e.detail)}}class zi extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,f=e/a,d=t/l,h=[],g=[],v=[],p=[];for(let m=0;m<c;m++){const y=m*d-r;for(let R=0;R<u;R++){const M=R*f-o;g.push(M,-y,0),v.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const R=y+u*m,M=y+u*(m+1),A=y+1+u*(m+1),P=y+1+u*m;h.push(R,M,P),h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ku extends fn{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let f=e;const d=(t-e)/s,h=new X,g=new lt;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const m=o+p/i*r;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){const p=v*(i+1);for(let m=0;m<i;m++){const y=m+p,R=y,M=y+i+1,A=y+i+2,P=y+1;a.push(R,M,P),a.push(M,A,P)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Di extends fn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],f=new X,d=new X,h=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],R=m/i,M=r+R*a,A=e*Math.cos(M),P=Math.sqrt(e*e-A*A);let B=0;m===0&&r===0?B=.5/t:m===i&&l===Math.PI&&(B=-.5/t);for(let b=0;b<=t;b++){const x=b/t,S=s+x*o;f.x=-P*Math.cos(S),f.y=A,f.z=P*Math.sin(S),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(x+B,1-R),y.push(u++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const R=c[m][y+1],M=c[m][y],A=c[m+1][y],P=c[m+1][y+1];(m!==0||r>0)&&h.push(R,M,P),(m!==i-1||l<Math.PI)&&h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vi extends fn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],f=[],d=new X,h=new X,g=new X;for(let v=0;v<=i;v++){const p=r+v/i*a;for(let m=0;m<=s;m++){const y=m/s*o;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),u.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,R=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,y,M),l.push(y,R,M)}this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Gm extends fn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,o=new X;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const f=l[u],d=f.start,h=f.count;for(let g=d,v=d+h;g<v;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),y=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,y),Ld(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,f=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,f),Ld(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new kt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Ld(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function mo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Dd(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){const e={};for(let t=0;t<n.length;t++){const i=mo(n[t]);for(const s in i)e[s]=i[s]}return e}function Dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const Ls={clone:mo,merge:Wn};var Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new St().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Gf extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Si extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xm extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qm extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ka extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ym extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const El=new Qt,Id=new X,Ud=new X;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new X,Hr=new vo,Ti=new X;let Vf=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,Hr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zr,Hr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const cs=new X,Nd=new lt,Fd=new lt;class Jn extends Vf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Fd),t.subVectors(Fd,Nd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Km extends Bu{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=po*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Wf extends ka{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Km}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Zm extends Bu{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ba extends ka{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class za extends Vf{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jm extends Bu{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Od extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Jm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class jm extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Js=-90,js=1;class Qm extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Js,js,e,t);s.layers=this.layers,this.add(s);const o=new Jn(Js,js,e,t);o.layers=this.layers,this.add(o);const r=new Jn(Js,js,e,t);r.layers=this.layers,this.add(r);const a=new Jn(Js,js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Js,js,e,t);l.layers=this.layers,this.add(l);const u=new Jn(Js,js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class eg extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class tg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ng.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ng(){this._document.hidden===!1&&this.reset()}class Kc extends Ff{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const kd=new Qt;class ig{constructor(e,t,i=0,s=1/0){this.ray=new kf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Du,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):zt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,i=[]){return Zc(e,this,i,t),i.sort(Bd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)Zc(e[s],this,i,t);return i.sort(Bd),i}}function Bd(n,e){return n.distance-e.distance}function Zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Zc(o[r],e,t,!0)}}class $f{static{$f.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const zd=new X,Gr=new X,Qs=new X,eo=new X,Tl=new X,sg=new X,og=new X;class rg{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zd.subVectors(e,this.start),Gr.subVectors(this.end,this.start);const i=Gr.dot(Gr);if(i===0)return 0;let o=Gr.dot(zd)/i;return t&&(o=wt(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=sg,i=og){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;Qs.subVectors(u,a),eo.subVectors(c,l),Tl.subVectors(a,l);const f=Qs.dot(Qs),d=eo.dot(eo),h=eo.dot(Tl);if(f<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)o=0,r=h/d,r=wt(r,0,1);else{const g=Qs.dot(Tl);if(d<=s)r=0,o=wt(-g/f,0,1);else{const v=Qs.dot(eo),p=f*d-v*v;p!==0?o=wt((v*h-g*d)/p,0,1):o=0,r=(v*o+h)/d,r<0?(r=0,o=wt(-g/f,0,1)):r>1&&(r=1,o=wt((v-g)/f,0,1))}}return t.copy(a).addScaledVector(Qs,o),i.copy(l).addScaledVector(eo,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Hd(n,e,t,i){const s=ag(i);switch(t){case Af:return n*e;case Rf:return n*e/s.components*s.byteLength;case Eu:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case Tu:return n*e*2/s.components*s.byteLength;case Cf:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Au:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(n,8)*Math.max(e,8)/2;case bc:case Sc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:case ya:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ma:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case oi:case Sf:return{byteLength:1,components:1};case tr:case wf:case kn:return{byteLength:2,components:1};case Su:case wu:return{byteLength:2,components:4};case Bi:case bu:case Ui:return{byteLength:4,components:1};case Ef:case Tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xf(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function lg(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ug=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,U_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:cg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:hg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:vg,batching_vertex:_g,begin_vertex:xg,beginnormal_vertex:yg,bsdfs:Mg,iridescence_fragment:bg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:Cg,color_pars_fragment:Rg,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Ug,displacementmap_pars_vertex:Ng,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:kg,colorspace_fragment:Bg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:tv,envmap_vertex:$g,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Kg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:ev,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:ov,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:uv,lightprobes_pars_fragment:dv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:vv,map_particle_fragment:_v,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:bv,morphcolor_vertex:Sv,morphnormal_vertex:wv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Lv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:kv,premultiplied_alpha_fragment:Bv,project_vertex:zv,dithering_fragment:Hv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:$v,shadowmap_pars_vertex:Xv,shadowmap_vertex:qv,shadowmask_pars_fragment:Yv,skinbase_vertex:Kv,skinning_pars_vertex:Zv,skinning_vertex:Jv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:e_,tonemapping_fragment:t_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:o_,uv_pars_vertex:r_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:u_,backgroundCube_vert:d_,backgroundCube_frag:h_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:v_,distance_frag:__,equirect_vert:x_,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:b_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:P_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:I_,meshphysical_frag:U_,meshtoon_vert:N_,meshtoon_frag:F_,points_vert:O_,points_frag:k_,shadow_vert:B_,shadow_frag:z_,sprite_vert:H_,sprite_frag:G_},Ve={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},jn={basic:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Wn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Wn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Wn([Ve.points,Ve.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Wn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Wn([Ve.common,Ve.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Wn([Ve.sprite,Ve.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Wn([Ve.common,Ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Wn([Ve.lights,Ve.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};jn.physical={uniforms:Wn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Vr={r:0,b:0,g:0},V_=new Qt,qf=new St;qf.set(-1,0,0,0,1,0,0,0,1);function W_(n,e,t,i,s,o){const r=new et(0);let a=s===!0?0:1,l,u,c=null,f=0,d=null;function h(y){let R=y.isScene===!0?y.background:null;if(R&&R.isTexture){const M=y.backgroundBlurriness>0;R=e.get(R,M)}return R}function g(y){let R=!1;const M=h(y);M===null?p(r,a):M&&M.isColor&&(p(M,1),R=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,R){const M=h(R);M&&(M.isCubeTexture||M.mapping===Fa)?(u===void 0&&(u=new pt(new qn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:mo(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(qf),u.material.toneMapped=It.getTransfer(M.colorSpace)!==Kt,(c!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new zi(2,2),new _n({name:"BackgroundMaterial",uniforms:mo(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=It.getTransfer(M.colorSpace)!==Kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,R){y.getRGB(Vr,Hf(n)),t.buffers.color.setClear(Vr.r,Vr.g,Vr.b,R,o)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,R=1){r.set(y),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(r,a)},render:g,addToRenderList:v,dispose:m}}function $_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(T,I,F,O,L){let k=!1;const E=f(T,O,F,I);o!==E&&(o=E,u(o.object)),k=h(T,O,F,L),k&&g(T,O,F,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(T,I,F,O),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function u(T){return n.bindVertexArray(T)}function c(T){return n.deleteVertexArray(T)}function f(T,I,F,O){const L=O.wireframe===!0;let k=i[I.id];k===void 0&&(k={},i[I.id]=k);const E=T.isInstancedMesh===!0?T.id:0;let U=k[E];U===void 0&&(U={},k[E]=U);let N=U[F.id];N===void 0&&(N={},U[F.id]=N);let $=N[L];return $===void 0&&($=d(l()),N[L]=$),$}function d(T){const I=[],F=[],O=[];for(let L=0;L<t;L++)I[L]=0,F[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:T,attributes:{},index:null}}function h(T,I,F,O){const L=o.attributes,k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){const z=L[N];let oe=k[N];if(oe===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor)),z===void 0||z.attribute!==oe||oe&&z.data!==oe.data)return!0;E++}return o.attributesNum!==E||o.index!==O}function g(T,I,F,O){const L={},k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){let z=k[N];z===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const oe={};oe.attribute=z,z&&z.data&&(oe.data=z.data),L[N]=oe,E++}o.attributes=L,o.attributesNum=E,o.index=O}function v(){const T=o.newAttributes;for(let I=0,F=T.length;I<F;I++)T[I]=0}function p(T){m(T,0)}function m(T,I){const F=o.newAttributes,O=o.enabledAttributes,L=o.attributeDivisors;F[T]=1,O[T]===0&&(n.enableVertexAttribArray(T),O[T]=1),L[T]!==I&&(n.vertexAttribDivisor(T,I),L[T]=I)}function y(){const T=o.newAttributes,I=o.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==T[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function R(T,I,F,O,L,k,E){E===!0?n.vertexAttribIPointer(T,I,F,L,k):n.vertexAttribPointer(T,I,F,O,L,k)}function M(T,I,F,O){v();const L=O.attributes,k=F.getAttributes(),E=I.defaultAttributeValues;for(const U in k){const N=k[U];if(N.location>=0){let $=L[U];if($===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){const z=$.normalized,oe=$.itemSize,ae=e.get($);if(ae===void 0)continue;const Te=ae.buffer,Re=ae.type,$e=ae.bytesPerElement,Y=Re===n.INT||Re===n.UNSIGNED_INT||$.gpuType===bu;if($.isInterleavedBufferAttribute){const J=$.data,ye=J.stride,Qe=$.offset;if(J.isInstancedInterleavedBuffer){for(let Ne=0;Ne<N.locationSize;Ne++)m(N.location+Ne,J.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ne=0;Ne<N.locationSize;Ne++)p(N.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ne=0;Ne<N.locationSize;Ne++)R(N.location+Ne,oe/N.locationSize,Re,z,ye*$e,(Qe+oe/N.locationSize*Ne)*$e,Y)}else{if($.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)m(N.location+J,$.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<N.locationSize;J++)p(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let J=0;J<N.locationSize;J++)R(N.location+J,oe/N.locationSize,Re,z,oe*$e,oe/N.locationSize*J*$e,Y)}}else if(E!==void 0){const z=E[U];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(N.location,z);break;case 3:n.vertexAttrib3fv(N.location,z);break;case 4:n.vertexAttrib4fv(N.location,z);break;default:n.vertexAttrib1fv(N.location,z)}}}}y()}function A(){x();for(const T in i){const I=i[T];for(const F in I){const O=I[F];for(const L in O){const k=O[L];for(const E in k)c(k[E].object),delete k[E];delete O[L]}}delete i[T]}}function P(T){if(i[T.id]===void 0)return;const I=i[T.id];for(const F in I){const O=I[F];for(const L in O){const k=O[L];for(const E in k)c(k[E].object),delete k[E];delete O[L]}}delete i[T.id]}function B(T){for(const I in i){const F=i[I];for(const O in F){const L=F[O];if(L[T.id]===void 0)continue;const k=L[T.id];for(const E in k)c(k[E].object),delete k[E];delete L[T.id]}}}function b(T){for(const I in i){const F=i[I],O=T.isInstancedMesh===!0?T.id:0,L=F[O];if(L!==void 0){for(const k in L){const E=L[k];for(const U in E)c(E[U].object),delete E[U];delete L[k]}delete F[O],Object.keys(F).length===0&&delete i[I]}}}function x(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function X_(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function q_(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==yi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const b=B===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==oi&&B!==Ui&&!b&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(yt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:P}}function Y_(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new ds,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||o&&!p)o?c(null):u();else{const y=o?0:i,R=y*4;let M=m.clippingState||null;l.value=M,M=c(g,d,R,h);for(let A=0;A!==R;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,h,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,M=h;R!==v;++R,M+=4)r.copy(f[R]).applyMatrix4(y,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const lo=4,K_=6,Z_=20,J_=256,Do=new za,Gd=new et;let Al=null,Cl=0,Rl=0,Pl=!1;const j_=new X,xs=new X;class Vd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=j_}=o;Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Cl,Rl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:kn,format:yi,colorSpace:ba,depthBuffer:!1},s=Wd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Q_(o)),this._blurMaterial=t1(o,e,t),this._ggxMaterial=e1(o,e,t)}return s}_compileMaterial(e){const t=new pt(new fn,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,s,o){const l=new Jn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Gd),f.toneMapping=ki,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pt(new qn,new hi({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(Gd),m=!0);for(let R=0;R<6;R++){const M=R%3;M===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):M===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const A=this._cubeSize;to(s,M*A,R>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=h,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Rs||e.mapping===fo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;to(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-c*c),d=u*1.25,h=f*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-lo?i-g+lo:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=g-t,to(o,p,m,3*v,2*v),s.setRenderTarget(o),s.render(a,Do),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,to(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(a,Do)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],f=3*c*(s>this._lodMax-lo?s-this._lodMax+lo:0),d=4*(this._cubeSize-c);to(t,f,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Do)}}function Q_(n){const e=[],t=[];let i=n;const s=n-lo+1+K_;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,d=6,h=3,g=new Float32Array(h*d*f),v=new Float32Array(h*d*f);for(let m=0;m<f;m++){const y=m%3*2/3-1,R=m>2?0:-1,M=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];g.set(M,h*d*m);for(let A=0;A<d;A++){const P=c[A*2]*2-1,B=c[A*2+1]*2-1;m===0?xs.set(1,B,P):m===1?xs.set(-P,1,-B):m===2?xs.set(-P,B,1):m===3?xs.set(-1,B,-P):m===4?xs.set(-P,-1,B):xs.set(P,B,-1),xs.toArray(v,(m*d+A)*h)}}const p=new fn;p.setAttribute("position",new Qn(g,h)),p.setAttribute("outputDirection",new Qn(v,h)),t.push(new pt(p,null)),i>lo&&i--}return{lodMeshes:t,sizeLods:e}}function Wd(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e1(n,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function t1(n,e,t){return new _n({name:"SphericalGaussianBlur",defines:{SAMPLES:Z_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function $d(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Xd(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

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
	`}class Yf extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),o=new _n({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Oi});o.uniforms.tEquirect.value=t;const r=new pt(s,o),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=vn),new Qm(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function n1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?r(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===el||h===tl)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Yf(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",u),a(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const h=d.mapping,g=h===el||h===tl,v=h===Rs||h===fo;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Vd(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Vd(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,h){return h===el?d.mapping=Rs:h===tl&&(d.mapping=fo),d}function l(d){let h=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&h++;return h===g}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function i1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&uo("WebGLRenderer: "+i+" extension not supported."),s}}}function s1(n,e,t,i){const s={},o=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const h=o.get(d);h&&(e.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(g===void 0)return;if(h!==null){const y=h.array;v=h.version;for(let R=0,M=y.length;R<M;R+=3){const A=y[R+0],P=y[R+1],B=y[R+2];d.push(A,P,P,B,B,A)}}else{const y=g.array;v=g.version;for(let R=0,M=y.length/3-1;R<M;R+=3){const A=R+0,P=R+1,B=R+2;d.push(A,P,P,B,B,A)}}const p=new(g.count>=65535?Nf:Uf)(d,1);p.version=v;const m=o.get(f);m&&e.remove(m),o.set(f,p)}function c(f){const d=o.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&u(f)}else u(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function o1(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(i,d,o,f*r),t.update(d,i,1)}function u(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,o,f*r,h),t.update(d,i,h))}function c(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,h);let v=0;for(let p=0;p<h;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function r1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function a1(n,e,t){const i=new WeakMap,s=new jt;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let R=0;h===!0&&(R=1),g===!0&&(R=2),v===!0&&(R=3);let M=a.attributes.position.count*R,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const P=new Float32Array(M*A*4*f),B=new Df(P,M,A,f);B.type=Ui,B.needsUpdate=!0;const b=R*4;for(let S=0;S<f;S++){const T=p[S],I=m[S],F=y[S],O=M*A*4*S;for(let L=0;L<T.count;L++){const k=L*b;h===!0&&(s.fromBufferAttribute(T,L),P[O+k+0]=s.x,P[O+k+1]=s.y,P[O+k+2]=s.z,P[O+k+3]=0),g===!0&&(s.fromBufferAttribute(I,L),P[O+k+4]=s.x,P[O+k+5]=s.y,P[O+k+6]=s.z,P[O+k+7]=0),v===!0&&(s.fromBufferAttribute(F,L),P[O+k+8]=s.x,P[O+k+9]=s.y,P[O+k+10]=s.z,P[O+k+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new lt(M,A)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function l1(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,f=u.geometry,d=e.get(u,f);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;o.get(h)!==c&&(h.update(),o.set(h,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const c1={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function u1(n,e,t,i,s,o){const r=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new fn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const c=new Gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(u,c),d=new za(-1,1,1,-1,0,1);let h=null,g=null,v=!1,p,m=null,y=[],R=!1;this.setSize=function(M,A){r.setSize(M,A),a!==null&&a.setSize(M,A),l!==null&&l.setSize(M,A);for(let P=0;P<y.length;P++){const B=y[P];B.setSize&&B.setSize(M,A)}},this.setEffects=function(M){y=M,R=y.length>0&&y[0].isRenderPass===!0;const A=r.width,P=r.height;y.length>0&&a===null&&(a=new Ln(A,P,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(A,P,{type:kn,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<y.length;B++){const b=y[B];b.setSize&&b.setSize(A,P)}},this.begin=function(M,A){if(v||M.toneMapping===ki&&y.length===0)return!1;if(m=A,A!==null){const P=A.width,B=A.height;(r.width!==P||r.height!==B)&&this.setSize(P,B)}return R===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ki,!0},this.hasRenderPass=function(){return R},this.end=function(M,A){M.toneMapping=p,v=!0;let P=r,B=a;for(let b=0;b<y.length;b++){const x=y[b];x.enabled!==!1&&(x.render(M,B,P,A),x.needsSwap!==!1&&(P=B,B=B===a?l:a))}if(h!==M.outputColorSpace||g!==M.toneMapping){h=M.outputColorSpace,g=M.toneMapping,c.defines={},It.getTransfer(h)===Kt&&(c.defines.SRGB_TRANSFER="");const b=c1[g];b&&(c.defines[b]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(m),M.render(f,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const Kf=new Pn,Jc=new or(1,1),Zf=new Df,Jf=new bm,jf=new Bf,qd=[],Yd=[],Kd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function xo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=qd[s];if(o===void 0&&(o=new Float32Array(s),qd[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function p1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function m1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),wn(t,i)}}function g1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),wn(t,i)}}function v1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Kd.set(i),n.uniformMatrix4fv(this.addr,!1,Kd),wn(t,i)}}function _1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function y1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function M1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function b1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function S1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function w1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function E1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function T1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Jc.compareFunction=t.isReversedDepthBuffer()?Ru:Cu,o=Jc):o=Kf,t.setTexture2D(e||o,s)}function A1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jf,s)}function C1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||jf,s)}function R1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zf,s)}function P1(n){switch(n){case 5126:return d1;case 35664:return h1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return R1}}function L1(n,e){n.uniform1fv(this.addr,e)}function D1(n,e){const t=xo(e,this.size,2);n.uniform2fv(this.addr,t)}function I1(n,e){const t=xo(e,this.size,3);n.uniform3fv(this.addr,t)}function U1(n,e){const t=xo(e,this.size,4);n.uniform4fv(this.addr,t)}function N1(n,e){const t=xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F1(n,e){const t=xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O1(n,e){const t=xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k1(n,e){n.uniform1iv(this.addr,e)}function B1(n,e){n.uniform2iv(this.addr,e)}function z1(n,e){n.uniform3iv(this.addr,e)}function H1(n,e){n.uniform4iv(this.addr,e)}function G1(n,e){n.uniform1uiv(this.addr,e)}function V1(n,e){n.uniform2uiv(this.addr,e)}function W1(n,e){n.uniform3uiv(this.addr,e)}function $1(n,e){n.uniform4uiv(this.addr,e)}function X1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),wn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Jc:r=Kf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function q1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),wn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Jf,o[r])}function Y1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),wn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||jf,o[r])}function K1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),wn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Zf,o[r])}function Z1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return I1;case 35666:return U1;case 35674:return N1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return k1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return V1;case 36295:return W1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return K1}}class J1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P1(t.type)}}class j1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}}class Q1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function ex(n,e,t){const i=n.name,s=i.length;for(Ll.lastIndex=0;;){const o=Ll.exec(i),r=Ll.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){jd(t,u===void 0?new J1(a,n,e):new j1(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Q1(a),jd(t,f)),t=f}}}class ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);ex(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Qd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tx=37297;let nx=0;function ix(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const eh=new St;function sx(n){It._getMatrix(eh,It.workingColorSpace,n);const e=`mat3( ${eh.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function th(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+ix(n.getShaderSource(e),a)}else return o}function ox(n,e){const t=sx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const rx={[gu]:"Linear",[vu]:"Reinhard",[_u]:"Cineon",[Na]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[xu]:"Custom"};function ax(n,e){const t=rx[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new X;function lx(){It.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function ux(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Go(n){return n!==""}function nh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ih(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(hx,px)}const fx=new Map;function px(n,e){let t=Tt[e];if(t===void 0){const i=fx.get(e);if(i!==void 0)t=Tt[i],yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jc(t)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(n){return n.replace(mx,gx)}function gx(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function oh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const vx={[$o]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function _x(n){return vx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xx={[Rs]:"ENVMAP_TYPE_CUBE",[fo]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE_UV"};function yx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":xx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Mx={[fo]:"ENVMAP_MODE_REFRACTION"};function bx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sx={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[B0]:"ENVMAP_BLENDING_MIX",[z0]:"ENVMAP_BLENDING_ADD"};function wx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ex(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tx(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=_x(t),u=yx(t),c=bx(t),f=wx(t),d=Ex(t),h=cx(t),g=ux(o),v=s.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`)):(p=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),m=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ki?ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),r=jc(r),r=nh(r,t),r=ih(r,t),a=jc(a),a=nh(a,t),a=ih(a,t),r=sh(r),a=sh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=y+p+r,M=y+m+a,A=Qd(s,s.VERTEX_SHADER,R),P=Qd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function B(T){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(P)||"",L=I.trim(),k=F.trim(),E=O.trim();let U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,P);else{const $=th(s,A,"vertex"),z=th(s,P,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+$+`
`+z)}else L!==""?yt("WebGLProgram: Program Info Log:",L):(k===""||E==="")&&(N=!1);N&&(T.diagnostics={runnable:U,programLog:L,vertexShader:{log:k,prefix:p},fragmentShader:{log:E,prefix:m}})}s.deleteShader(A),s.deleteShader(P),b=new ha(s,v),x=dx(s,v)}let b;this.getUniforms=function(){return b===void 0&&B(this),b};let x;this.getAttributes=function(){return x===void 0&&B(this),x};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,tx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=P,this}let Ax=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Rx(e),t.set(e,i)),i}}class Rx{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}}function Px(n){return n===Ps||n===ya||n===Ma}function Lx(n,e,t,i,s,o){const r=new Du,a=new Cx,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,x,S,T,I,F){const O=T.fog,L=I.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,E=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=e.get(b.envMap||k,E),N=U&&U.mapping===Fa?U.image.height:null,$=h[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&yt("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=z!==void 0?z.length:0;let ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let Te,Re,$e,Y;if($){const Gt=jn[$];Te=Gt.vertexShader,Re=Gt.fragmentShader}else{Te=b.vertexShader,Re=b.fragmentShader;const Gt=a.getVertexShaderStage(b),Ft=a.getFragmentShaderStage(b);a.update(b,Gt,Ft),$e=Gt.id,Y=Ft.id}const J=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Qe=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,Mt=!!b.map,Wt=!!b.matcap,vt=!!U,Rt=!!b.aoMap,Ht=!!b.lightMap,ht=!!b.bumpMap&&b.wireframe===!1,Ut=!!b.normalMap,en=!!b.displacementMap,yn=!!b.emissiveMap,$t=!!b.metalnessMap,Nt=!!b.roughnessMap,Z=b.anisotropy>0,un=b.clearcoat>0,At=b.dispersion>0,V=b.retroreflectivity>0,w=b.iridescence>0,se=b.sheen>0,ce=b.transmission>0,he=Z&&!!b.anisotropyMap,Pe=un&&!!b.clearcoatMap,Fe=un&&!!b.clearcoatNormalMap,fe=un&&!!b.clearcoatRoughnessMap,pe=w&&!!b.iridescenceMap,ke=w&&!!b.iridescenceThicknessMap,Je=se&&!!b.sheenColorMap,Se=se&&!!b.sheenRoughnessMap,Oe=!!b.specularMap,it=!!b.specularColorMap,je=!!b.specularIntensityMap,_t=ce&&!!b.transmissionMap,j=ce&&!!b.thicknessMap,Be=!!b.gradientMap,me=!!b.alphaMap,ze=b.alphaTest>0,He=!!b.alphaHash,xe=!!b.extensions;let ot=ki;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ot=n.toneMapping);const st={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:Re,defines:b.defines,customVertexShaderID:$e,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&I.instanceColor!==null,instancingMorph:Qe&&I.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Mt,matcap:Wt,envMap:vt,envMapMode:vt&&U.mapping,envMapCubeUVHeight:N,aoMap:Rt,lightMap:Ht,bumpMap:ht,normalMap:Ut,displacementMap:en,emissiveMap:yn,normalMapObjectSpace:Ut&&b.normalMapType===V0,normalMapTangentSpace:Ut&&b.normalMapType===Yc,packedNormalMap:Ut&&b.normalMapType===Yc&&Px(b.normalMap.format),metalnessMap:$t,roughnessMap:Nt,anisotropy:Z,anisotropyMap:he,clearcoat:un,clearcoatMap:Pe,clearcoatNormalMap:Fe,clearcoatRoughnessMap:fe,dispersion:At,retroreflection:V,iridescence:w,iridescenceMap:pe,iridescenceThicknessMap:ke,sheen:se,sheenColorMap:Je,sheenRoughnessMap:Se,specularMap:Oe,specularColorMap:it,specularIntensityMap:je,transmission:ce,transmissionMap:_t,thicknessMap:j,gradientMap:Be,opaque:b.transparent===!1&&b.blending===Xo&&b.alphaToCoverage===!1,alphaMap:me,alphaTest:ze,alphaHash:He,combine:b.combine,mapUv:Mt&&g(b.map.channel),aoMapUv:Rt&&g(b.aoMap.channel),lightMapUv:Ht&&g(b.lightMap.channel),bumpMapUv:ht&&g(b.bumpMap.channel),normalMapUv:Ut&&g(b.normalMap.channel),displacementMapUv:en&&g(b.displacementMap.channel),emissiveMapUv:yn&&g(b.emissiveMap.channel),metalnessMapUv:$t&&g(b.metalnessMap.channel),roughnessMapUv:Nt&&g(b.roughnessMap.channel),anisotropyMapUv:he&&g(b.anisotropyMap.channel),clearcoatMapUv:Pe&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(b.sheenRoughnessMap.channel),specularMapUv:Oe&&g(b.specularMap.channel),specularColorMapUv:it&&g(b.specularColorMap.channel),specularIntensityMapUv:je&&g(b.specularIntensityMap.channel),transmissionMapUv:_t&&g(b.transmissionMap.channel),thicknessMapUv:j&&g(b.thicknessMap.channel),alphaMapUv:me&&g(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ut||Z),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Mt||me),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Mt&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===Kt,decodeVideoTextureEmissive:yn&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===Kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ui,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const S in b.defines)x.push(S),x.push(b.defines[S]);return b.isRawShaderMaterial===!1&&(m(x,b),y(x,b),x.push(n.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function m(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numSunLights),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numSunLightShadows),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function y(b,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function R(b){const x=h[b.type];let S;if(x){const T=jn[x];S=Ls.clone(T.uniforms)}else S=b.uniforms;return S}function M(b,x){let S=c.get(x);return S!==void 0?++S.usedTimes:(S=new Tx(n,x,b,s),u.push(S),c.set(x,S)),S}function A(b){if(--b.usedTimes===0){const x=u.indexOf(b);u[x]=u[u.length-1],u.pop(),c.delete(b.cacheKey),b.destroy()}}function P(b){a.remove(b)}function B(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:R,acquireProgram:M,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:B}}function Dx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ah(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:g,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=g,y.materialVariant=r(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,h,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const R=a(d,h,g,v,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function u(d,h,g,v,p,m){const y=a(d,h,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function c(d,h){t.length>1&&t.sort(d||Ix),i.length>1&&i.sort(h||rh),s.length>1&&s.sort(h||rh)}function f(){for(let d=e,h=n.length;d<h;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:f,sort:c}}function Ux(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new ah,n.set(i,[r])):s>=o.length?(r=new ah,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new et};break;case"SpotLight":t={position:new X,direction:new X,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Fx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ox=0;function kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bx(n){const e=new Nx,t=Fx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,o=new Qt,r=new Qt;function a(u){let c=0,f=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,y=0,R=0,M=0,A=0,P=0,B=0,b=0,x=0,S=0;u.sort(kx);for(let I=0,F=u.length;I<F;I++){const O=u[I],L=O.color,k=O.intensity,E=O.distance;let U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ps?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=L.r*k,f+=L.g*k,d+=L.b*k;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],k);S++}else if(O.isSunLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=U;const oe=$.getViewportCount();for(let ae=0;ae<oe;ae++)i.sunShadowMatrix[v+ae]=$.getMatrix(ae),i.sunShadowCascade[v+ae]=$._cascadeData[ae];v+=oe,g++}i.sun[h]=N,h++}else if(O.isDirectionalLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=N,p++}else if(O.isSpotLight){const N=e.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(L).multiplyScalar(k),N.distance=E,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[y]=N;const $=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,$.updateMatrices(O),O.castShadow&&x++),i.spotLightMatrix[y]=$.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=U,B++}y++}else if(O.isRectAreaLight){const N=e.get(O);N.color.copy(L).multiplyScalar(k),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[R]=N,R++}else if(O.isPointLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=O.shadow.matrix,P++}i.point[m]=N,m++}else if(O.isHemisphereLight){const N=e.get(O);N.skyColor.copy(O.color).multiplyScalar(k),N.groundColor.copy(O.groundColor).multiplyScalar(k),i.hemi[M]=N,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const T=i.hash;(T.sunLength!==h||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==R||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==P||T.numSpotShadows!==B||T.numSpotMaps!==b||T.numLightProbes!==S)&&(i.sun.length=h,i.directional.length=p,i.spot.length=y,i.rectArea.length=R,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+b-x,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,T.sunLength=h,T.directionalLength=p,T.pointLength=m,T.spotLength=y,T.rectAreaLength=R,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=P,T.numSpotShadows=B,T.numSpotMaps=b,T.numLightProbes=S,i.version=Ox++)}function l(u,c){let f=0,d=0,h=0,g=0,v=0,p=0;const m=c.matrixWorldInverse;for(let y=0,R=u.length;y<R;y++){const M=u[y];if(M.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function lh(n){const e=new Bx(n),t=[],i=[],s=[];function o(d){f.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function zx(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new lh(n),e.set(s,[a])):o>=r.length?(a=new lh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Wx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ch=new Qt,Io=new X,Dl=new X;function $x(n,e,t){let i=new Iu;const s=new lt,o=new lt,r=new jt,a=new Xm,l=new qm,u={},c=t.maxTextureSize,f={[Cs]:ei,[ei]:Cs,[ui]:ui},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Hx,fragmentShader:Gx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let m=this.type;this.render=function(P,B,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===y0&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Oi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==this.type;F&&B.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=P.length;O<L;O++){const k=P[O],E=k.shadow;if(E===void 0){yt("WebGLShadowMap:",k,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const U=E.getFrameExtents();s.multiply(U),o.copy(E.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/U.x),s.x=o.x*U.x,E.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/U.y),s.y=o.y*U.y,E.mapSize.y=o.y));const N=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=N,E.map===null||F===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Ho){if(k.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Ln(s.x,s.y,{format:Ps,type:kn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),E.map.texture.name=k.name+".shadowMap",E.map.depthTexture=new or(s.x,s.y,Ui),E.map.depthTexture.name=k.name+".shadowMapDepth",E.map.depthTexture.format=ts,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Rn,E.map.depthTexture.magFilter=Rn}else k.isPointLight?(E.map=new Yf(s.x),E.map.depthTexture=new Hm(s.x,Bi)):(E.map=new Ln(s.x,s.y),E.map.depthTexture=new or(s.x,s.y,Bi)),E.map.depthTexture.name=k.name+".shadowMap",E.map.depthTexture.format=ts,this.type===$o?(E.map.depthTexture.compareFunction=N?Ru:Cu,E.map.depthTexture.minFilter=vn,E.map.depthTexture.magFilter=vn):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Rn,E.map.depthTexture.magFilter=Rn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);const $=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();k.isPointLight!==!0&&E.updateMatrices(k,b);for(let z=0;z<$;z++){const oe=E.getCamera(z);if(k.isPointLight){const ae=E.camera,Te=E.matrix,Re=k.distance||ae.far;Re!==ae.far&&(ae.far=Re,ae.updateProjectionMatrix()),Io.setFromMatrixPosition(k.matrixWorld),ae.position.copy(Io),Dl.copy(ae.position),Dl.add(Vx[z]),ae.up.copy(Wx[z]),ae.lookAt(Dl),ae.updateMatrixWorld(),Te.makeTranslation(-Io.x,-Io.y,-Io.z),ch.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),E._frustum.setFromProjectionMatrix(ch,ae.coordinateSystem,ae.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,z),n.clear();else{z===0&&(n.setRenderTarget(E.map),n.clear());const ae=E.getViewport(z);r.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),I.viewport(r)}i=E.getFrustum(z),M(B,b,oe,k,this.type)}E.isPointLightShadow!==!0&&this.type===Ho&&y(E,b),E.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,S,T)};function y(P,B){const b=e.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,h.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),P.mapPass===null?P.mapPass=new Ln(s.x,s.y,{format:Ps,type:kn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(B,null,b,d,v,null),h.uniforms.shadow_pass.value=P.mapPass.texture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(B,null,b,h,v,null)}function R(P,B,b,x){let S=null;const T=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)S=T;else if(S=b.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const I=S.uuid,F=B.uuid;let O=u[I];O===void 0&&(O={},u[I]=O);let L=O[F];L===void 0&&(L=S.clone(),O[F]=L,B.addEventListener("dispose",A)),S=L}if(S.visible=B.visible,S.wireframe=B.wireframe,x===Ho?S.side=B.shadowSide!==null?B.shadowSide:B.side:S.side=B.shadowSide!==null?B.shadowSide:f[B.side],S.alphaMap=B.alphaMap,S.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,S.map=B.map,S.clipShadows=B.clipShadows,S.clippingPlanes=B.clippingPlanes,S.clipIntersection=B.clipIntersection,S.displacementMap=B.displacementMap,S.displacementScale=B.displacementScale,S.displacementBias=B.displacementBias,S.wireframeLinewidth=B.wireframeLinewidth,S.linewidth=B.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=b}return S}function M(P,B,b,x,S){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Ho)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);const F=e.update(P),O=P.material;if(Array.isArray(O)){const L=F.groups;for(let k=0,E=L.length;k<E;k++){const U=L[k],N=O[U.materialIndex];if(N&&N.visible){const $=R(P,N,x,S);P.onBeforeShadow(n,P,B,b,F,$,U),n.renderBufferDirect(b,null,F,$,P,U),P.onAfterShadow(n,P,B,b,F,$,U)}}}else if(O.visible){const L=R(P,O,x,S);P.onBeforeShadow(n,P,B,b,F,L,null),n.renderBufferDirect(b,null,F,L,P,null),P.onAfterShadow(n,P,B,b,F,L,null)}}const I=P.children;for(let F=0,O=I.length;F<O;F++)M(I[F],B,b,x,S)}function A(P){P.target.removeEventListener("dispose",A);for(const b in u){const x=u[b],S=P.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function Xx(n,e){function t(){let j=!1;const Be=new jt;let me=null;const ze=new jt(0,0,0,0);return{setMask:function(He){me!==He&&!j&&(n.colorMask(He,He,He,He),me=He)},setLocked:function(He){j=He},setClear:function(He,xe,ot,st,Gt){Gt===!0&&(He*=st,xe*=st,ot*=st),Be.set(He,xe,ot,st),ze.equals(Be)===!1&&(n.clearColor(He,xe,ot,st),ze.copy(Be))},reset:function(){j=!1,me=null,ze.set(-1,0,0,0)}}}function i(){let j=!1,Be=!1,me=null,ze=null,He=null;return{setReversed:function(xe){if(Be!==xe){const ot=e.get("EXT_clip_control");xe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),Be=xe;const st=He;He=null,this.setClear(st)}},getReversed:function(){return Be},setTest:function(xe){xe?J(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(xe){me!==xe&&!j&&(n.depthMask(xe),me=xe)},setFunc:function(xe){if(Be&&(xe=em[xe]),ze!==xe){switch(xe){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=xe}},setLocked:function(xe){j=xe},setClear:function(xe){He!==xe&&(He=xe,Be&&(xe=1-xe),n.clearDepth(xe))},reset:function(){j=!1,me=null,ze=null,He=null,Be=!1}}}function s(){let j=!1,Be=null,me=null,ze=null,He=null,xe=null,ot=null,st=null,Gt=null;return{setTest:function(Ft){j||(Ft?J(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Ft){Be!==Ft&&!j&&(n.stencilMask(Ft),Be=Ft)},setFunc:function(Ft,Bn,dn){(me!==Ft||ze!==Bn||He!==dn)&&(n.stencilFunc(Ft,Bn,dn),me=Ft,ze=Bn,He=dn)},setOp:function(Ft,Bn,dn){(xe!==Ft||ot!==Bn||st!==dn)&&(n.stencilOp(Ft,Bn,dn),xe=Ft,ot=Bn,st=dn)},setLocked:function(Ft){j=Ft},setClear:function(Ft){Gt!==Ft&&(n.clearStencil(Ft),Gt=Ft)},reset:function(){j=!1,Be=null,me=null,ze=null,He=null,xe=null,ot=null,st=null,Gt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},f={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,b=new et(0,0,0),x=0,S=!1,T=null,I=null,F=null,O=null,L=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=U>=2);let $=null,z={};const oe=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Te=new jt().fromArray(oe),Re=new jt().fromArray(ae);function $e(j,Be,me,ze){const He=new Uint8Array(4),xe=n.createTexture();n.bindTexture(j,xe),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<me;ot++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(Be+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return xe}const Y={};Y[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(n.DEPTH_TEST),r.setFunc(er),ht(!1),Ut(ld),J(n.CULL_FACE),Rt(Oi);function J(j){c[j]!==!0&&(n.enable(j),c[j]=!0)}function ye(j){c[j]!==!1&&(n.disable(j),c[j]=!1)}function Qe(j,Be){return d[j]!==Be?(n.bindFramebuffer(j,Be),d[j]=Be,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Be),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ne(j,Be){let me=g,ze=!1;if(j){me=h.get(Be),me===void 0&&(me=[],h.set(Be,me));const He=j.textures;if(me.length!==He.length||me[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ot=He.length;xe<ot;xe++)me[xe]=n.COLOR_ATTACHMENT0+xe;me.length=He.length,ze=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,ze=!0);ze&&n.drawBuffers(me)}function Mt(j){return v!==j?(n.useProgram(j),v=j,!0):!1}const Wt={[ro]:n.FUNC_ADD,[b0]:n.FUNC_SUBTRACT,[S0]:n.FUNC_REVERSE_SUBTRACT};Wt[w0]=n.MIN,Wt[E0]=n.MAX;const vt={[T0]:n.ZERO,[A0]:n.ONE,[C0]:n.SRC_COLOR,[xf]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[D0]:n.DST_COLOR,[P0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[yf]:n.ONE_MINUS_SRC_ALPHA,[I0]:n.ONE_MINUS_DST_COLOR,[L0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(j,Be,me,ze,He,xe,ot,st,Gt,Ft){if(j===Oi){p===!0&&(ye(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),j!==M0){if(j!==m||Ft!==S){if((y!==ro||A!==ro)&&(n.blendEquation(n.FUNC_ADD),y=ro,A=ro),Ft)switch(j){case Xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",j);break}else switch(j){case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cd:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ud:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",j);break}R=null,M=null,P=null,B=null,b.set(0,0,0),x=0,m=j,S=Ft}return}He=He||Be,xe=xe||me,ot=ot||ze,(Be!==y||He!==A)&&(n.blendEquationSeparate(Wt[Be],Wt[He]),y=Be,A=He),(me!==R||ze!==M||xe!==P||ot!==B)&&(n.blendFuncSeparate(vt[me],vt[ze],vt[xe],vt[ot]),R=me,M=ze,P=xe,B=ot),(st.equals(b)===!1||Gt!==x)&&(n.blendColor(st.r,st.g,st.b,Gt),b.copy(st),x=Gt),m=j,S=!1}function Ht(j,Be){j.side===ui?ye(n.CULL_FACE):J(n.CULL_FACE);let me=j.side===ei;Be&&(me=!me),ht(me),j.blending===Xo&&j.transparent===!1?Rt(Oi):Rt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),o.setMask(j.colorWrite);const ze=j.stencilWrite;a.setTest(ze),ze&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),yn(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(j){T!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),T=j)}function Ut(j){j!==_0?(J(n.CULL_FACE),j!==I&&(j===ld?n.cullFace(n.BACK):j===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),I=j}function en(j){j!==F&&(E&&n.lineWidth(j),F=j)}function yn(j,Be,me){j?(J(n.POLYGON_OFFSET_FILL),(O!==Be||L!==me)&&(O=Be,L=me,r.getReversed()&&(Be=-Be),n.polygonOffset(Be,me))):ye(n.POLYGON_OFFSET_FILL)}function $t(j){j?J(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Nt(j){j===void 0&&(j=n.TEXTURE0+k-1),$!==j&&(n.activeTexture(j),$=j)}function Z(j,Be,me){me===void 0&&($===null?me=n.TEXTURE0+k-1:me=$);let ze=z[me];ze===void 0&&(ze={type:void 0,texture:void 0},z[me]=ze),(ze.type!==j||ze.texture!==Be)&&($!==me&&(n.activeTexture(me),$=me),n.bindTexture(j,Be||Y[j]),ze.type=j,ze.texture=Be)}function un(){const j=z[$];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function w(){try{n.texSubImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function se(){try{n.texSubImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function Pe(){try{n.texStorage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function Fe(){try{n.texStorage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function fe(){try{n.texImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function pe(){try{n.texImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function ke(j){return f[j]!==void 0?f[j]:n.getParameter(j)}function Je(j,Be){f[j]!==Be&&(n.pixelStorei(j,Be),f[j]=Be)}function Se(j){Te.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Te.copy(j))}function Oe(j){Re.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Re.copy(j))}function it(j,Be){let me=u.get(Be);me===void 0&&(me=new WeakMap,u.set(Be,me));let ze=me.get(j);ze===void 0&&(ze=n.getUniformBlockIndex(Be,j.name),me.set(j,ze))}function je(j,Be){const ze=u.get(Be).get(j);l.get(Be)!==ze&&(n.uniformBlockBinding(Be,ze,j.__bindingPointIndex),l.set(Be,ze))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,z={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,b=new et(0,0,0),x=0,S=!1,T=null,I=null,F=null,O=null,L=null,Te.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:ye,bindFramebuffer:Qe,drawBuffers:Ne,useProgram:Mt,setBlending:Rt,setMaterial:Ht,setFlipSided:ht,setCullFace:Ut,setLineWidth:en,setPolygonOffset:yn,setScissorTest:$t,activeTexture:Nt,bindTexture:Z,unbindTexture:un,compressedTexImage2D:At,compressedTexImage3D:V,texImage2D:fe,texImage3D:pe,pixelStorei:Je,getParameter:ke,updateUBOMapping:it,uniformBlockBinding:je,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:w,texSubImage3D:se,compressedTexSubImage2D:ce,compressedTexSubImage3D:he,scissor:Se,viewport:Oe,reset:_t}}function qx(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new lt,c=new WeakMap,f=new Set;let d;const h=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(V,w){return g?new OffscreenCanvas(V,w):wa("canvas")}function p(V,w,se){let ce=1;const he=At(V);if((he.width>se||he.height>se)&&(ce=se/Math.max(he.width,he.height)),ce<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const Pe=Math.floor(ce*he.width),Fe=Math.floor(ce*he.height);d===void 0&&(d=v(Pe,Fe));const fe=w?v(Pe,Fe):d;return fe.width=Pe,fe.height=Fe,fe.getContext("2d").drawImage(V,0,0,Pe,Fe),yt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Pe+"x"+Fe+")."),fe}else return"data"in V&&yt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),V;return V}function m(V){return V.generateMipmaps}function y(V){n.generateMipmap(V)}function R(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(V,w,se,ce,he,Pe=!1){if(V!==null){if(n[V]!==void 0)return n[V];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Fe;ce&&(Fe=e.get("EXT_texture_norm16"),Fe||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===n.RED&&(se===n.FLOAT&&(fe=n.R32F),se===n.HALF_FLOAT&&(fe=n.R16F),se===n.UNSIGNED_BYTE&&(fe=n.R8),se===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.R16_EXT),se===n.SHORT&&Fe&&(fe=Fe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.R8UI),se===n.UNSIGNED_SHORT&&(fe=n.R16UI),se===n.UNSIGNED_INT&&(fe=n.R32UI),se===n.BYTE&&(fe=n.R8I),se===n.SHORT&&(fe=n.R16I),se===n.INT&&(fe=n.R32I)),w===n.RG&&(se===n.FLOAT&&(fe=n.RG32F),se===n.HALF_FLOAT&&(fe=n.RG16F),se===n.UNSIGNED_BYTE&&(fe=n.RG8),se===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RG16_EXT),se===n.SHORT&&Fe&&(fe=Fe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RG8UI),se===n.UNSIGNED_SHORT&&(fe=n.RG16UI),se===n.UNSIGNED_INT&&(fe=n.RG32UI),se===n.BYTE&&(fe=n.RG8I),se===n.SHORT&&(fe=n.RG16I),se===n.INT&&(fe=n.RG32I)),w===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),se===n.UNSIGNED_INT&&(fe=n.RGB32UI),se===n.BYTE&&(fe=n.RGB8I),se===n.SHORT&&(fe=n.RGB16I),se===n.INT&&(fe=n.RGB32I)),w===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),se===n.UNSIGNED_INT&&(fe=n.RGBA32UI),se===n.BYTE&&(fe=n.RGBA8I),se===n.SHORT&&(fe=n.RGBA16I),se===n.INT&&(fe=n.RGBA32I)),w===n.RGB&&(se===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RGB16_EXT),se===n.SHORT&&Fe&&(fe=Fe.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),w===n.RGBA){const pe=Pe?Sa:It.getTransfer(he);se===n.FLOAT&&(fe=n.RGBA32F),se===n.HALF_FLOAT&&(fe=n.RGBA16F),se===n.UNSIGNED_BYTE&&(fe=pe===Kt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RGBA16_EXT),se===n.SHORT&&Fe&&(fe=Fe.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function A(V,w){let se;return V?w===null||w===Bi||w===nr?se=n.DEPTH24_STENCIL8:w===Ui?se=n.DEPTH32F_STENCIL8:w===tr&&(se=n.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===nr?se=n.DEPTH_COMPONENT24:w===Ui?se=n.DEPTH_COMPONENT32F:w===tr&&(se=n.DEPTH_COMPONENT16),se}function P(V,w){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==Rn&&V.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?w.mipmaps.length:1}function B(V){const w=V.target;w.removeEventListener("dispose",B),x(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&f.delete(w)}function b(V){const w=V.target;w.removeEventListener("dispose",b),T(w)}function x(V){const w=i.get(V);if(w.__webglInit===void 0)return;const se=V.source,ce=h.get(se);if(ce){const he=ce[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(V),Object.keys(ce).length===0&&h.delete(se)}i.remove(V)}function S(V){const w=i.get(V);n.deleteTexture(w.__webglTexture);const se=V.source,ce=h.get(se);delete ce[w.__cacheKey],r.memory.textures--}function T(V){const w=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let he=0;he<w.__webglFramebuffer[ce].length;he++)n.deleteFramebuffer(w.__webglFramebuffer[ce][he]);else n.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[ce]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=V.textures;for(let ce=0,he=se.length;ce<he;ce++){const Pe=i.get(se[ce]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),r.memory.textures--),i.remove(se[ce])}i.remove(V)}let I=0;function F(){I=0}function O(){return I}function L(V){I=V}function k(){const V=I;return V>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,V}function E(V){const w=[];return w.push(V.wrapS),w.push(V.wrapT),w.push(V.wrapR||0),w.push(V.magFilter),w.push(V.minFilter),w.push(V.anisotropy),w.push(V.internalFormat),w.push(V.format),w.push(V.type),w.push(V.generateMipmaps),w.push(V.premultiplyAlpha),w.push(V.flipY),w.push(V.unpackAlignment),w.push(V.colorSpace),w.join()}function U(V,w){const se=i.get(V);if(V.isVideoTexture&&Z(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&se.__version!==V.version){const ce=V.image;if(ce===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(se,V,w);return}}else V.isExternalTexture&&(se.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+w)}function N(V,w){const se=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&se.__version!==V.version){ye(se,V,w);return}else V.isExternalTexture&&(se.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+w)}function $(V,w){const se=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&se.__version!==V.version){ye(se,V,w);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+w)}function z(V,w){const se=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&se.__version!==V.version){Qe(se,V,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+w)}const oe={[xa]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},ae={[Rn]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Te={[$0]:n.NEVER,[Z0]:n.ALWAYS,[X0]:n.LESS,[Cu]:n.LEQUAL,[q0]:n.EQUAL,[Ru]:n.GEQUAL,[Y0]:n.GREATER,[K0]:n.NOTEQUAL};function Re(V,w){if(w.type===Ui&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===nl||w.magFilter===xr||w.magFilter===ws||w.minFilter===vn||w.minFilter===nl||w.minFilter===xr||w.minFilter===ws)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,oe[w.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,oe[w.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,oe[w.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,ae[w.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,ae[w.minFilter]),w.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rn||w.minFilter!==xr&&w.minFilter!==ws||w.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(V,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function $e(V,w){let se=!1;V.__webglInit===void 0&&(V.__webglInit=!0,w.addEventListener("dispose",B));const ce=w.source;let he=h.get(ce);he===void 0&&(he={},h.set(ce,he));const Pe=E(w);if(Pe!==V.__cacheKey){he[Pe]===void 0&&(he[Pe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,se=!0),he[Pe].usedTimes++;const Fe=he[V.__cacheKey];Fe!==void 0&&(he[V.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(w)),V.__cacheKey=Pe,V.__webglTexture=he[Pe].texture}return se}function Y(V,w,se){return Math.floor(Math.floor(V/se)/w)}function J(V,w,se,ce){const Pe=V.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,se,ce,w.data);else{Pe.sort((Je,Se)=>Je.start-Se.start);let Fe=0;for(let Je=1;Je<Pe.length;Je++){const Se=Pe[Fe],Oe=Pe[Je],it=Se.start+Se.count,je=Y(Oe.start,w.width,4),_t=Y(Se.start,w.width,4);Oe.start<=it+1&&je===_t&&Y(Oe.start+Oe.count-1,w.width,4)===je?Se.count=Math.max(Se.count,Oe.start+Oe.count-Se.start):(++Fe,Pe[Fe]=Oe)}Pe.length=Fe+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),ke=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Je=0,Se=Pe.length;Je<Se;Je++){const Oe=Pe[Je],it=Math.floor(Oe.start/4),je=Math.ceil(Oe.count/4),_t=it%w.width,j=Math.floor(it/w.width),Be=je,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,_t,j,Be,me,se,ce,w.data)}V.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function ye(V,w,se){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);const he=$e(V,w),Pe=w.source;t.bindTexture(ce,V.__webglTexture,n.TEXTURE0+se);const Fe=i.get(Pe);if(Pe.version!==Fe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const me=It.getPrimaries(It.workingColorSpace),ze=w.colorSpace===hs?null:It.getPrimaries(w.colorSpace),He=w.colorSpace===hs||me===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=p(w.image,!1,s.maxTextureSize);pe=un(w,pe);const ke=o.convert(w.format,w.colorSpace),Je=o.convert(w.type);let Se=M(w.internalFormat,ke,Je,w.normalized,w.colorSpace,w.isVideoTexture);Re(ce,w);let Oe;const it=w.mipmaps,je=w.isVideoTexture!==!0,_t=Fe.__version===void 0||he===!0,j=Pe.dataReady,Be=P(w,pe);if(w.isDepthTexture)Se=A(w.format===Es,w.type),_t&&(je?t.texStorage2D(n.TEXTURE_2D,1,Se,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Se,pe.width,pe.height,0,ke,Je,null));else if(w.isDataTexture)if(it.length>0){je&&_t&&t.texStorage2D(n.TEXTURE_2D,Be,Se,it[0].width,it[0].height);for(let me=0,ze=it.length;me<ze;me++)Oe=it[me],je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Oe.width,Oe.height,ke,Je,Oe.data):t.texImage2D(n.TEXTURE_2D,me,Se,Oe.width,Oe.height,0,ke,Je,Oe.data);w.generateMipmaps=!1}else je?(_t&&t.texStorage2D(n.TEXTURE_2D,Be,Se,pe.width,pe.height),j&&J(w,pe,ke,Je)):t.texImage2D(n.TEXTURE_2D,0,Se,pe.width,pe.height,0,ke,Je,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){je&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Se,it[0].width,it[0].height,pe.depth);for(let me=0,ze=it.length;me<ze;me++)if(Oe=it[me],w.format!==yi)if(ke!==null)if(je){if(j)if(w.layerUpdates.size>0){const He=Hd(Oe.width,Oe.height,w.format,w.type);for(const xe of w.layerUpdates){const ot=Oe.data.subarray(xe*He/Oe.data.BYTES_PER_ELEMENT,(xe+1)*He/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,xe,Oe.width,Oe.height,1,ke,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Oe.width,Oe.height,pe.depth,ke,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Se,Oe.width,Oe.height,pe.depth,0,Oe.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Oe.width,Oe.height,pe.depth,ke,Je,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Se,Oe.width,Oe.height,pe.depth,0,ke,Je,Oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{je&&_t&&t.texStorage2D(n.TEXTURE_2D,Be,Se,it[0].width,it[0].height);for(let me=0,ze=it.length;me<ze;me++)Oe=it[me],w.format!==yi?ke!==null?je?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Oe.width,Oe.height,ke,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Se,Oe.width,Oe.height,0,Oe.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Oe.width,Oe.height,ke,Je,Oe.data):t.texImage2D(n.TEXTURE_2D,me,Se,Oe.width,Oe.height,0,ke,Je,Oe.data)}else if(w.isDataArrayTexture)if(je){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Se,pe.width,pe.height,pe.depth),j)if(w.layerUpdates.size>0){const me=Hd(pe.width,pe.height,w.format,w.type);for(const ze of w.layerUpdates){const He=pe.data.subarray(ze*me/pe.data.BYTES_PER_ELEMENT,(ze+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,pe.width,pe.height,1,ke,Je,He)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ke,Je,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,pe.width,pe.height,pe.depth,0,ke,Je,pe.data);else if(w.isData3DTexture)je?(_t&&t.texStorage3D(n.TEXTURE_3D,Be,Se,pe.width,pe.height,pe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ke,Je,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Se,pe.width,pe.height,pe.depth,0,ke,Je,pe.data);else if(w.isFramebufferTexture){if(_t)if(je)t.texStorage2D(n.TEXTURE_2D,Be,Se,pe.width,pe.height);else{let me=pe.width,ze=pe.height;for(let He=0;He<Be;He++)t.texImage2D(n.TEXTURE_2D,He,Se,me,ze,0,ke,Je,null),me>>=1,ze>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),pe.parentNode!==me){me.appendChild(pe),f.add(w),me.onpaint=ze=>{const He=ze.changedElements;for(const xe of f)He.includes(xe.image)&&(xe.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{const He=n.RGBA,xe=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,xe,ot,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(je&&_t){const me=At(it[0]);t.texStorage2D(n.TEXTURE_2D,Be,Se,me.width,me.height)}for(let me=0,ze=it.length;me<ze;me++)Oe=it[me],je?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ke,Je,Oe):t.texImage2D(n.TEXTURE_2D,me,Se,ke,Je,Oe);w.generateMipmaps=!1}else if(je){if(_t){const me=At(pe);t.texStorage2D(n.TEXTURE_2D,Be,Se,me.width,me.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,Je,pe)}else t.texImage2D(n.TEXTURE_2D,0,Se,ke,Je,pe);m(w)&&y(ce),Fe.__version=Pe.version,w.onUpdate&&w.onUpdate(w)}V.__version=w.version}function Qe(V,w,se){if(w.image.length!==6)return;const ce=$e(V,w),he=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+se);const Pe=i.get(he);if(he.version!==Pe.__version||ce===!0){t.activeTexture(n.TEXTURE0+se);const Fe=It.getPrimaries(It.workingColorSpace),fe=w.colorSpace===hs?null:It.getPrimaries(w.colorSpace),pe=w.colorSpace===hs||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const ke=w.isCompressedTexture||w.image[0].isCompressedTexture,Je=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let xe=0;xe<6;xe++)!ke&&!Je?Se[xe]=p(w.image[xe],!0,s.maxCubemapSize):Se[xe]=Je?w.image[xe].image:w.image[xe],Se[xe]=un(w,Se[xe]);const Oe=Se[0],it=o.convert(w.format,w.colorSpace),je=o.convert(w.type),_t=M(w.internalFormat,it,je,w.normalized,w.colorSpace),j=w.isVideoTexture!==!0,Be=Pe.__version===void 0||ce===!0,me=he.dataReady;let ze=P(w,Oe);Re(n.TEXTURE_CUBE_MAP,w);let He;if(ke){j&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,_t,Oe.width,Oe.height);for(let xe=0;xe<6;xe++){He=Se[xe].mipmaps;for(let ot=0;ot<He.length;ot++){const st=He[ot];w.format!==yi?it!==null?j?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,st.width,st.height,it,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,_t,st.width,st.height,0,st.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,st.width,st.height,it,je,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,_t,st.width,st.height,0,it,je,st.data)}}}else{if(He=w.mipmaps,j&&Be){He.length>0&&ze++;const xe=At(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,_t,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Je){j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Se[xe].width,Se[xe].height,it,je,Se[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_t,Se[xe].width,Se[xe].height,0,it,je,Se[xe].data);for(let ot=0;ot<He.length;ot++){const Gt=He[ot].image[xe].image;j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,Gt.width,Gt.height,it,je,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,_t,Gt.width,Gt.height,0,it,je,Gt.data)}}else{j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,it,je,Se[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_t,it,je,Se[xe]);for(let ot=0;ot<He.length;ot++){const st=He[ot];j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,it,je,st.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,_t,it,je,st.image[xe])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),Pe.__version=he.version,w.onUpdate&&w.onUpdate(w)}V.__version=w.version}function Ne(V,w,se,ce,he,Pe){const Fe=o.convert(se.format,se.colorSpace),fe=o.convert(se.type),pe=M(se.internalFormat,Fe,fe,se.normalized,se.colorSpace),ke=i.get(w),Je=i.get(se);if(Je.__renderTarget=w,!ke.__hasExternalTextures){const Se=Math.max(1,w.width>>Pe),Oe=Math.max(1,w.height>>Pe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Pe,pe,Se,Oe,w.depth,0,Fe,fe,null):t.texImage2D(he,Pe,pe,Se,Oe,0,Fe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,V),Nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,he,Je.__webglTexture,0,$t(w)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,he,Je.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(V,w,se){if(n.bindRenderbuffer(n.RENDERBUFFER,V),w.depthBuffer){const ce=w.depthTexture,he=ce&&ce.isDepthTexture?ce.type:null,Pe=A(w.stencilBuffer,he),Fe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Nt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(w),Pe,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(w),Pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,V)}else{const ce=w.textures;for(let he=0;he<ce.length;he++){const Pe=ce[he],Fe=o.convert(Pe.format,Pe.colorSpace),fe=o.convert(Pe.type),pe=M(Pe.internalFormat,Fe,fe,Pe.normalized,Pe.colorSpace);Nt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(w),pe,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(V,w,se){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,V),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",B)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Re(n.TEXTURE_CUBE_MAP,w.depthTexture);const ke=o.convert(w.depthTexture.format),Je=o.convert(w.depthTexture.type);let Se;w.depthTexture.format===ts?Se=n.DEPTH_COMPONENT24:w.depthTexture.format===Es&&(Se=n.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Se,w.width,w.height,0,ke,Je,null)}}else U(w.depthTexture,0);const Pe=he.__webglTexture,Fe=$t(w),fe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,pe=w.depthTexture.format===Es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)Nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Pe,0,Fe):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Pe,0);else if(w.depthTexture.format===Es)Nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Pe,0,Fe):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(V){const w=i.get(V),se=V.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==V.depthTexture){const ce=V.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",he)};ce.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ce}if(V.depthTexture&&!w.__autoAllocateDepthBuffer)if(se)for(let ce=0;ce<6;ce++)Wt(w.__webglFramebuffer[ce],V,ce);else{const ce=V.texture.mipmaps;ce&&ce.length>0?Wt(w.__webglFramebuffer[0],V,0):Wt(w.__webglFramebuffer,V,0)}else if(se){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),Mt(w.__webglDepthbuffer[ce],V,!1);else{const he=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}}else{const ce=V.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Mt(w.__webglDepthbuffer,V,!1);else{const he=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(V,w,se){const ce=i.get(V);w!==void 0&&Ne(ce.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&vt(V)}function Ht(V){const w=V.texture,se=i.get(V),ce=i.get(w);V.addEventListener("dispose",b);const he=V.textures,Pe=V.isWebGLCubeRenderTarget===!0,Fe=he.length>1;if(Fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,r.memory.textures++),Pe){se.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer[fe]=[];for(let pe=0;pe<w.mipmaps.length;pe++)se.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else se.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)se.__webglFramebuffer[fe]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let fe=0,pe=he.length;fe<pe;fe++){const ke=i.get(he[fe]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),r.memory.textures++)}if(V.samples>0&&Nt(V)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let fe=0;fe<he.length;fe++){const pe=he[fe];se.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);const ke=o.convert(pe.format,pe.colorSpace),Je=o.convert(pe.type),Se=M(pe.internalFormat,ke,Je,pe.normalized,pe.colorSpace,V.isXRRenderTarget===!0),Oe=$t(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Se,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(se.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Re(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Ne(se.__webglFramebuffer[fe][pe],V,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else Ne(se.__webglFramebuffer[fe],V,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let fe=0,pe=he.length;fe<pe;fe++){const ke=he[fe],Je=i.get(ke);let Se=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Se=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Je.__webglTexture),Re(Se,ke),Ne(se.__webglFramebuffer,V,ke,n.COLOR_ATTACHMENT0+fe,Se,0),m(ke)&&y(Se)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(fe=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ce.__webglTexture),Re(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Ne(se.__webglFramebuffer[pe],V,w,n.COLOR_ATTACHMENT0,fe,pe);else Ne(se.__webglFramebuffer,V,w,n.COLOR_ATTACHMENT0,fe,0);m(w)&&y(fe),t.unbindTexture()}V.depthBuffer&&vt(V)}function ht(V){const w=V.textures;for(let se=0,ce=w.length;se<ce;se++){const he=w[se];if(m(he)){const Pe=R(V),Fe=i.get(he).__webglTexture;t.bindTexture(Pe,Fe),y(Pe),t.unbindTexture()}}}const Ut=[],en=[];function yn(V){if(V.samples>0){if(Nt(V)===!1){const w=V.textures,se=V.width,ce=V.height;let he=n.COLOR_BUFFER_BIT;const Pe=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(V),fe=w.length>1;if(fe)for(let ke=0;ke<w.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const pe=V.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ke=0;ke<w.length;ke++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[ke]);const Je=i.get(w[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,se,ce,0,0,se,ce,he,n.NEAREST),l===!0&&(Ut.length=0,en.length=0,Ut.push(n.COLOR_ATTACHMENT0+ke),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(Ut.push(Pe),en.push(Pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,en)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ke=0;ke<w.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[ke]);const Je=i.get(w[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){const w=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function $t(V){return Math.min(s.maxSamples,V.samples)}function Nt(V){const w=i.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Z(V){const w=r.render.frame;c.get(V)!==w&&(c.set(V,w),V.update())}function un(V,w){const se=V.colorSpace,ce=V.format,he=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||se!==ba&&se!==hs&&(It.getTransfer(se)===Kt?(ce!==yi||he!==oi)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",se)),w}function At(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Rt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Yx(n,e){function t(i,s=hs){let o;const r=It.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===wf)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Cf)return n.RGB;if(i===yi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===Rf)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Tu)return n.RG_INTEGER;if(i===Au)return n.RGBA_INTEGER;if(i===la||i===ca||i===ua||i===da)if(r===Kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===la)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===la)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===xc||i===yc||i===Mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===_c)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===ya||i===Ac)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===bc||i===Sc)return r===Kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===wc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return o.COMPRESSED_R11_EAC;if(i===Tc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return o.COMPRESSED_RG11_EAC;if(i===Ac)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Cc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return r===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Gc)return r===Kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Xc||i===Ma||i===qc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new zf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _n({vertexShader:Kx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jx extends Is{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Jx,m={},y=t.getContextAttributes();let R=null,M=null;const A=[],P=[],B=new lt;let b=null,x=null;const S=new Jn;S.viewport=new jt;const T=new Jn;T.viewport=new jt;const I=[S,T],F=new eg;let O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new cl,A[Y]=J),J.getHandSpace()};function k(Y){const J=P.indexOf(Y.inputSource);if(J===-1)return;const ye=A[J];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,u||r),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<A.length;Y++){const J=P[Y];J!==null&&(P[Y]=null,A[Y].disconnect(J))}O=null,L=null,p.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(R),h=null,d=null,f=null,s=null,M=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(B.width,B.height,!1),x!==null){const Y=x.camera;Y.fov=x.fov,Y.zoom=x.zoom,Y.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",E),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(B),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Qe=null,Ne=null;y.depth&&(Ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?Es:ts,Qe=y.stencil?nr:Bi);const Mt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:yi,type:oi,depthTexture:new or(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ln(h.framebufferWidth,h.framebufferHeight,{format:yi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(Y){for(let J=0;J<Y.removed.length;J++){const ye=Y.removed[J],Qe=P.indexOf(ye);Qe>=0&&(P[Qe]=null,A[Qe].disconnect(ye))}for(let J=0;J<Y.added.length;J++){const ye=Y.added[J];let Qe=P.indexOf(ye);if(Qe===-1){for(let Mt=0;Mt<A.length;Mt++)if(Mt>=P.length){P.push(ye),Qe=Mt;break}else if(P[Mt]===null){P[Mt]=ye,Qe=Mt;break}if(Qe===-1)break}const Ne=A[Qe];Ne&&Ne.connect(ye)}}const N=new X,$=new X;function z(Y,J,ye){N.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);const Qe=N.distanceTo($),Ne=J.projectionMatrix.elements,Mt=ye.projectionMatrix.elements,Wt=Ne[14]/(Ne[10]-1),vt=Ne[14]/(Ne[10]+1),Rt=(Ne[9]+1)/Ne[5],Ht=(Ne[9]-1)/Ne[5],ht=(Ne[8]-1)/Ne[0],Ut=(Mt[8]+1)/Mt[0],en=Wt*ht,yn=Wt*Ut,$t=Qe/(-ht+Ut),Nt=$t*-ht;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ($t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ne[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Z=Wt+$t,un=vt+$t,At=en-Nt,V=yn+(Qe-Nt),w=Rt*vt/un*Z,se=Ht*vt/un*Z;Y.projectionMatrix.makePerspective(At,V,w,se,Z,un),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function oe(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),F.near=T.near=S.near=J,F.far=T.far=S.far=ye,(O!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,L=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;const Qe=Y.parent,Ne=F.cameras;oe(F,Qe);for(let Mt=0;Mt<Ne.length;Mt++)oe(Ne[Mt],Qe);Ne.length===2?z(F,S,T):F.projectionMatrix.copy(S.projectionMatrix),x===null&&Y.isPerspectiveCamera&&(x={camera:Y,fov:Y.fov,zoom:Y.zoom}),ae(Y,F,Qe)};function ae(Y,J,ye){ye===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=po*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Te=null;function Re(Y,J){if(c=J.getViewerPose(u||r),g=J,c!==null){const ye=c.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Qe=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Qe=!0);for(let vt=0;vt<ye.length;vt++){const Rt=ye[vt];let Ht=null;if(h!==null)Ht=h.getViewport(Rt);else{const Ut=f.getViewSubImage(d,Rt);Ht=Ut.viewport,vt===0&&(e.setRenderTargetTextures(M,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(M))}let ht=I[vt];ht===void 0&&(ht=new Jn,ht.layers.enable(vt),ht.viewport=new jt,I[vt]=ht),ht.matrix.fromArray(Rt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Rt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),vt===0&&(F.matrix.copy(ht.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Qe===!0&&F.cameras.push(ht)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const vt=f.getDepthInformation(ye[0]);vt&&vt.isValid&&vt.texture&&p.init(vt,s.renderState)}if(Ne&&Ne.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let vt=0;vt<ye.length;vt++){const Rt=ye[vt].camera;if(Rt){let Ht=m[Rt];Ht||(Ht=new zf,m[Rt]=Ht);const ht=f.getCameraImage(Rt);Ht.sourceTexture=ht}}}}for(let ye=0;ye<A.length;ye++){const Qe=P[ye],Ne=A[ye];Qe!==null&&Ne!==void 0&&Ne.update(Qe,J,u||r)}Te&&Te(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const $e=new Xf;$e.setAnimationLoop(Re),this.setAnimationLoop=function(Y){Te=Y},this.dispose=function(){}}}const Qx=new Qt,Qf=new St;Qf.set(-1,0,0,0,1,0,0,0,1);function ey(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Hf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,R):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),R=y.envMap,M=y.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const P=A.program;i.uniformBlockBinding(M,P)}function u(M,A){let P=s[M.id];P===void 0&&(p(M),P=c(M),s[M.id]=P,M.addEventListener("dispose",y));const B=A.program;i.updateUBOMapping(M,B);const b=e.render.frame;o[M.id]!==b&&(d(M),o[M.id]=b)}function c(M){const A=f();M.__bindingPointIndex=A;const P=n.createBuffer(),B=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,B,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,P),P}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const A=s[M.id],P=M.uniforms,B=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,x=P.length;b<x;b++){const S=P[b];if(Array.isArray(S))for(let T=0,I=S.length;T<I;T++)h(S[T],b,T,B);else h(S,b,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,P,B){if(v(M,A,P,B)===!0){const b=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let T=0;T<x.length;T++){const I=x[T],F=m(I);g(I,M.__data,S),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(S+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function g(M,A,P){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,P)}function v(M,A,P,B){const b=M.value,x=A+"_"+P;if(B[x]===void 0)return typeof b=="number"||typeof b=="boolean"?B[x]=b:ArrayBuffer.isView(b)?B[x]=b.slice():B[x]=b.clone(),!0;{const S=B[x];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return B[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(M){const A=M.uniforms;let P=0;const B=16;for(let x=0,S=A.length;x<S;x++){const T=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,F=T.length;I<F;I++){const O=T[I],L=Array.isArray(O.value)?O.value:[O.value];for(let k=0,E=L.length;k<E;k++){const U=L[k],N=m(U),$=P%B,z=$%N.boundary,oe=$+z;P+=z,oe!==0&&B-oe<N.storage&&(P+=B-oe),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=P,P+=N.storage}}}const b=P%B;return b>0&&(P+=B-b),M.__size=P,M.__cache={},this}function m(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",M),A}function y(M){const A=M.target;A.removeEventListener("dispose",y);const P=r.indexOf(A.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function R(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function iy(){return Ai===null&&(Ai=new km(ny,16,16,Ps,kn),Ai.name="DFG_LUT",Ai.minFilter=vn,Ai.magFilter=vn,Ai.wrapS=Ji,Ai.wrapT=Ji,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class sy{constructor(e={}){const{canvas:t=j0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=oi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=h,p=new Set([Au,Tu,Eu]),m=new Set([oi,Bi,tr,nr,Su,wu]),y=new Uint32Array(4),R=new Int32Array(4),M=new X;let A=null,P=null;const B=[],b=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let T=!1,I=null,F=null,O=null,L=null;this._outputColorSpace=gn;let k=0,E=0,U=null,N=-1,$=null;const z=new jt,oe=new jt;let ae=null;const Te=new et(0);let Re=0,$e=t.width,Y=t.height,J=1,ye=null,Qe=null;const Ne=new jt(0,0,$e,Y),Mt=new jt(0,0,$e,Y);let Wt=!1;const vt=new Iu;let Rt=!1,Ht=!1;const ht=new Qt,Ut=new X,en=new jt,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Nt(){return U===null?J:1}let Z=i;function un(C,W){return t.getContext(C,W)}let At,V,w,se,ce,he,Pe,Fe,fe,pe,ke,Je,Se,Oe,it,je,_t,j,Be,me,ze,He,xe;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Ft,!1),t.addEventListener("webglcontextcreationerror",Bn,!1),Z===null){const W="webgl2";if(Z=un(W,C),Z===null)throw un(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(C){throw t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),zt("WebGLRenderer: "+C.message),C}function ot(){At=new i1(Z),At.init(),ze=new Yx(Z,At),V=new q_(Z,At,e,ze),w=new Xx(Z,At),V.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),F=Z.createFramebuffer(),O=Z.createFramebuffer(),L=Z.createFramebuffer(),se=new r1(Z),ce=new Dx,he=new qx(Z,At,w,ce,V,ze,se),Pe=new n1(S),Fe=new lg(Z),He=new $_(Z,Fe),fe=new s1(Z,Fe,se,He),pe=new l1(Z,fe,Fe,He,se),j=new a1(Z,V,he),it=new Y_(ce),ke=new Lx(S,Pe,At,V,He,it),Je=new ey(S,ce),Se=new Ux,Oe=new zx(At),_t=new W_(S,Pe,w,pe,g,l),je=new $x(S,pe,V),xe=new ty(Z,se,V,w),Be=new X_(Z,At,se),me=new o1(Z,At,se),se.programs=ke.programs,S.capabilities=V,S.extensions=At,S.properties=ce,S.renderLists=Se,S.shadowMap=je,S.state=w,S.info=se}v!==oi&&(x=new u1(v,t.width,t.height,a,s,o));const st=new jx(S,Z);this.xr=st,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=At.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=At.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize($e,Y,!1))},this.getSize=function(C){return C.set($e,Y)},this.setSize=function(C,W,re=!0){if(st.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=C,Y=W,t.width=Math.floor(C*J),t.height=Math.floor(W*J),re===!0&&(t.style.width=C+"px",t.style.height=W+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set($e*J,Y*J).floor()},this.setDrawingBufferSize=function(C,W,re){$e=C,Y=W,J=re,t.width=Math.floor(C*re),t.height=Math.floor(W*re),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v===oi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,W,re,ne){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,W,re,ne),w.viewport(z.copy(Ne).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,W,re,ne){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,W,re,ne),w.scissor(oe.copy(Mt).multiplyScalar(J).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){w.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){Qe=C},this.getClearColor=function(C){return C.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,re=!0){let ne=0;if(C){let ee=!1;if(U!==null){const ve=U.texture.format;ee=p.has(ve)}if(ee){const ve=U.texture.type,be=m.has(ve),ue=_t.getClearColor(),Ee=_t.getClearAlpha(),_e=ue.r,Ye=ue.g,ft=ue.b;be?(y[0]=_e,y[1]=Ye,y[2]=ft,y[3]=Ee,Z.clearBufferuiv(Z.COLOR,0,y)):(R[0]=_e,R[1]=Ye,R[2]=ft,R[3]=Ee,Z.clearBufferiv(Z.COLOR,0,R))}else ne|=Z.COLOR_BUFFER_BIT}W&&(ne|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),_t.dispose(),Se.dispose(),Oe.dispose(),ce.dispose(),Pe.dispose(),pe.dispose(),He.dispose(),xe.dispose(),ke.dispose(),st.dispose(),st.removeEventListener("sessionstart",le),st.removeEventListener("sessionend",ge),De.stop()};function Gt(C){C.preventDefault(),Ea("WebGLRenderer: Context Lost."),T=!0}function Ft(){Ea("WebGLRenderer: Context Restored."),T=!1;const C=se.autoReset,W=je.enabled,re=je.autoUpdate,ne=je.needsUpdate,ee=je.type;ot(),se.autoReset=C,je.enabled=W,je.autoUpdate=re,je.needsUpdate=ne,je.type=ee}function Bn(C){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dn(C){const W=C.target;W.removeEventListener("dispose",dn),Hi(W)}function Hi(C){is(C),ce.remove(C)}function is(C){const W=ce.get(C).programs;W!==void 0&&(W.forEach(function(re){ke.releaseProgram(re)}),C.isShaderMaterial&&ke.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,re,ne,ee,ve){W===null&&(W=yn);const be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ue=Pt(C,W,re,ne,ee);w.setMaterial(ne,be);let Ee=re.index,_e=1;if(ne.wireframe===!0){if(Ee=fe.getWireframeAttribute(re),Ee===void 0)return;_e=2}const Ye=re.drawRange,ft=re.attributes.position;let Ze=Ye.start*_e,tt=(Ye.start+Ye.count)*_e;ve!==null&&(Ze=Math.max(Ze,ve.start*_e),tt=Math.min(tt,(ve.start+ve.count)*_e)),Ee!==null?(Ze=Math.max(Ze,0),tt=Math.min(tt,Ee.count)):ft!=null&&(Ze=Math.max(Ze,0),tt=Math.min(tt,ft.count));const mt=tt-Ze;if(mt<0||mt===1/0)return;He.setup(ee,ne,ue,re,Ee);let ut,rt=Be;if(Ee!==null&&(ut=Fe.get(Ee),rt=me,rt.setIndex(ut)),ee.isMesh)ne.wireframe===!0?(w.setLineWidth(ne.wireframeLinewidth*Nt()),rt.setMode(Z.LINES)):rt.setMode(Z.TRIANGLES);else if(ee.isLine){let qt=ne.linewidth;qt===void 0&&(qt=1),w.setLineWidth(qt*Nt()),ee.isLineSegments?rt.setMode(Z.LINES):ee.isLineLoop?rt.setMode(Z.LINE_LOOP):rt.setMode(Z.LINE_STRIP)}else ee.isPoints?rt.setMode(Z.POINTS):ee.isSprite&&rt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(At.get("WEBGL_multi_draw"))rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const qt=ee._multiDrawStarts,Ge=ee._multiDrawCounts,sn=ee._multiDrawCount,bt=Ee?Fe.get(Ee).bytesPerElement:1,rn=ce.get(ne).currentProgram.getUniforms();for(let Mn=0;Mn<sn;Mn++)rn.setValue(Z,"_gl_DrawID",Mn),rt.render(qt[Mn]/bt,Ge[Mn])}else if(ee.isInstancedMesh)rt.renderInstances(Ze,mt,ee.count);else if(re.isInstancedBufferGeometry){const qt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ge=Math.min(re.instanceCount,qt);rt.renderInstances(Ze,mt,Ge)}else rt.render(Ze,mt)};function wi(C,W,re,ne){I!==null&&C.isNodeMaterial&&I.setObject(ne,C),Rt===!0&&it.setState(C,re,!1),C.transparent===!0&&C.side===ui&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,ct(C,W,ne),C.side=Cs,C.needsUpdate=!0,ct(C,W,ne),C.side=ui):ct(C,W,ne)}this.compile=function(C,W,re=null){re===null&&(re=C),I!==null&&I.renderStart(C,W,re),P=Oe.get(re),P.init(W),b.push(P),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(P.pushLight(ee),ee.castShadow&&P.pushShadow(ee))}),C!==re&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(P.pushLight(ee),ee.castShadow&&P.pushShadow(ee))}),P.setupLights(),I!==null&&I.updateLights(P.state.lightsArray),Ht=this.localClippingEnabled,Rt=it.init(this.clippingPlanes,Ht),Rt===!0&&it.setGlobalState(this.clippingPlanes,W),I!==null&&je.render(P.state.shadowsArray,re,W);const ne=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const ve=ee.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){const ue=ve[be];wi(ue,re,W,ee),ne.add(ue)}else wi(ve,re,W,ee),ne.add(ve)}),P=b.pop(),I!==null&&I.renderEnd(),ne},this.compileAsync=function(C,W,re=null){const ne=this.compile(C,W,re);return new Promise(ee=>{function ve(){if(ne.forEach(function(be){const Ee=ce.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&ne.delete(be)}),ne.size===0){ee(C);return}setTimeout(ve,10)}At.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Yn=null;function G(C){Yn&&Yn(C)}function le(){De.stop()}function ge(){De.start()}const De=new Xf;De.setAnimationLoop(G),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(C){Yn=C,st.setAnimationLoop(C),C===null?De.stop():De.start()},st.addEventListener("sessionstart",le),st.addEventListener("sessionend",ge),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(C,W);const re=st.enabled===!0&&st.isPresenting===!0,ne=x!==null&&(U===null||re)&&x.begin(S,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(W),W=st.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,W,U),P=Oe.get(C,b.length),P.init(W),P.state.textureUnits=he.getTextureUnits(),b.push(P),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),vt.setFromProjectionMatrix(ht,Ni,W.reversedDepth),Ht=this.localClippingEnabled,Rt=it.init(this.clippingPlanes,Ht),A=Se.get(C,B.length),A.init(),B.push(A),st.enabled===!0&&st.isPresenting===!0){const be=S.xr.getDepthSensingMesh();be!==null&&Ie(be,W,-1/0,S.sortObjects)}Ie(C,W,0,S.sortObjects),A.finish(),I!==null&&I.updateLights(P.state.lightsArray),S.sortObjects===!0&&A.sort(ye,Qe),$t=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,$t&&_t.addToRenderList(A,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Rt===!0&&it.beginShadows();const ee=P.state.shadowsArray;if(je.render(ee,C,W),Rt===!0&&it.endShadows(),(ne&&x.hasRenderPass())===!1){const be=A.opaque,ue=A.transmissive;if(P.setupLights(),W.isArrayCamera){const Ee=W.cameras;if(ue.length>0)for(let _e=0,Ye=Ee.length;_e<Ye;_e++){const ft=Ee[_e];Ae(be,ue,C,ft)}$t&&_t.render(C);for(let _e=0,Ye=Ee.length;_e<Ye;_e++){const ft=Ee[_e];Ue(A,C,ft,ft.viewport)}}else ue.length>0&&Ae(be,ue,C,W),$t&&_t.render(C),Ue(A,C,W)}U!==null&&E===0&&(he.updateMultisampleRenderTarget(U),he.updateRenderTargetMipmap(U)),ne&&x.end(S),C.isScene===!0&&C.onAfterRender(S,C,W),He.resetDefaultState(),N=-1,$=null,b.pop(),b.length>0?(P=b[b.length-1],he.setTextureUnits(P.state.textureUnits),Rt===!0&&it.setGlobalState(S.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?A=B[B.length-1]:A=null,I!==null&&I.renderEnd()};function Ie(C,W,re,ne){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLightProbeGrid)P.pushLightProbeGrid(C);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(vt)){ne&&en.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ht);const be=pe.update(C),ue=C.material;ue.visible&&A.push(C,be,ue,re,en.z,null,W)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(vt))){const be=pe.update(C),ue=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),en.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),en.copy(be.boundingSphere.center)),en.applyMatrix4(C.matrixWorld).applyMatrix4(ht)),Array.isArray(ue)){const Ee=be.groups;for(let _e=0,Ye=Ee.length;_e<Ye;_e++){const ft=Ee[_e],Ze=ue[ft.materialIndex];Ze&&Ze.visible&&A.push(C,be,Ze,re,en.z,ft,W)}}else ue.visible&&A.push(C,be,ue,re,en.z,null,W)}}const ve=C.children;for(let be=0,ue=ve.length;be<ue;be++)Ie(ve[be],W,re,ne)}function Ue(C,W,re,ne){const{opaque:ee,transmissive:ve,transparent:be}=C;P.setupLightsView(re),Rt===!0&&it.setGlobalState(S.clippingPlanes,re),ne&&w.viewport(z.copy(ne)),ee.length>0&&Q(ee,W,re),ve.length>0&&Q(ve,W,re),be.length>0&&Q(be,W,re),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ae(C,W,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ne.id]===void 0){const Ze=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ne.id]=new Ln(1,1,{generateMipmaps:!0,type:Ze?kn:oi,minFilter:ws,samples:Math.max(4,V.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}const ve=P.state.transmissionRenderTarget[ne.id],be=ne.viewport||z;ve.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);const ue=S.getRenderTarget(),Ee=S.getActiveCubeFace(),_e=S.getActiveMipmapLevel();S.setRenderTarget(ve),S.getClearColor(Te),Re=S.getClearAlpha(),Re<1&&S.setClearColor(16777215,.5),S.clear(),$t&&_t.render(re);const Ye=S.toneMapping;S.toneMapping=ki;const ft=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),P.setupLightsView(ne),Rt===!0&&it.setGlobalState(S.clippingPlanes,ne),Q(C,re,ne),he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let tt=0,mt=W.length;tt<mt;tt++){const ut=W[tt],{object:rt,geometry:qt,material:Ge,group:sn}=ut;if(Ge.side===ui&&rt.layers.test(ne.layers)){const bt=Ge.side;Ge.side=ei,Ge.needsUpdate=!0,we(rt,re,ne,qt,Ge,sn),Ge.side=bt,Ge.needsUpdate=!0,Ze=!0}}Ze===!0&&(he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve))}S.setRenderTarget(ue,Ee,_e),S.setClearColor(Te,Re),ft!==void 0&&(ne.viewport=ft),S.toneMapping=Ye}function Q(C,W,re){const ne=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ve=C.length;ee<ve;ee++){const be=C[ee],{object:ue,geometry:Ee,group:_e}=be;let Ye=be.material;Ye.allowOverride===!0&&ne!==null&&(Ye=ne),ue.layers.test(re.layers)&&we(ue,W,re,Ee,Ye,_e)}}function we(C,W,re,ne,ee,ve){I!==null&&ee.isNodeMaterial&&I.setObject(C,ee),C.onBeforeRender(S,W,re,ne,ee,ve),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(S,W,re,ne,C,ve),ee.transparent===!0&&ee.side===ui&&ee.forceSinglePass===!1?(ee.side=ei,ee.needsUpdate=!0,S.renderBufferDirect(re,W,ne,ee,C,ve),ee.side=Cs,ee.needsUpdate=!0,S.renderBufferDirect(re,W,ne,ee,C,ve),ee.side=ui):S.renderBufferDirect(re,W,ne,ee,C,ve),C.onAfterRender(S,W,re,ne,ee,ve)}function ct(C,W,re){W.isScene!==!0&&(W=yn);const ne=ce.get(C),ee=P.state.lights,ve=P.state.shadowsArray,be=ee.state.version,ue=ke.getParameters(C,ee.state,ve,W,re,P.state.lightProbeGridArray),Ee=ke.getProgramCacheKey(ue);let _e=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;const Ye=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=Pe.get(C.envMap||ne.environment,Ye),ne.envMapRotation=ne.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,_e===void 0&&(C.addEventListener("dispose",dn),_e=new Map,ne.programs=_e);let ft=_e.get(Ee);if(ft!==void 0){if(ne.currentProgram===ft&&ne.lightsStateVersion===be)return qe(C,ue),ft}else ue.uniforms=ke.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,re,ue),C.onBeforeCompile(ue,S),ft=ke.acquireProgram(ue,Ee),_e.set(Ee,ft),ne.uniforms=ue.uniforms;const Ze=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=it.uniform),qe(C,ue),ne.needsLights=Bt(C),ne.lightsStateVersion=be,ne.needsLights&&(Ze.ambientLightColor.value=ee.state.ambient,Ze.lightProbe.value=ee.state.probe,Ze.sunLights.value=ee.state.sun,Ze.sunLightShadows.value=ee.state.sunShadow,Ze.directionalLights.value=ee.state.directional,Ze.directionalLightShadows.value=ee.state.directionalShadow,Ze.spotLights.value=ee.state.spot,Ze.spotLightShadows.value=ee.state.spotShadow,Ze.rectAreaLights.value=ee.state.rectArea,Ze.ltc_1.value=ee.state.rectAreaLTC1,Ze.ltc_2.value=ee.state.rectAreaLTC2,Ze.pointLights.value=ee.state.point,Ze.pointLightShadows.value=ee.state.pointShadow,Ze.hemisphereLights.value=ee.state.hemi,Ze.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ze.sunShadowCascade.value=ee.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ee.state.spotLightMatrix,Ze.spotLightMap.value=ee.state.spotLightMap,Ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),ne.lightProbeGrid=P.state.lightProbeGridArray.length>0,ne.currentProgram=ft,ne.uniformsList=null,ft}function Xe(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=ha.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function qe(C,W){const re=ce.get(C);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function Ct(C,W){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;M.setFromMatrixPosition(W.matrixWorld);for(let re=0,ne=C.length;re<ne;re++){const ee=C[re];if(ee.texture!==null&&ee.boundingBox.containsPoint(M))return ee}return null}function Pt(C,W,re,ne,ee){W.isScene!==!0&&(W=yn),he.resetTextureUnits();const ve=W.fog,be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,ue=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:It.workingColorSpace,Ee=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,_e=Pe.get(ne.envMap||be,Ee),Ye=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ft=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!re.morphAttributes.position,tt=!!re.morphAttributes.normal,mt=!!re.morphAttributes.color;let ut=ki;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ut=S.toneMapping);const rt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,qt=rt!==void 0?rt.length:0,Ge=ce.get(ne),sn=P.state.lights;if(Rt===!0&&(Ht===!0||C!==$)){const Vt=C===$&&ne.id===N;it.setState(ne,C,Vt)}let bt=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==sn.state.version||Ge.outputColorSpace!==ue||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==_e||ne.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==it.numPlanes||Ge.numIntersection!==it.numIntersection)||Ge.vertexAlphas!==Ye||Ge.vertexTangents!==ft||Ge.morphTargets!==Ze||Ge.morphNormals!==tt||Ge.morphColors!==mt||Ge.toneMapping!==ut||Ge.morphTargetsCount!==qt||!!Ge.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(bt=!0):(bt=!0,Ge.__version=ne.version);let rn=Ge.currentProgram;bt===!0&&(rn=ct(ne,W,ee),I&&ne.isNodeMaterial&&I.onUpdateProgram(ne,rn,Ge));let Mn=!1,zn=!1,gt=!1;const dt=rn.getUniforms(),Lt=Ge.uniforms;if(w.useProgram(rn.program)&&(Mn=!0,zn=!0,gt=!0),ne.id!==N&&(N=ne.id,zn=!0),Ge.needsLights){const Vt=Ct(P.state.lightProbeGridArray,ee);Ge.lightProbeGrid!==Vt&&(Ge.lightProbeGrid=Vt,zn=!0)}if(Mn||$!==C){w.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(Z,"projectionMatrix",C.projectionMatrix),dt.setValue(Z,"viewMatrix",C.matrixWorldInverse);const Dn=dt.map.cameraPosition;Dn!==void 0&&Dn.setValue(Z,Ut.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&dt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&dt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,zn=!0,gt=!0)}if(Ge.needsLights&&(sn.state.sunShadowMap.length>0&&dt.setValue(Z,"sunShadowMap",sn.state.sunShadowMap,he),sn.state.directionalShadowMap.length>0&&dt.setValue(Z,"directionalShadowMap",sn.state.directionalShadowMap,he),sn.state.spotShadowMap.length>0&&dt.setValue(Z,"spotShadowMap",sn.state.spotShadowMap,he),sn.state.pointShadowMap.length>0&&dt.setValue(Z,"pointShadowMap",sn.state.pointShadowMap,he)),ee.isSkinnedMesh){dt.setOptional(Z,ee,"bindMatrix"),dt.setOptional(Z,ee,"bindMatrixInverse");const Vt=ee.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),dt.setValue(Z,"boneTexture",Vt.boneTexture,he))}ee.isBatchedMesh&&(dt.setOptional(Z,ee,"batchingTexture"),dt.setValue(Z,"batchingTexture",ee._matricesTexture,he),dt.setOptional(Z,ee,"batchingIdTexture"),dt.setValue(Z,"batchingIdTexture",ee._indirectTexture,he),dt.setOptional(Z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(Z,"batchingColorTexture",ee._colorsTexture,he));const Hn=re.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&j.update(ee,re,rn),(zn||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,dt.setValue(Z,"receiveShadow",ee.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null&&(Lt.envMapIntensity.value=W.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=iy()),zn){if(dt.setValue(Z,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&Xt(Lt,gt),ve&&ne.fog===!0&&Je.refreshFogUniforms(Lt,ve),Je.refreshMaterialUniforms(Lt,ne,J,Y,P.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.lightProbeGrid){const Vt=Ge.lightProbeGrid;Lt.probesSH.value=Vt.texture,Lt.probesMin.value.copy(Vt.boundingBox.min),Lt.probesMax.value.copy(Vt.boundingBox.max),Lt.probesResolution.value.copy(Vt.resolution)}ha.upload(Z,Xe(Ge),Lt,he)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ha.upload(Z,Xe(Ge),Lt,he),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&dt.setValue(Z,"center",ee.center),dt.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(Z,"normalMatrix",ee.normalMatrix),dt.setValue(Z,"modelMatrix",ee.matrixWorld),ne.uniformsGroups!==void 0){const Vt=ne.uniformsGroups;for(let Dn=0,ti=Vt.length;Dn<ti;Dn++){const bo=Vt[Dn];xe.update(bo,rn),xe.bind(bo,rn)}}return rn}function Xt(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Bt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,W,re){const ne=ce.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=W,ce.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const re=ce.get(C);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,re=0){U=C,k=W,E=re;let ne=null,ee=!1,ve=!1;if(C){const ue=ce.get(C);if(ue.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(Z.FRAMEBUFFER,ue.__webglFramebuffer),z.copy(C.viewport),oe.copy(C.scissor),ae=C.scissorTest,w.viewport(z),w.scissor(oe),w.setScissorTest(ae),N=-1;return}else if(ue.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(ue.__hasExternalTextures)he.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ye=C.depthTexture;if(ue.__boundDepthTexture!==Ye){if(Ye!==null&&ce.has(Ye)&&(C.width!==Ye.image.width||C.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}const Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const _e=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(_e[W])?ne=_e[W][re]:ne=_e[W],ee=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?ne=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(_e)?ne=_e[re]:ne=_e,z.copy(C.viewport),oe.copy(C.scissor),ae=C.scissorTest}else z.copy(Ne).multiplyScalar(J).floor(),oe.copy(Mt).multiplyScalar(J).floor(),ae=Wt;if(re!==0&&(ne=F),w.bindFramebuffer(Z.FRAMEBUFFER,ne)&&w.drawBuffers(C,ne),w.viewport(z),w.scissor(oe),w.setScissorTest(ae),ee){const ue=ce.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue.__webglTexture,re)}else if(ve){const ue=W;for(let Ee=0;Ee<C.textures.length;Ee++){const _e=ce.get(C.textures[Ee]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ee,_e.__webglTexture,re,ue)}}else if(C!==null&&re!==0){const ue=ce.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ue.__webglTexture,re)}N=-1};function tn(C){const W=ce.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=V.textureFormatReadable(C.format),W.__typeReadable=V.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,re,ne,ee,ve,be,ue=0){if(!(C&&C.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){w.bindFramebuffer(Z.FRAMEBUFFER,Ee);try{const _e=C.textures[ue],Ye=_e.format,ft=_e.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ue);const Ze=tn(_e);if(Ze.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-ne&&re>=0&&re<=C.height-ee&&Z.readPixels(W,re,ne,ee,ze.convert(Ye),ze.convert(ft),ve)}finally{const _e=U!==null?ce.get(U).__webglFramebuffer:null;w.bindFramebuffer(Z.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(C,W,re,ne,ee,ve,be,ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if(W>=0&&W<=C.width-ne&&re>=0&&re<=C.height-ee){w.bindFramebuffer(Z.FRAMEBUFFER,Ee);const _e=C.textures[ue],Ye=_e.format,ft=_e.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ue);const Ze=tn(_e);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,tt),Z.bufferData(Z.PIXEL_PACK_BUFFER,ve.byteLength,Z.STREAM_READ),Z.readPixels(W,re,ne,ee,ze.convert(Ye),ze.convert(ft),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const mt=U!==null?ce.get(U).__webglFramebuffer:null;w.bindFramebuffer(Z.FRAMEBUFFER,mt);const ut=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Q0(Z,ut,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,tt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ve),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(tt),Z.deleteSync(ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,re=0){const ne=Math.pow(2,-re),ee=Math.floor(C.image.width*ne),ve=Math.floor(C.image.height*ne),be=W!==null?W.x:0,ue=W!==null?W.y:0;he.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,be,ue,ee,ve),w.unbindTexture()},this.copyTextureToTexture=function(C,W,re=null,ne=null,ee=0,ve=0){let be,ue,Ee,_e,Ye,ft,Ze,tt,mt;const ut=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(re!==null)be=re.max.x-re.min.x,ue=re.max.y-re.min.y,Ee=re.isBox3?re.max.z-re.min.z:1,_e=re.min.x,Ye=re.min.y,ft=re.isBox3?re.min.z:0;else{const Lt=Math.pow(2,-ee);be=Math.floor(ut.width*Lt),ue=Math.floor(ut.height*Lt),C.isDataArrayTexture?Ee=ut.depth:C.isData3DTexture?Ee=Math.floor(ut.depth*Lt):Ee=1,_e=0,Ye=0,ft=0}ne!==null?(Ze=ne.x,tt=ne.y,mt=ne.z):(Ze=0,tt=0,mt=0);const rt=ze.convert(W.format),qt=ze.convert(W.type);let Ge;W.isData3DTexture?(he.setTexture3D(W,0),Ge=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),Ge=Z.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),Ge=Z.TEXTURE_2D),w.activeTexture(Z.TEXTURE0),w.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),w.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),w.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);const sn=w.getParameter(Z.UNPACK_ROW_LENGTH),bt=w.getParameter(Z.UNPACK_IMAGE_HEIGHT),rn=w.getParameter(Z.UNPACK_SKIP_PIXELS),Mn=w.getParameter(Z.UNPACK_SKIP_ROWS),zn=w.getParameter(Z.UNPACK_SKIP_IMAGES);w.pixelStorei(Z.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(Z.UNPACK_SKIP_PIXELS,_e),w.pixelStorei(Z.UNPACK_SKIP_ROWS,Ye),w.pixelStorei(Z.UNPACK_SKIP_IMAGES,ft);const gt=C.isDataArrayTexture||C.isData3DTexture,dt=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Lt=ce.get(C),Hn=ce.get(W),Vt=ce.get(Lt.__renderTarget),Dn=ce.get(Hn.__renderTarget);w.bindFramebuffer(Z.READ_FRAMEBUFFER,Vt.__webglFramebuffer),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let ti=0;ti<Ee;ti++)gt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,ee,ft+ti),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ce.get(W).__webglTexture,ve,mt+ti)),Z.blitFramebuffer(_e,Ye,be,ue,Ze,tt,be,ue,Z.DEPTH_BUFFER_BIT,Z.NEAREST);w.bindFramebuffer(Z.READ_FRAMEBUFFER,null),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||ce.has(C)){const Lt=ce.get(C),Hn=ce.get(W);w.bindFramebuffer(Z.READ_FRAMEBUFFER,O),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,L);for(let Vt=0;Vt<Ee;Vt++)gt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Lt.__webglTexture,ee,ft+Vt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Lt.__webglTexture,ee),dt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Hn.__webglTexture,ve,mt+Vt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Hn.__webglTexture,ve),ee!==0?Z.blitFramebuffer(_e,Ye,be,ue,Ze,tt,be,ue,Z.COLOR_BUFFER_BIT,Z.NEAREST):dt?Z.copyTexSubImage3D(Ge,ve,Ze,tt,mt+Vt,_e,Ye,be,ue):Z.copyTexSubImage2D(Ge,ve,Ze,tt,_e,Ye,be,ue);w.bindFramebuffer(Z.READ_FRAMEBUFFER,null),w.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else dt?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Ge,ve,Ze,tt,mt,be,ue,Ee,rt,qt,ut.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ge,ve,Ze,tt,mt,be,ue,Ee,rt,ut.data):Z.texSubImage3D(Ge,ve,Ze,tt,mt,be,ue,Ee,rt,qt,ut):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ve,Ze,tt,be,ue,rt,qt,ut.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ve,Ze,tt,ut.width,ut.height,rt,ut.data):Z.texSubImage2D(Z.TEXTURE_2D,ve,Ze,tt,be,ue,rt,qt,ut);w.pixelStorei(Z.UNPACK_ROW_LENGTH,sn),w.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,bt),w.pixelStorei(Z.UNPACK_SKIP_PIXELS,rn),w.pixelStorei(Z.UNPACK_SKIP_ROWS,Mn),w.pixelStorei(Z.UNPACK_SKIP_IMAGES,zn),ve===0&&W.generateMipmaps&&Z.generateMipmap(Ge),w.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),w.unbindTexture()},this.resetState=function(){k=0,E=0,U=null,w.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const oy=new za(-1,1,1,-1,0,1);class ry extends fn{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const ay=new ry;class Va{constructor(e){this._mesh=new pt(ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ly extends yo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ls.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Va(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uh extends yo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class cy extends yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class uy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new lt);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ly(fa),this.copyPass.material.blending=Oi,this.timer=new tg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uh!==void 0&&(r instanceof uh?i=!0:r instanceof cy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dy extends yo{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const hy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class go extends yo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(o,r,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Ln(o,r,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ln(o,r,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=hy;this.highPassUniforms=Ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new lt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ls.clone(fa.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:_a,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new Va(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new lt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=go.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=go.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new _n({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new _n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}go.BlurDirectionX=new lt(1,0);go.BlurDirectionY=new lt(0,1);const $r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fy extends yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ls.clone($r.uniforms),this.material=new Gf({name:$r.name,uniforms:this.uniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader}),this._fsQuad=new Va(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Uo=new X;function ci(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Uo.copy(e),Uo[i]=0,Uo.normalize();const u=.5*r/(r+a),c=1-Uo.angleTo(n)/l;return Math.sign(Uo[t])===1?c*u:a/(r+a)+u+u*(1-c)}class zu extends qn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new X,p=.5/r;for(let m=0,y=0;m<f.length;m+=3,y+=2)switch(l.fromArray(f,m),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),f[m+0]=c.x*Math.sign(l.x)+u.x*o,f[m+1]=c.y*Math.sign(l.y)+u.y*o,f[m+2]=c.z*Math.sign(l.z)+u.z*o,d[m+0]=u.x,d[m+1]=u.y,d[m+2]=u.z,Math.floor(m/g)){case 0:v.set(1,0,0),h[y+0]=ci(v,u,"z","y",o,i),h[y+1]=1-ci(v,u,"y","z",o,t);break;case 1:v.set(-1,0,0),h[y+0]=1-ci(v,u,"z","y",o,i),h[y+1]=1-ci(v,u,"y","z",o,t);break;case 2:v.set(0,1,0),h[y+0]=1-ci(v,u,"x","z",o,e),h[y+1]=ci(v,u,"z","x",o,i);break;case 3:v.set(0,-1,0),h[y+0]=1-ci(v,u,"x","z",o,e),h[y+1]=1-ci(v,u,"z","x",o,i);break;case 4:v.set(0,0,1),h[y+0]=1-ci(v,u,"x","y",o,e),h[y+1]=1-ci(v,u,"y","x",o,t);break;case 5:v.set(0,0,-1),h[y+0]=ci(v,u,"x","y",o,e),h[y+1]=1-ci(v,u,"y","x",o,t);break}}static fromJSON(e){return new zu(e.width,e.height,e.depth,e.segments,e.radius)}}const dh=new Map,Hu=new WeakSet,py=n=>Hu.has(n);function te(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=dh.get(r);return a||(a=new Si({color:n,roughness:e,metalness:t}),i&&(a.emissive=new et(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Hu.add(a),dh.set(r,a)),a}function K(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new zu(n,e,t,2,o):new qn(n,e,t);return r.translate(0,e/2,0),new pt(r,i)}function at(n,e,t,i,s=28){const o=new Kn(n,e,t,s);return o.translate(0,t/2,0),new pt(o,i)}function H(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function ps(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const hh=2.4;function Mo(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Us(t);return i.wrapS=i.wrapT=xa,i.colorSpace=gn,i.anisotropy=8,i}function Ds(n,e){const t=new et(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function fh(n){return Mo(1024,(e,t)=>{const i=ps(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=Ds(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function ph(n,e,t){return Mo(512,(i,s)=>{const o=ps(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=Ds(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function my(){return Mo(512,(n,e)=>{const t=ps(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=Ds("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function gy(){return Mo(512,(n,e)=>{const t=ps(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ds("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function vy(){return Mo(512,(n,e)=>{const t=ps(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ds("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function _y(){return Mo(512,(n,e)=>{const t=ps(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ds("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ds("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const mh={marble:vy,carpet:_y,paving:my,grass:gy,oak:()=>fh("#c7a47c"),walnut:()=>fh("#94705a"),tile:()=>ph("#d5dade",4,"#aab0b8"),stone:()=>ph("#a2a7ae",3,"#7c828b")},Xr=new Map;function xy(n){const e=mh[n]?n:"oak";return Xr.has(e)||(Xr.set(e,new Si({map:mh[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),Hu.add(Xr.get(e))),Xr.get(e)}function yy(n,e){const t=new zi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/hh,i.getZ(r)/hh);const o=new pt(t,xy(e));return o.receiveShadow=!0,o}const ao=.2,ep=.1,gh=.14,no=1e-4,vh=.15,_h=.05,My=.28,No=n=>Math.round(n*1e3);function by(n){const e=new Map,t=(a,l)=>{const u=`${a}:${No(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${No(a.from[1])}`:`z:${No(a.from[0])}`,c=e.get(u);if(!c)continue;const f=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...f),b:Math.max(...f)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[No(c.a),No(c.b)]))].sort((c,f)=>c-f).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const f=(l[c]+l[c+1])/2,d=a.edges.filter(v=>v.a<f&&f<v.b);if(!d.length||d.length>1&&d.every(v=>v.room===d[0].room))continue;const h={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(v=>v.a<f&&f<v.b)||null},g=u[u.length-1];g&&Math.abs(g.b-h.a)<no&&g.kind===h.kind&&g.inside===h.inside&&g.opening===h.opening?g.b=h.b:u.push(h)}u.forEach((c,f)=>{c.freeA=!(u[f-1]&&Math.abs(u[f-1].b-c.a)<no),c.freeB=!(u[f+1]&&Math.abs(u[f+1].a-c.b)<no)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?ao:ep)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<no&&u.a-no<=a.c&&a.c<=u.b+no);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function Sy(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,f,d,h]of a){const g=d==="h"?u:l;let v=[[d==="h"?l:u,d==="h"?c:f]];for(const p of n){if(!(d==="h"?h<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:h<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[y,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];v=v.flatMap(([M,A])=>[[M,Math.min(A,y)],[Math.max(M,R),A]].filter(([P,B])=>B-P>1e-6))}for(const[p,m]of v)e.push(d==="h"?[p,g,m,g]:[g,p,g,m])}}return e}function wy(n,e=n.levels[0]){const t=new Ot,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===e.id),a=n.openings.filter(S=>S.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:f}=e.bounds;if(e.elevation===0){const S=K(c-l+.7,.3,f-u+.7,te("#141927",{rough:.9}),{r:.12});H(S,(l+c)/2,-.305,(u+f)/2),S.receiveShadow=!0,t.add(S)}else{const S=te("#1d2232",{rough:.9});for(const T of r){const I=K(T.w+ao,va-.01,T.d+ao,S,{r:0});H(I,T.x+T.w/2,-va,T.z+T.d/2),I.receiveShadow=!0,t.add(I)}}for(const S of r){const T=yy(S,S.floor);T.userData={kind:"room",id:S.id},i.push(T),t.add(T)}const d=new hi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ui}),h=o+.06;for(const S of new Set(r.filter(T=>T.active===!1).map(T=>T.id))){const T=r.filter(I=>I.id===S);for(const I of T){const F=new pt(new zi(I.w,I.d),d);F.rotation.x=-Math.PI/2,F.position.set(I.x+I.w/2,h+.002,I.z+I.d/2),F.renderOrder=5,t.add(F)}for(const[I,F,O,L]of Sy(T)){const k=Math.hypot(O-I,L-F),E=new pt(new zi(k,h),d);E.position.set((I+O)/2,h/2+.002,(F+L)/2),F===L?E.rotation.y=0:E.rotation.y=Math.PI/2,E.renderOrder=5,t.add(E)}}const g=te(e.wallColor||"#e7e3db",{rough:.95}),v=te("#262b3a",{rough:.8}),p=[g,g,v,g,g,g],m=new hi({colorWrite:!1,depthWrite:!1}),y=new Si({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=te("#2c3142",{rough:.6}),M=(S,T,I,F,O,L,k=p,E=t)=>{const U=I-T,N=S.axis==="x"?new qn(U,O-F,L):new qn(L,O-F,U),$=new pt(N,k),z=(T+I)/2;return $.position.set(S.axis==="x"?z:S.c,(F+O)/2,S.axis==="x"?S.c:z),$.castShadow=$.receiveShadow=!0,E.add($),$},A=new Map,P=(S,T)=>{const I=`${S},${T}`;if(!A.has(I)){const F={nx:S,nz:T,tall:new Ot,curb:new Ot,near:null,up:1};t.add(F.tall,F.curb),A.set(I,F)}return A.get(I)},B=r.filter(S=>!S.outdoor);for(const S of by({roomParts:B,openings:a})){const T=S.kind==="exterior",I=T?ao:ep,F=S.a-S.extA,O=S.b+S.extB,L=S.opening?.type;let k=t;if(T&&L!=="open"){const U=(N,$)=>{const z=M(S,F,O,N,$,I+.02,m,t);z.receiveShadow=!1};L==="window"?(U(0,S.opening.sill),U(Math.min(S.opening.head,s),s+.05)):U(0,s+.05)}if(T){const U=P(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);L!=="door"&&M(S,F,O,0,gh,I,p,U.curb),k=U.tall}if(L==="door"||L==="open")continue;const E=T?s:o;if(L==="window"&&T){const{sill:U,head:N}=S.opening;M(S,F,O,0,U,I,p,k),M(S,F,O,Math.min(N,s),s,I,p,k);const $=M(S,F,O,U,N,.03,y,k);$.castShadow=!1;const z=.05,oe=[[F,F+z,U,N],[O-z,O,U,N],[F,O,U,U+z],[F,O,N-z,N]];O-F>1.2&&oe.push([(F+O)/2-z/2,(F+O)/2+z/2,U,N]);for(const[ae,Te,Re,$e]of oe)M(S,ae,Te,Re,$e,.07,R,k);continue}L!=="window"&&(M(S,F,O,0,E,I,p,k),!T&&o<s&&(M(S,F,O,o,s,.04,m).receiveShadow=!1))}for(const S of B){const T=new pt(new qn(S.w+ao,.06,S.d+ao),m);T.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),T.castShadow=!0,t.add(T)}const b=gh/s,x=S=>{const T=S.up===0;S.curb.visible=T,S.tall.visible=!T,S.tall.scale.y=b+(1-b)*S.up*S.up*(3-2*S.up)};return{group:t,floors:i,glass:y,view(S,T){for(const I of A.values()){const F=I.nx*S+I.nz*T;I.near===null?(I.near=F>vh,I.up=I.near?0:1,x(I)):I.near=F>vh+(I.near?-_h:_h)}},update(S){let T=!1,I=!1;for(const F of A.values()){const O=F.near?0:1;if(F.up===O)continue;const L=S/My;F.up=O>F.up?Math.min(O,F.up+L):Math.max(O,F.up-L),x(F),F.up===O?I=!0:T=!0}return T?"moving":I?"stopped":null}}}const us="#a98459",io="#5a4334",qi="#eceae5",bn="#1b1c21",so="#9a9fa8",on=(...n)=>{const e=new Ot;return e.add(...n.flat().filter(Boolean)),e};function pa(n,e=.75){return`#${new et(n).multiplyScalar(e).getHexString()}`}function Pi(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(H(at(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function xh(n,e,t,i){const s=te(t,{rough:1}),o=te(pa(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Pi(n,e,.1,te(bn,{rough:.5}),.08),H(K(n,.2,e,o,{r:.05}),0,.1,0),H(K(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(H(K(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const f=-a/2+u*(c+.5);l.push(H(K(u-.02,.17,e-.3,s,{r:.06}),f,.3,.1));const d=H(K(u-.04,.36,.16,s,{r:.07}),f,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return on(l)}function qr(n=bn){const e=te(n,{rough:.7}),t=H(K(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,on(...Pi(.42,.42,.44,e,.04,.015),H(K(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const yh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Mh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],bh=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Yr({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=te(t||yh[e%yh.length],{rough:.85}),o=te(i,{rough:.85}),r=te(Mh[e%Mh.length],{rough:.7}),a=te(bh[e%bh.length],{rough:.9}),l=te("#141414",{rough:.6}),u=new pt(new Di(.105,18,14),r),c=new pt(new Di(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),f=new Ot;return n==="sit"?(f.add(H(K(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),H(K(.3,.47,.12,o,{r:.04}),0,.02,.36),H(K(.3,.05,.22,l,{r:.02}),0,0,.42),H(K(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),H(K(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),H(K(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),H(K(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),H(K(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),H(K(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(f.add(H(K(.13,.82,.15,o,{r:.05}),-.085,.03,0),H(K(.13,.82,.15,o,{r:.05}),.085,.03,0),H(K(.14,.05,.26,l,{r:.02}),-.085,0,.04),H(K(.14,.05,.26,l,{r:.02}),.085,0,.04),H(K(.4,.6,.23,s,{r:.08}),0,.82,0),H(K(.085,.58,.1,s,{r:.04}),-.245,.84,0),H(K(.085,.58,.1,s,{r:.04}),.245,.84,0),H(K(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new X(0,.012,-.012)),f.add(u,c),f}function Ey(n){return[H(K(n,.04,.65,te(us,{rough:.55}),{r:.012}),0,.72,0),...Pi(n,.65,.72,te(bn),.06,.02),H(K(.56,.34,.025,te(bn,{rough:.3}),{r:.008}),0,.86,-.18),H(K(.2,.1,.12,te(bn),{r:.008}),0,.76,-.18)]}function ys(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(H(K(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const tp={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=on(H(K(n[0],.016,n[1],te(e,{rough:1}),{r:.006}),0,0,0),H(K(n[0]-.24,.018,n[1]-.24,te(pa(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=xh(n,.95,e,n>2?3:2),i=H(K(.36,.36,.12,te("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return xh(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=te(us,{rough:.6});return on(H(K(n,.04,.58,e,{r:.015}),0,.36,0),H(K(n-.16,.02,.44,te(bn,{rough:.5}),{r:.008}),0,.14,0),...Pi(n,.58,.36,te(bn,{rough:.5}),.07,.015),H(K(.24,.035,.17,te("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),H(at(.05,.04,.09,te(qi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new Si({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return on(H(K(n,.36,.4,te(io,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,te(bn),.08,.015),...ys(n,.3,.13,.2,3,te(bn)),H(K(e+.03,t+.03,.035,te(bn,{rough:.4}),{r:.008}),0,.72,-.15),H(K(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),H(K(.5,.07,.09,te("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return on(H(K(n,.36,.4,te(io,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,te(bn),.08,.015),...ys(n,.3,.13,.2,3,te(bn)))},sideboard({width:n=1.6}){return on(...Pi(n,.42,.16,te(bn),.07,.015),H(K(n,.6,.42,te(us,{rough:.6}),{r:.015}),0,.16,0),...ys(n,.54,.19,.21,4,te(io)),H(at(.07,.05,.26,te("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),H(K(.3,.05,.2,te("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=te("#b48d63",{rough:.55}),s=on(H(K(n,.05,.95,i,{r:.02}),0,.71,0),...Pi(n,.95,.71,te(bn,{rough:.5}),.1,.028),H(at(.16,.1,.07,te(qi,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=qr("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=on(H(K(n-.12,.88,.62,te("#39424f",{rough:.7}),{r:.015}),0,0,-.04),H(K(n,.05,.86,te("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(on(H(at(.16,.16,.012,te(bn,{rough:.4})),s,0,.62),H(at(.015,.015,.64,te(so,{rough:.3,metal:.8}),10),s,0,.62),H(at(.17,.15,.05,te("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=te("#e4e1da",{rough:.6}),i=te("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=on(H(K(n,.86,.6,t,{r:.008}),0,0,0),...ys(n,.78,.06,.3,s,i),H(K(n+.02,.04,.63,te("#33363d",{rough:.35}),{r:.008}),0,.86,.005),H(K(.58,.012,.5,te("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),H(K(.5,.012,.38,te(so,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),H(at(.015,.015,.24,te(so,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(H(K(n,.72,.35,t,{r:.008}),0,1.48,-.125),...ys(n,.66,1.51,.05,s,i),H(K(.7,.1,.42,te("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=te("#c5c9d0",{rough:.35,metal:.5});return on(H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,te("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,te("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,te("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=te("#f1efea",{rough:1}),s=on(H(K(n+.1,.26,2.1+.04,te(io,{rough:.7}),{r:.03}),0,.04,0),H(K(n+.16,1.02,.1,te(pa(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),H(K(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),H(K(n+.05,.13,2.1*.63,te(e,{rough:1}),{r:.06}),0,.4,2.1*.17),H(K(n+.06,.05,.3,te(pa(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=H(K(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return on(H(K(.46,.44,.4,te(us,{rough:.6}),{r:.015}),0,.06,0),...Pi(.46,.4,.06,te(bn),.06,.014),H(K(.4,.006,.005,te(io),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=on(...Pi(n,.45,.1,te(bn),.06,.015),H(K(n,.74,.45,te(qi,{rough:.6}),{r:.015}),0,.1,0),H(at(.09,.07,.18,te("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(H(K(n-.06,.006,.005,te("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=ps(Math.round(n*1e3)),t=[te("#3f7d52",{rough:.9}),te("#4f9462",{rough:.9}),te("#35694a",{rough:.9})],i=on(H(at(.17,.12,.3,te("#d7d0c4",{rough:.8})),0,0,0),H(at(.15,.15,.02,te("#3a2c22",{rough:1})),0,.285,0),H(at(.015,.02,n*.55,te("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new pt(new Fu(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new Si({color:"#b9c7dc",roughness:.12,metalness:.9});return on(H(K(n,.62,.48,te(us,{rough:.6}),{r:.012}),0,.2,0),...ys(n,.56,.23,.24,2,te(io)),H(K(n+.03,.04,.5,te(qi,{rough:.25}),{r:.012}),0,.82,0),H(at(.19,.15,.1,te(qi,{rough:.2})),0,.86,.02),H(at(.012,.012,.2,te(so,{rough:.2,metal:.9}),10),0,.86,-.18),H(K(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return on(H(K(1.7,.56,.78,te(qi,{rough:.25}),{r:.1}),0,0,0),H(K(1.5,.02,.58,te("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),H(at(.014,.014,.2,te(so,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=te(qi,{rough:.25}),e=H(at(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=H(at(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,on(H(K(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=qr("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...Ey(n),i];if(e){const o=Yr({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return on(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?Yr({pose:n,look:e,shirt:t,pants:i}):on(qr("#2b2e37"),Yr({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return on(H(K(n,e,.6,te(qi,{rough:.6}),{r:.015}),0,0,0),...ys(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),te("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=ps(Math.round(n*100+e*7)),i=te(us,{rough:.6}),s=on(H(K(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(H(K(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(H(K(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,f=.2+t()*.1;s.add(H(K(c,f,.2,te(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=te(qi,{rough:.45}),o=te(us,{rough:.5}),r=e/2,a=qr("#2b2e37");return a.position.z=r-1,on(H(K(n,1.08,.1,s,{r:.02}),0,0,r-.05),H(K(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),H(K(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),H(K(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),H(K(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),H(K(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),H(K(.5,.32,.025,te(bn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[H(Yr({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=te("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return on(H(K(n,t-.09,e,te("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),H(K(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),H(K(n*.7,.04,.16,te(so,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),H(K(n+.016,.09,e+.016,te("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=te("#d9d4cb",{rough:.9}),a=te(us,{rough:.6}),l=new Ot;for(let h=0;h<i;h++){const g=e/2-o*(h+.5);l.add(H(K(n,s*h+s-.03,o,r,{r:0}),0,0,g)),l.add(H(K(n+.02,.03,o+.02,a,{r:.008}),0,s*(h+1)-.03,g))}const u=te(bn,{rough:.5}),c=Math.atan2(t,e),f=Math.hypot(t,e),d=H(K(.04,.04,f,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const h of[.1,.5,.9])l.add(H(K(.025,.9,.025,u,{r:0}),n/2-.03,t*h,e/2-e*h));return l}},Aa=Object.keys(tp);function Ty(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function Ay(n){const e=new Ot;for(const t of n){const i=tp[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=ns.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const Il=n=>n==null?[]:Array.isArray(n)?n:[n],Ul=n=>n.split(".")[1]||"",Cy=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Ry={s:1,sec:1,min:60,h:3600};function Sh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Py(n){const e=cn(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let f=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{f=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{f=new Map}const h=p=>typeof p!="string"?null:p.includes(".")?p:f?.get(p)||null,g=p=>Il(p).map(h).filter(Boolean),v=(p,m)=>{const y=p.action??p.service;return typeof y=="string"&&/\.turn_off$/.test(y)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&h(p.entity_id)===m};for(const[p,m]of c){if(!m)continue;const y=Il(m.actions??m.action).filter(R=>R&&R.enabled!==!1);for(const R of Il(m.triggers??m.trigger)){if(!R||R.enabled===!1)continue;const M=R.trigger??R.platform;if(M==="state"&&String(R.to)==="on"||M==="device"&&R.type==="turned_on")for(const P of g(R.entity_id)){const B=y.findIndex(S=>v(S,P));if(B<0)continue;const b=Sh(R.for);let x=null;if(b)x={mode:"for",delay:b};else{const S=y.slice(0,B).filter(T=>T.delay!=null).reduce((T,I)=>T+(Sh(I.delay)??NaN),0);S>0&&(x={mode:"delay",delay:S})}x&&l.set(P,[...l.get(P)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const y=r(m),R=Ul(m),M=(S,T)=>y.find(I=>a(I)===S)||(i[T]?T:null),A={entity:m,autos:l.get(m)||[]},P=M("auto_off_at",`sensor.${R}_auto_off_at`);P&&(A.tplink={at:P,enabled:M("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${R}_turn_off_in`)});const B=y.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),b=(S,T)=>{let I=0;for(;I<S.length&&S[I]===T[I];)I++;return I},x=B.sort((S,T)=>b(Ul(T),R)-b(Ul(S),R))[0];x&&(A.countdown=x),(A.tplink||A.countdown||A.autos.length)&&t.set(p.id,A)}return t}function Ly(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Cy(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(Ry[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,f=i.get(n.countdown),d=f&&f.since===s.last_changed?Math.max(f.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const f=Date.parse(u.attributes.last_triggered);f>=Date.parse(s.last_changed)-1e4&&(c=f+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function np(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Dy(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function Nl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function Iy(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await Py(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=cn()?.states;if(!c||!s.size)return;const f=new Map;for(const[d,h]of s){const g=Ly(h,c,Date.now(),o);g&&f.set(d,g)}t?.(f)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Kr=128,Uy=.024;function Ny(){const n=document.createElement("canvas");n.width=n.height=Kr;const e=n.getContext("2d"),t=new Us(n);t.colorSpace=gn;const i=new Ta(new sr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(Uy),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=np(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const f=Kr/2;return e.clearRect(0,0,Kr,Kr),e.beginPath(),e.arc(f,f,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(f,f,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(f,f,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,f,f-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",f,f+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const Fy=new URL("media/tv-film.mp4",document.baseURI).href;class Oy{constructor(){const e=document.createElement("video");e.src=Fy,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new zm(e),this.texture.colorSpace=gn,this.color=new et("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,o=0,r=0;for(let l=0;l<i.length;l+=4)s+=i[l],o+=i[l+1],r+=i[l+2];const a=i.length/4;this.color.setRGB(s/a/255,o/a/255,r/a/255,gn).multiplyScalar(1.6)}catch{}}return!0}}const Fo=[[2200,new et("#ff9438")],[3e3,new et("#ffbd7a")],[4200,new et("#ffe2c2")],[6500,new et("#dfe9ff")]];function ky(n,e=new et){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Fo.length-1;i++){const[s,o]=Fo[i],[r,a]=Fo[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy(Fo[Fo.length-1][1])}function ma(n,e=new et){return n.color?e.set(n.color):ky(n.temp,e)}const Yi="#23262e";function Dt(){return new Si({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function oo(n,e){const t=new Wf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function hn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Ba(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const By={ceiling(n,e){const t=n.y??e-.14;return{parts:[H(at(.012,.012,e-t-.05,te(Yi),8),0,t+.05,0)],glow:[H(at(.27,.27,.055,Dt(),40),0,t,0)],lights:[oo(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new pt(new Di(.17,32,20),Dt());return i.position.set(0,t,0),{parts:[H(at(.006,.006,e-t-.15,te(Yi),6),0,t+.15,0),H(at(.04,.05,.05,te(Yi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[oo(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>H(at(.055,.045,.1,Dt(),20),s,t-.05,0));return{parts:[H(K(.95,.03,.05,te(Yi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[oo(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=at(.14,.19,.3,Dt(),32);return{parts:[H(at(.15,.16,.025,te(Yi,{rough:.4,metal:.5})),0,0,0),H(at(.011,.011,1.3,te(Yi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[H(e,0,1.28,0)],lights:[hn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[H(at(.065,.075,.02,te(Yi,{rough:.4,metal:.5})),0,e,0),H(at(.01,.01,.18,te(Yi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[H(at(.085,.125,.17,Dt(),28),0,e+.18,0)],lights:[hn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(hn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[H(K(t,.022,.022,Dt(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=te("#c9a25a",{rough:.28,metal:.85}),s=Dt(),o=[H(at(.008,.008,e-t-.12,i,8),0,t+.12,0),H(at(.07,.03,.06,i,20),0,e-.06,0),H(new pt(new Di(.075,24,16),i),0,t+.05,0),H(at(.02,.05,.12,i,16),0,t-.1,0)],r=new pt(new vi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(H(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,f=Math.cos(c)*.4,d=Math.sin(c)*.4,h=K(.4,.012,.012,i,{r:.004});h.geometry.translate(.2,0,0),h.rotation.y=-c,o.push(H(h,0,t+.03,0)),o.push(H(at(.028,.02,.05,i,14),f,t+.03,d));const g=new pt(new Di(.038,16,12),s);g.scale.y=1.35,a.push(H(g,f,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,f=new pt(new Ou(.022),s);f.scale.y=1.8,a.push(H(f,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[hn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=te("#b8925a",{rough:.35,metal:.75});return{parts:[H(K(.07,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[H(at(.05,.05,.2,Dt(),24),0,e-.1,.2)],lights:[hn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),hn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(hn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[H(K(t,.045,.04,te("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[H(K(t-.02,.014,.012,Dt(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=te("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[H(K(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const f=-i/2+i/o*(c+.5);r.push(H(at(.008,.008,.05,s,8),f,t-.085,0)),r.push(H(at(.035,.04,.12,s,18),f,t-.2,0)),a.push(H(at(.03,.03,.006,Dt(),18),f,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const f=-i/2+i/l*(c+.5),d=oo((n.intensity??18)/l,t-.22);d.position.x=f,d.target.position.x=f,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(hn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[H(K(i,.02,.07,te("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[H(K(i-.02,.008,.05,Dt(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(hn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[H(K(i,.1,.035,te("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),H(K(i,.02,.16,te("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[H(K(i-.04,.012,.012,Dt(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=te("#2b2e33",{rough:.55,metal:.35});return{parts:[H(at(.05,.06,.5,t,20),0,e,0),H(at(.075,.075,.025,t,24),0,e+.58,0)],glow:[H(at(.052,.052,.08,Dt(),20),0,e+.5,0)],lights:[hn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[H(at(.065,.065,.012,te("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[H(at(.047,.047,.006,Dt(),24),0,t-.017,0)],lights:[oo(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=te("#b8925a",{rough:.3,metal:.8}),s=K(.02,.02,.14,i,{r:.006});return{parts:[H(K(.06,.08,.015,i,{r:.006}),0,e-.04,.11),H(s,0,e-.01,.18),H(K(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[H(K(t-.04,.006,.03,Dt(),{r:.002}),0,e-.021,.255)],lights:[hn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[H(K(.12,.07,.015,te("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[H(K(.09,.012,.01,Dt(),{r:.003}),0,e-.026,.118)],lights:[hn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[H(at(.075,.075,.012,te("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[H(at(.055,.055,.014,Dt(),24),0,e+.001,0)],lights:[hn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=te("#1f2125",{rough:.5,metal:.4}),i=at(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[H(K(.06,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.03,.1,t,{r:.006}),0,e+.02,.16),H(K(.17,.02,.17,t,{r:.004}),0,e-.3,.27),H(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>H(K(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[H(K(.13,.22,.13,Dt(),{r:.01}),0,e-.27,.27)],lights:[hn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=te("#1d1f24",{rough:.5}),s=[H(at(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=Dt(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,f=u===0?0:.17,d=Math.cos(c)*f,h=Math.sin(c)*f,g=t+.15-l;s.push(H(at(.004,.004,e-g-.07,i,6),d,g+.07,h)),o.push(H(new pt(new Di(.075,24,16),r),d,g,h))}),{parts:s,glow:o,lights:[hn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new pt(new vi(i,.022,12,96),Dt());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(H(at(.003,.003,e-t,te("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[H(s,0,t,0)],lights:[hn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=te("#2a2c30",{rough:.45,metal:.5}),i=new Ot;i.add(H(K(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(H(K(.2,.13,.01,Dt(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=oo(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[H(K(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=te("#eceef0",{rough:.35}),i=te("#18191d",{rough:.6}),s=new pt(new vi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new pt(new vi(.045,.008,8,40),Dt());return{parts:[H(K(.24,.36,.1,t,{r:.03}),0,e-.18,.16),H(K(.19,.3,.004,i,{r:.02}),0,e-.15,.211),H(s,.17,e-.06,.16),H(K(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[H(o,0,e+.02,.215)],lights:[hn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return Gy(n);const e=te(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=te("#1b2633",{rough:.08,metal:.4}),i=te("#141518",{rough:.8}),s=te("#b9bdc3",{rough:.3,metal:.85}),o=[H(K(1.86,.5,4.6,e,{r:.16}),0,.2,0),H(K(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),H(K(1.5,.06,2,e,{r:.03}),0,1.11,-.3),H(K(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),H(K(1.66,.12,.04,te("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),H(K(1.66,.06,.04,te("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=at(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(H(c,l*.82,.34,u*1.45));const f=at(.22,.22,.02,s,20);f.geometry.translate(0,-.01,0),f.rotation.z=Math.PI/2,o.push(H(f,l*.95,.34,u*1.45))}o.push(H(K(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=K(.02,.09,.14,Dt(),{r:.01}),a=K(1.2,.015,.02,Dt(),{r:.006});return{parts:o,glow:[H(r,-.935,.66,-1.5),H(a,0,.74,.7)],lights:[hn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=te(n.color||"#d8cbb8",{rough:.95}),o=at(.014,.014,t+.2,te("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ot,f=8,d=t/2/f;for(let h=0;h<f;h++){const g=(h+.5)*d*-u;c.add(H(K(d*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(h%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[H(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=te("#e6e4df",{rough:.5}),o=te("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ot;l.userData.anim=!0;const u=[];for(let f=0;f<a;f++){const d=H(K(e,r-.008,.02,o,{r:.006}),0,t-.18-(f+1)*r,.2);u.push(d),l.add(d)}const c=H(K(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[H(K(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),H(K(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),H(K(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:f=>{const d=Math.round(a*(1-f));u.forEach((h,g)=>{h.visible=g<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[H(K(.085,.125,.012,te("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[H(K(.032,.062,.014,Dt(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=te("#3a3d44",{rough:.6});return{parts:[H(K(.075,.12,.012,te("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),H(K(.03,.028,.004,t,{r:.003}),0,e+.014,.118),H(K(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[H(K(.012,.012,.006,Dt(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=te("#9aa0a8",{rough:.35,metal:.7}),s=new Ot;for(let o=0;o<4;o++){const r=H(K(.62,.012,.13,te("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ot;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[H(at(.012,.012,e-t-.12,i,8),0,t+.12,0),H(at(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[H(new pt(new Di(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Dt()),0,t+.04,0)],lights:n.hasLight===!1?[]:[hn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=te("#1c1e22",{rough:.55}),o=te("#2c3036",{rough:.45,metal:.3}),r=(v,p,m,y,R)=>{const M=new pt(v,p);return M.position.set(m,y,R),M},a=(v,p,m,y=o)=>r(new vi(v,p,6,48),y,0,t,m),l=r(new Kn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ui;const u=v=>Array.from({length:8},(p,m)=>{const y=r(new Kn(.0025,.0025,i*2-.01,4),o,0,t,v);return y.rotation.z=m*Math.PI/8,y}),c=r(new Kn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const f=r(new Kn(.035,.035,.008,24),te("#3a3e46",{rough:.4,metal:.4}),0,t,.06);f.rotation.x=Math.PI/2;const d=new Ot;for(let v=0;v<3;v++){const p=new Ot;p.add(H(K(.12,.075,.006,te("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=v*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const h=v=>H(K(.022,t-e+.01,.035,s,{r:.008}),v,e+.02,0),g=v=>{const p=r(new Kn(.026,.026,.02,20),o,v,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[H(K(.38,.035,.2,s,{r:.016}),0,e,-.01),H(at(.022,.022,.014,o,20),.12,e+.035,.05),h(-i-.014),h(i+.014),g(-i-.03),g(i+.03),l,c,f,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=te(Yi,{rough:.5,metal:.3}),t=new Ot;for(let i=0;i<3;i++){const s=new Ot;s.add(H(K(.16,.06,.01,te("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[H(at(.16,.18,.03,e,24),0,0,0),H(at(.015,.015,.97,e,8),0,.03,0),H(at(.07,.07,.12,e,20),0,1,0),H(new pt(new vi(.2,.008,6,40),e),0,1.05,.09),t],glow:[H(K(.02,.02,.01,Dt()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new Si({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Oy;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[H(K(t+.03,t*.58,.04,te("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[H(K(.3,.02,.18,te("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),H(K(.06,.03,.03,te("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[H(K(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[hn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[H(K(t,.065,.12,te("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),H(K(t-.04,.045,.004,te("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[H(K(.05,.008,.004,Dt(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=te("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[H(at(.11,.12,.02,t,20),0,0,0),H(at(.012,.012,e-.1,t,8),0,.02,0)],H(K(.14,.2,.13,t,{r:.015}),0,e-.1,0),H(at(.045,.045,.006,te("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),H(at(.018,.018,.006,te("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[H(K(.012,.012,.004,Dt()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return wh(n,"#9cc8ff")},fridge(){const n=te("#c5c9d0",{rough:.35,metal:.5}),e=te("#70747c",{metal:.7,rough:.3});return{parts:[H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,te("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[H(K(.06,.02,.006,Dt(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return wh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[H(K(.07,.05,.025,te("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[H(K(.012,.012,.004,Dt(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=te("#2b3038",{rough:.35,metal:.6}),e=te("#15171b",{rough:.8}),t=te("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,B,b=.022,x=n)=>{const S=new X(0,P[0],P[1]),T=new X(0,B[0],B[1]),I=new pt(new Kn(b,b,S.distanceTo(T),12),x);return I.position.copy(S).add(T).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new X(0,1,0),T.clone().sub(S).normalize()),I},a=P=>{const B=[],b=new pt(new vi(i,.03,10,48),e),x=new pt(new vi(i-.035,.011,8,48),t);for(const T of[b,x])T.rotation.y=Math.PI/2,T.position.set(0,s,P),B.push(T);for(let T=0;T<8;T++){const I=new pt(new Kn(.003,.003,(i-.04)*2,4),t);I.rotation.x=T*Math.PI/8,I.position.set(0,s,P),B.push(I)}const S=new pt(new Kn(.03,.03,.1,16),t);return S.rotation.z=Math.PI/2,S.position.set(0,s,P),B.push(S),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],f=[.7,.46],d=new pt(new Kn(.075,.075,.07,24),te("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const h=new pt(new Kn(.09,.09,.008,28),t);h.rotation.z=Math.PI/2,h.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);g.position.x=.07;const v=Math.atan2(f[1]-l[1],f[0]-l[0]),p=[(l[0]+f[0])/2,(l[1]+f[1])/2],m=[Math.sin(v)*.06,-Math.cos(v)*.06],y=new pt(new qn(.09,.4,.085),te("#1d2026",{rough:.45}));y.rotation.x=v,y.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const R=new pt(new qn(.094,.16,.012),Dt());R.rotation.x=v,R.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=H(K(.15,.05,.26,e,{r:.02}),0,.93,-.28),A=new pt(new Kn(.014,.014,.62,12),e);return A.rotation.z=Math.PI/2,A.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,h,g,y,M,A,r(l,f,.03),r(l,u,.024),r(u,c,.022),r(f,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(f,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[H(K(e,e,e,te("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[H(K(.03,.03,.006,Dt()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function wh(n,e){const o=te("#eef0f2",{rough:.45}),r=te("#b9bec7",{rough:.25,metal:.8}),a=te("#2a2e36",{rough:.5}),l=new Ot,u=new Si({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=H(new pt(new Nu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const h=H(K(.025,.1,.01,te("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Ot;g.add(h),g.rotation.z=d*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const f=new pt(new vi(.17,.022,10,40),r);return f.position.set(0,.4,.6/2+.012),{parts:[H(K(.6,.85,.6,o,{r:.03}),0,0,0),H(K(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),H(at(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),f,l],glow:[c,H(K(.03,.012,.006,Dt(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Oo=null;function zy(){if(Oo)return Oo;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Oo=new Us(n),Oo.userData.shared=!0,Oo}const Eh=new et,Th={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class Hy{constructor(e,t){this.cfg=e,this.id=e.id;const i=By[e.type](e,t);this.group=new Ot,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=ns.degToRad(e.rot||0),this.model=new Ot,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Ta(new sr({map:zy(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Th[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Th[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new pt(new qn(s,o,r),new hi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new et("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,ma(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=Ny(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Eh.set("#5b6b93")),s.color.copy(Eh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function Gy(n){const e=te(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=te("#141c26",{rough:.06,metal:.45}),i=te("#121316",{rough:.85}),s=te("#2a2c31",{rough:.6}),o=te("#c3c7cd",{rough:.28,metal:.85}),r=[H(K(1.96,.2,4.7,s,{r:.06}),0,.26,0),H(K(1.94,.62,4.74,e,{r:.12}),0,.42,0),H(K(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),H(K(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),H(K(1.86,.05,1.55,e,{r:.03}),0,1,1.55),H(K(1.86,.08,.05,te("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),H(K(1.3,.22,.04,i,{r:.03}),0,.6,2.37),H(K(1.8,.07,.04,te("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(H(K(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(H(K(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const f=at(.4,.4,.28,i,30);f.geometry.translate(0,-.14,0),f.rotation.z=Math.PI/2,r.push(H(f,u*.86,.4,c*1.5));const d=at(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(H(d,u*1.01,.4,c*1.5)),r.push(H(K(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=K(.02,.09,.14,Dt(),{r:.01}),l=K(1.4,.015,.02,Dt(),{r:.006});return{parts:r,glow:[H(a,-.985,.9,-1.6),H(l,0,1.04,.85)],lights:[hn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Ah=new bi,Zr=new X;class ip extends jm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new kt(e,3)),this.setAttribute("uv",new kt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Kc(t,6,1);return this.setAttribute("instanceStart",new Fi(i,3,0)),this.setAttribute("instanceEnd",new Fi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Kc(t,6,1);return this.setAttribute("instanceColorStart",new Fi(i,3,0)),this.setAttribute("instanceColorEnd",new Fi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Gm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ah.setFromBufferAttribute(t),this.boundingBox.union(Ah))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Zr.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Zr)),Zr.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Zr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new lt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:Ls.merge([Ve.common,Ve.fog,Ve.line]),vertexShader:`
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
		`};class sp extends _n{constructor(e){super({type:"LineMaterial",uniforms:Ls.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Fl=new jt,Ch=new X,Rh=new X,Tn=new jt,An=new jt,Ci=new jt,Ol=new X,kl=new Qt,Cn=new rg,Ph=new X,Jr=new bi,jr=new lr,Ri=new jt;let Ii,Ts;function Lh(n,e,t){return Ri.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ri.multiplyScalar(1/Ri.w),Ri.x=Ts/t.width,Ri.y=Ts/t.height,Ri.applyMatrix4(n.projectionMatrixInverse),Ri.multiplyScalar(1/Ri.w),Math.abs(Math.max(Ri.x,Ri.y))}function Vy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Cn.start.fromBufferAttribute(s,a),Cn.end.fromBufferAttribute(o,a),Cn.applyMatrix4(t);const u=new X,c=new X;Ii.distanceSqToSegment(Cn.start,Cn.end,c,u),c.distanceTo(u)<Ts*.5&&e.push({point:c,pointOnLine:u,distance:Ii.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Wy(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),f=-e.near;Ii.at(1,Ci),Ci.w=1,Ci.applyMatrix4(e.matrixWorldInverse),Ci.applyMatrix4(i),Ci.multiplyScalar(1/Ci.w),Ci.x*=o.x/2,Ci.y*=o.y/2,Ci.z=0,Ol.copy(Ci),kl.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,h=c;d<h;d++){if(Tn.fromBufferAttribute(l,d),An.fromBufferAttribute(u,d),Tn.w=1,An.w=1,Tn.applyMatrix4(kl),An.applyMatrix4(kl),Tn.z>f&&An.z>f)continue;if(Tn.z>f){const R=Tn.z-An.z,M=(Tn.z-f)/R;Tn.lerp(An,M)}else if(An.z>f){const R=An.z-Tn.z,M=(An.z-f)/R;An.lerp(Tn,M)}Tn.applyMatrix4(i),An.applyMatrix4(i),Tn.multiplyScalar(1/Tn.w),An.multiplyScalar(1/An.w),Tn.x*=o.x/2,Tn.y*=o.y/2,An.x*=o.x/2,An.y*=o.y/2,Cn.start.copy(Tn),Cn.start.z=0,Cn.end.copy(An),Cn.end.z=0;const v=Cn.closestPointToPointParameter(Ol,!0);Cn.at(v,Ph);const p=ns.lerp(Tn.z,An.z,v),m=p>=-1&&p<=1,y=Ol.distanceTo(Ph)<Ts*.5;if(m&&y){Cn.start.fromBufferAttribute(l,d),Cn.end.fromBufferAttribute(u,d),Cn.start.applyMatrix4(r),Cn.end.applyMatrix4(r);const R=new X,M=new X;Ii.distanceSqToSegment(Cn.start,Cn.end,M,R),t.push({point:M,pointOnLine:R,distance:Ii.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Dh extends pt{constructor(e=new ip,t=new sp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)Ch.fromBufferAttribute(t,r),Rh.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ch.distanceTo(Rh);const o=new Kc(s,2,1);return e.setAttribute("instanceDistanceStart",new Fi(o,1,0)),e.setAttribute("instanceDistanceEnd",new Fi(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ii=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Ts=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),jr.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Ts*.5;else{const f=Math.max(s.near,jr.distanceToPoint(Ii.origin));u=Lh(s,f,l.resolution)}if(jr.radius+=u,Ii.intersectsSphere(jr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Jr.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Ts*.5;else{const f=Math.max(s.near,Jr.distanceToPoint(Ii.origin));c=Lh(s,f,l.resolution)}Jr.expandByScalar(c),Ii.intersectsBox(Jr)!==!1&&(i?Vy(this,t):Wy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Fl),this.material.uniforms.resolution.value.set(Fl.z,Fl.w))}}const $n={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Bl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},$y={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},op={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Qr=72,Xy=2.5,Ih=.02;class qy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=op[e.wall];const t=new Ot;t.position.z=.1+.105;const i=te("#f3f4f6",{rough:.35});this.led=new Si({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=K(.8,.012,.075,te("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ot,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Us(this.canvas),this.tex.colorSpace=gn;const s=te("#fbfbfc",{rough:.18}),o=te("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(H(K(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new pt(new zi(.1,.0375),new hi({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(H(K(.94,.29,.21,i,{r:.05}),0,-.145,0),H(K(.9,.2,.012,s,{r:.006}),0,-.075,.104),H(K(.82,.03,.09,te("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),H(K(.94,.006,.012,te("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,H(K(.115,.05,.004,te("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),H(this.screen,.3,.005,.1135),H(K(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Ba(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new ip;if(l.setPositions(new Float32Array(Qr*6)),l.setColors(new Float32Array(Qr*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(dd),this.flowCol.setUsage(dd),this.flow=new Dh(l,new sp({linewidth:2.4,vertexColors:!0,blending:_a,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Ih-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ot;c.rotation.y=u*Math.PI/2;const f=new Dh(l,this.flow.material);f.frustumCulled=!1,f.position.copy(this.flow.position),f.visible=!1,f.userData.anim=!0,c.add(f),this.group.add(c),this.flows.push(f)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Ih-(e.y+this.flow.position.y),this.seeds=Array.from({length:Qr},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new pt(new qn(1.2,.6,.6),new hi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new et($n.cool),this.goalColor=this.color.clone(),this.speed=Bl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=te("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(H(K(.64,.035,.64,s,{r:.012}),0,-.035,0),H(K(.38,.004,.38,o,{r:.004}),0,-.038,0),H(this.screen,.2,-.039,.2),H(K(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=K(.46,.006,.05,r,{r:.004}),u=new Ot;u.rotation.y=a*Math.PI/2,u.add(H(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(H(K(1.2,.02,.16,s,{r:.006}),0,-.02,0),H(K(1.12,.004,.1,r,{r:.002}),0,-.022,0),H(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(H(K(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(H(K(.52,1.76,.3,i,{r:.05}),0,0,0),H(K(.48,1.3,.012,s,{r:.01}),0,.08,.15),H(K(.42,.2,.012,r,{r:.01}),0,1.42,.152),H(this.screen,0,1.2,.158),H(K(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new et($n[e.mode]||$n.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set($n[e.mode]||$n.cool),this.speed=Bl[e.fan]??Bl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:$y[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=ns.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=ns.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,f,d,h)=>{const g=Xy*f,v=.36+.5*f,p=Math.sin(this.clock*1.6+c.wobble+f*5)*.035*f,m=-s*g-.35*f*f,y=Math.max(0,this.floorY-m);d[h]=c.u*(v+y*.5)+p,d[h+1]=m+y,d[h+2]=o*g+y*.6};for(let c=0;c<Qr;c++){const f=this.seeds[c],d=(f.phase+this.clock*this.speed*f.speed)%1,h=Math.max(0,d-.085);u(f,d,e.array,c*6),u(f,h,e.array,c*6+3);const g=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*g,t.array[c*6+1]=a*g,t.array[c*6+2]=l*g,t.array[c*6+3]=r*g*.1,t.array[c*6+4]=a*g*.1,t.array[c*6+5]=l*g*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class Yy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=op[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Us(this.canvas),this.tex.colorSpace=gn;const t=new Ot;t.position.z=.11,this.led=new Si({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(H(K(.11,.14,.022,te("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),H(new pt(new zi(.084,.105),new hi({map:this.tex,toneMapped:!1})),0,.008,.0125),H(K(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Ba(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new pt(new qn(.45,.45,.4),new hi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new et($n.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new et($n[e.mode]||$n.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set($n[e.mode]||$n.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const Ky=n=>n.type==="thermostat"?new Yy(n):new qy(n),Ca=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Nn=.04,Zy=1/0,Jy=.45,Uh=.6;function Nh(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let f=0;f<=i&&f<e;f++)c+=o[u+f];for(let f=0;f<e;f++)r[u+f]=c/s,f+i+1<e&&(c+=o[u+f+i+1]),f-i>=0&&(c-=o[u+f-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const Fh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function jy(n,e,t){const i=new Ot,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Nn)),c=Math.max(1,Math.ceil((l-r)/Nn)),f=n.roomParts.filter(A=>A.level===t.id),d=[...new Set(f.map(A=>A.id))],h=new Int16Array(u*c).fill(-1);for(const A of f){const P=d.indexOf(A.id),B=Math.max(0,Math.floor((A.x-o)/Nn)),b=Math.min(u,Math.ceil((A.x+A.w-o)/Nn)),x=Math.max(0,Math.floor((A.z-r)/Nn)),S=Math.min(c,Math.ceil((A.z+A.d-r)/Nn));for(let T=x;T<S;T++)h.fill(P,T*u+B,T*u+b)}const g=new Set(e.flatMap(A=>A.members)),v=n.lights.filter(A=>A.level===t.id&&!A.plate&&(g.has(A.id)||!A.dumb&&!A.device));if(!v.length)return{group:i,meshes:s};const p=v.map(A=>d.indexOf(A.room)),m=d.map((A,P)=>v.map((B,b)=>b).filter(B=>p[B]===P)),y=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let A=0;A<c;A++){const P=r+(A+.5)*Nn;for(let B=0;B<u;B++){const b=h[A*u+B];if(b<0)continue;const x=o+(B+.5)*Nn;let S=1/0,T=-1;for(const I of m[b]){const F=x-v[I].pos[0],O=P-v[I].pos[1],L=F*F+O*O;L<S&&(S=L,T=I)}y[A*u+B]=T,R[A*u+B]=Math.sqrt(S)}}const M=Math.max(1,Math.round(Jy/Nn));return e.forEach((A,P)=>{const B=new Set(v.map((Y,J)=>A.members.includes(Y.id)?J:-1).filter(Y=>Y>=0));if(!B.size)return;const b=new Set([...B].map(Y=>d.indexOf(v[Y].room)));let x=0;const S=[...B];for(let Y=0;Y<S.length;Y++)for(let J=Y+1;J<S.length;J++)x=Math.max(x,Math.hypot(v[S[Y]].pos[0]-v[S[J]].pos[0],v[S[Y]].pos[1]-v[S[J]].pos[1]));const T=Math.max(Uh+.3,Math.min(Zy,1.05*x/2)),I=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)B.has(y[Y])&&R[Y]<T&&b.has(h[Y])&&(I[Y]=1);for(const Y of B){const[J,ye]=v[Y].pos,Qe=Math.ceil(Uh/Nn),Ne=Math.round((J-o)/Nn),Mt=Math.round((ye-r)/Nn);for(let Wt=Math.max(0,Mt-Qe);Wt<Math.min(c,Mt+Qe+1);Wt++)for(let vt=Math.max(0,Ne-Qe);vt<Math.min(u,Ne+Qe+1);vt++)(vt-Ne)**2+(Wt-Mt)**2<=Qe*Qe&&b.has(h[Wt*u+vt])&&(I[Wt*u+vt]=1)}const F=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)b.has(h[Y])&&(F[Y]=1);const O=Nh(I,u,c,M),L=Nh(F,u,c,M),k=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)k[Y]=F[Y]&&L[Y]>.001?O[Y]/L[Y]:0;const E=document.createElement("canvas");E.width=u,E.height=c;const U=E.getContext("2d"),N=U.createImageData(u,c),$=new et(A.color||Ca[P%Ca.length]),[z,oe,ae]=[$.r*255,$.g*255,$.b*255];for(let Y=0;Y<u*c;Y++){const J=k[Y],ye=Fh(.4,.5,J),Qe=ye*(1-Fh(.5,.62,J)),Ne=ye*.32+Qe*.68;N.data[Y*4]=z,N.data[Y*4+1]=oe,N.data[Y*4+2]=ae,N.data[Y*4+3]=Math.round(Ne*255)}U.putImageData(N,0,0);const Te=new Us(E);Te.colorSpace=gn;const Re=new pt(new zi(u*Nn,c*Nn),new hi({map:Te,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Re.rotation.x=-Math.PI/2,Re.position.set(o+u*Nn/2,.008+(e.length-P)*.002,r+c*Nn/2),Re.renderOrder=2+e.length-P;const $e=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)$e[Y]=k[Y]>.45?1:0;Re.userData={kind:"zone",id:A.id,level:0,goal:0,mask:$e,W:u,H:c},i.add(Re),s.set(A.id,Re)}),{group:i,meshes:s}}const Qy=4;function eM(){const n=new Si({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new pt(new Uu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new pt(new Di(.12,20,14),n);t.position.y=1.08+.12;const i=new Ot;i.add(e,t);const s=new pt(new ku(.22,.3,40),new hi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ui}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ot;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function tM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(f=>u>=f.x&&u<=f.x+f.w&&c>=f.z&&c<=f.z+f.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=eM();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,f=s(c.room);if(u.inBed){const p=i.filter(m=>r(f,m.pos[0],m.pos[1])).sort((m,y)=>Math.hypot(m.pos[0]-c.pos[0],m.pos[1]-c.pos[1])-Math.hypot(y.pos[0]-c.pos[0],y.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ns.degToRad(p.rot||0),!0}l.lying=!1;const d=ns.degToRad(c.rot||0);let h,g;if(Number.isFinite(u.distance)&&u.distance>0)h=c.pos[0]+Math.sin(d)*u.distance,g=c.pos[1]+Math.cos(d)*u.distance;else{const p=f[0];h=p?p.x+p.w/2:c.pos[0],g=p?p.z+p.d/2:c.pos[1]}let v=null;for(const p of f){const m=Math.min(Math.max(h,p.x+.3),p.x+p.w-.3),y=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),R=Math.hypot(m-h,y-g);(!v||R<v.d)&&(v={d:R,cx:m,cz:y})}return v&&(h=v.cx,g=v.cz),l.target.set(h,0,g),l.yaw=Math.atan2(c.pos[0]-h,c.pos[1]-g),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const f=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=f?1:0,f&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const f=1-Math.exp(-l*Qy);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*f,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const rp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],nM=n=>rp.some(e=>n[e]),iM=n=>n.userData?.live===!0;function ap(n){return!iM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function sM(n){return ap(n)?["bake",n.type,...rp.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function zl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let h=d.parent;h;h=h.parent)if(h===n||e(h))return h;return n},s=(d,h)=>{for(let g=d;g&&g!==h;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Qt;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const h=i(d);if(!s(d,h))continue;const g=d.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const v=g.index?g.toNonIndexed():g.clone();l.push(v),v.attributes.normal||v.computeVertexNormals(),u.copy(h.matrixWorld).invert().multiply(d.matrixWorld),v.applyMatrix4(u);const p=u.determinant()<0,m=v.attributes.position.count,y=[].concat(d.material),R=Array.isArray(d.material)&&v.groups.length?v.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const A of R){const P=y[A.materialIndex];if(!P)continue;const B=Math.min(A.count,m-A.start);if(B<=0)continue;const b=`${sM(P)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(h)||r.set(h,new Map);const x=r.get(h);x.has(b)||x.set(b,{mat:P,bake:ap(P),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(b).parts.push({g:v,start:A.start,count:B,color:P.color,vc:P.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],f=[];for(const[d,h]of r)for(const g of h.values()){const v=g.parts.reduce((x,S)=>x+S.count,0),p=nM(g.mat),m=new Float32Array(v*3),y=new Float32Array(v*3),R=p?new Float32Array(v*2):null,M=g.bake?new Float32Array(v*3):null;let A=0;for(const x of g.parts){const S=x.g.attributes.position,T=x.g.attributes.normal,I=x.g.attributes.uv,F=x.g.attributes.color;for(let O=0;O<x.count;O++){let L=x.start+O;if(x.flip){const E=O%3;E&&(L+=E===1?1:-1)}const k=A+O;if(m[k*3]=S.getX(L),m[k*3+1]=S.getY(L),m[k*3+2]=S.getZ(L),y[k*3]=T.getX(L),y[k*3+1]=T.getY(L),y[k*3+2]=T.getZ(L),R&&(R[k*2]=I?I.getX(L):0,R[k*2+1]=I?I.getY(L):0),M){let E=x.color.r,U=x.color.g,N=x.color.b;x.vc&&F&&(E*=F.getX(L),U*=F.getY(L),N*=F.getZ(L)),M[k*3]=E,M[k*3+1]=U,M[k*3+2]=N}}A+=x.count}const P=new fn;P.setAttribute("position",new Qn(m,3)),P.setAttribute("normal",new Qn(y,3)),R&&P.setAttribute("uv",new Qn(R,2)),M&&P.setAttribute("color",new Qn(M,3)),P.computeBoundingSphere(),P.computeBoundingBox(),f.push(P);let B=g.mat;g.bake&&(B=g.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),f.push(B));const b=new pt(P,B);b.castShadow=g.cast,b.receiveShadow=g.recv,b.renderOrder=g.order,b.layers.mask=g.layers,b.userData.batched=!0,g.mat.colorWrite===!1&&(b.userData.blocker=!0),b.matrixAutoUpdate=!1,d.add(b),c.push(b)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of f)d.dispose();c.length=0}}}const Hl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,oM=`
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
}`,rM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,aM=`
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
}`,ea=(n,e,t={})=>new Ln(Math.max(1,n),Math.max(1,e),{type:kn,minFilter:vn,magFilter:vn,depthBuffer:!1,...t});class lM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=ea(4,4,{depthBuffer:!0,samples:o}),this.sceneB=ea(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:ea(4,4),b:ea(4,4)})),this.down=new _n({uniforms:{tex:{value:null},texel:{value:new lt},threshold:{value:i},knee:{value:s}},vertexShader:Hl,fragmentShader:oM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new _n({uniforms:{tex:{value:null},dir:{value:new lt}},vertexShader:Hl,fragmentShader:rM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new _n({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Hl,fragmentShader:aM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Va(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],f=u===0?this.scene:this.levels[u-1].a;o.tex.value=f.texture,o.texel.value.set(1/f.width,1/f.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Qc=null;const eu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Oh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function cM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(Oh,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+Oh.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function uM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Qc)return;Qc={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=cM(i,r,a,l);u?(i=u,eu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,eu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const dM=()=>Qc,tu="house3d.quality",hM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function fM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function pM(){try{const n=localStorage.getItem(tu);return n==="low"||n==="high"?n:null}catch{return null}}function mM(n){try{n==="low"||n==="high"?localStorage.setItem(tu,n):localStorage.removeItem(tu)}catch{}}function gM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&mM(n==="auto"?null:n);const e=fM(),t=pM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:hM.test(e)||i,source:"auto",gpu:e}}const As=gM();console.info(`[house3d] quality: ${As.low?"low":"high"} (${As.source}; GPU: ${As.gpu||"unknown"})`);const lp="house3d:layout",Gu="house3d.gfx",cp=n=>{try{return localStorage.getItem(n)}catch{return null}},Vu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function up(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=cp(lp);return e==="split"||e==="stack"?e:null}function vM(n){Vu(lp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const dp={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},hp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},_M=As.low?{...dp}:{...hp},kh={low:{...dp},full:{...hp}};function Wu(){try{return JSON.parse(cp(Gu)||"{}")||{}}catch{return{}}}const si=()=>({..._M,...Wu()});function Bh(n){return Vu(Gu,JSON.stringify({...Wu(),...n})),si()}function xM(){return Vu(Gu,null),si()}const yM=()=>Object.keys(Wu()).length>0;function nu(){document.documentElement.classList.toggle("lowpower",!!si().flatUI)}const MM="#0a0e1a",Vn=ns.degToRad,ta=ns.clamp,bM=6,SM=89,wM=.3,EM=1.2,na=1,TM=.35;function fp(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},level:u,background:c=MM,renderer:f=null,graphics:d=null}){const h={...si(),...d};uM({lightCull:!!h.lightCull,oneTapLampShadows:!!h.fastShaders});const g=dM(),v=f||new sy({canvas:n,antialias:h.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(D,q,ie={})=>n.addEventListener(D,q,{...ie,signal:p.signal});v.setPixelRatio(Math.min(window.devicePixelRatio||1,h.pixelRatio)),v.toneMapping=Na,v.toneMappingExposure=1.05,v.shadowMap.enabled=!0,v.shadowMap.type=$o,v.shadowMap.autoUpdate=!1;const y=new Pm;y.background=new et(c);const R=new Jn(24,1,.5,120),{minX:M,minZ:A,maxX:P,maxZ:B}=e.bounds,b=new X((M+P)/2,0,(A+B)/2),x=Math.max(P-M,B-A),S=new Map(e.levels.map(D=>[D.id,D]));let T=S.get(u)||e.levels[0];const I=e.camera.azimuth,F=e.camera.elevation,O=[];let L=null,k=3,E=!1;const U=new Map,N=new Map;let $=null;const z=.15;for(const D of e.levels){const q=new Ot;q.position.y=D.elevation;const ie=wy(e,D),de=Ay(e.furniture.filter(Me=>Me.level===D.id));q.add(ie.group,de),y.add(q),U.set(D.id,{group:q,house:ie}),h.batch&&(O.push(zl(ie.group,{isScope:Me=>Me.parent===ie.group&&Me.isGroup})),O.push(zl(de)))}const oe=O.flatMap(D=>D.made.filter(q=>q.userData.blocker));for(const D of oe)D.visible=!1;const ae=new Map,Te=tM(e,D=>U.get(D)?.group),Re=[],$e=[];for(const D of e.lights){const q=new Hy(D,S.get(D.level).wallHeight);ae.set(D.id,q),U.get(D.level).group.add(q.group);for(const ie of q.lights)ie.userData.canShadow&&(ie.shadow.autoUpdate=!1,Re.push(ie.shadow),$e.push(ie))}const Y=[...ae.values()].filter(D=>D.movie),J={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},ye=Math.max(1,Math.min(8,v.capabilities.maxTextures-7)),Qe=()=>h.lampShadows?Math.max(0,Math.min(ye,h.lampShadowCap??ye)):0,Ne=D=>D.lights.some(q=>q.intensity>0);function Mt(D){if(h.shadowMix!==!1)return null;if(L?.castShadow)return"SpotLight";for(const q of D){const ie=q.lights.find(de=>de.userData.canShadow);if(ie)return ie.type}return null}const Wt=(D,q)=>D.lights.some(ie=>ie.userData.canShadow&&(!q||ie.type===q));let vt=null;const Rt=(D,q)=>D.lights.find(ie=>ie.userData.canShadow&&(!q||ie.type===q))?.type;function Ht(D=!1){const q=[...ae.values()].filter(Ce=>Ce.cfg.level===T.id).sort((Ce,We)=>(h.lightBudget?Ne(We)-Ne(Ce):0)||(J[Ce.cfg.type]??9)-(J[We.cfg.type]??9)),ie=Mt(q);if(D&&vt&&vt.level===T.id&&vt.only===ie){const Ce={...vt.counts},We=new Set,nt=new Set,Et=Yt=>{const Ei=Rt(Yt,ie);Ei&&Ce[Ei]>0&&!We.has(Yt)&&(We.add(Yt),Ce[Ei]--,nt.add(Yt.cfg.room))};for(const Yt of q)nt.has(Yt.cfg.room)||Et(Yt);for(const Yt of q)Et(Yt);for(const Yt of ae.values()){const Ei=We.has(Yt);for(const Ja of Yt.lights)Ja.userData.canShadow&&(Ja.castShadow=Ei&&(!ie||Ja.type===ie))}return}const de=[],Me=new Set;for(const Ce of q){if(de.length>=Qe())break;Wt(Ce,ie)&&!Me.has(Ce.cfg.room)&&(de.push(Ce),Me.add(Ce.cfg.room))}for(const Ce of q){if(de.length>=Qe())break;Wt(Ce,ie)&&!de.includes(Ce)&&de.push(Ce)}for(const Ce of ae.values()){const We=de.includes(Ce);for(const nt of Ce.lights)nt.userData.canShadow&&(nt.castShadow=We&&(!ie||nt.type===ie))}const Ke={PointLight:0,SpotLight:0};for(const Ce of de){const We=Rt(Ce,ie);We in Ke&&Ke[We]++}vt={level:T.id,only:ie,counts:Ke}}const ht=new Map;for(const D of e.acs){const q=Ky(D);ht.set(D.id,q),U.get(D.level).group.add(q.group)}if(h.batch){const D=q=>q.userData?.anim===!0;for(const q of[...ae.values(),...ht.values()])O.push(zl(q.group,{isScope:D}))}let Ut=[];function en(){for(const[D,{group:q}]of U)q.visible=S.get(D).elevation<=T.elevation;for(const D of[...ae.values(),...ht.values()])D.group.visible=D.cfg.level===T.id;Ut=[...[...ae.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...ht.values()].filter(D=>D.group.visible).map(D=>D.hit),...U.get(T.id).house.floors],Ht(),Nt.target.position.set(b.x,T.elevation,b.z),$?.(),k=3}function yn(D){const q=Vn(I),ie=Math.sin(q)*3.2+1.5,de=Math.cos(q)*3.2-1.5,Me=Vn(D-I),Ke=Math.cos(Me),Ce=Math.sin(Me);Nt.position.set(b.x+ie*Ke+de*Ce,T.elevation+10,b.z+de*Ke-ie*Ce)}const $t=new Ym(9348863,724503,.42);y.add($t);const Nt=new Od(11124991,.6);Nt.castShadow=!1,Nt.shadow.mapSize.set(2048,2048);const Z=Nt.shadow.camera;Z.left=Z.bottom=-x*.85,Z.right=Z.top=x*.85,Z.near=1,Z.far=30,en(),Nt.shadow.bias=-8e-4,Nt.shadow.normalBias=.04,Nt.shadow.radius=4,y.add(Nt,Nt.target);const un=Vn(e.north||0),At=new X(Math.sin(un),0,-Math.cos(un)),V=new X(Math.cos(un),0,Math.sin(un)),w=new Od(16771010,0);w.castShadow=!0,L=w,w.shadow.mapSize.setScalar(h.sunDetail),Object.assign(w.shadow.camera,{left:-x*.85,bottom:-x*.85,right:x*.85,top:x*.85,near:1,far:40}),w.shadow.bias=-8e-4,w.shadow.normalBias=.04,w.shadow.radius=3,y.add(w,w.target);const se=new Map;for(const D of e.openings){if(D.type!=="window")continue;const q=D.from[1]===D.to[1],ie=Math.abs(q?D.to[0]-D.from[0]:D.to[1]-D.from[1]),de=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],Me=(Ke,Ce)=>e.roomParts.find(We=>We.level===D.level&&Ke>We.x&&Ke<We.x+We.w&&Ce>We.z&&Ce<We.z+We.d);for(const Ke of[1,-1]){const Ce=q?0:Ke,We=q?Ke:0,nt=Me(de[0]-Ce*.15,de[1]-We*.15);!nt||Me(de[0]+Ce*.15,de[1]+We*.15)||(se.has(nt.id)||se.set(nt.id,[]),se.get(nt.id).push({nx:Ce,nz:We,area:ie*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:de,len:ie,sill:D.sill??.85,head:D.head??2.1}))}}const ce=[];for(const[D,q]of se){const ie=e.roomParts.filter(Et=>Et.id===D),de=Math.min(...ie.map(Et=>Et.x)),Me=Math.max(...ie.map(Et=>Et.x+Et.w)),Ke=Math.min(...ie.map(Et=>Et.z)),Ce=Math.max(...ie.map(Et=>Et.z+Et.d)),We=S.get(ie[0].level),nt=new Ba(16773596,0,Math.max(Me-de,Ce-Ke)*1.3,1.4);nt.position.set((de+Me)/2,We.elevation+We.wallHeight*.75,(Ke+Ce)/2),y.add(nt),ce.push({light:nt,wins:q,level:We.id})}const he=[];for(const D of se.values())for(const q of D){const ie=S.get(q.level),de=ie.elevation+(q.sill+q.head)/2,Me=new Wf(14674687,0,7,1.05,1,1.6);Me.position.set(q.mid[0]+q.nx*.25,de,q.mid[1]+q.nz*.25),Me.target.position.set(q.mid[0]-q.nx*2.4,ie.elevation,q.mid[1]-q.nz*2.4),Me.castShadow=!1,Me.visible=h.windowLight,y.add(Me,Me.target),he.push({beam:Me,w:q,level:ie.id})}const Pe=(D,q=null)=>{const ie=document.createElement("canvas");ie.width=ie.height=128;const de=ie.getContext("2d");if(q)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=D,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(q,64,68);else{const Ke=de.createRadialGradient(64,64,0,64,64,64);Ke.addColorStop(0,D),Ke.addColorStop(.25,D),Ke.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Ke,de.fillRect(0,0,128,128)}const Me=new Us(ie);return Me.colorSpace=gn,Me},Fe=new Ta(new sr({map:Pe("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Fe.scale.setScalar(x*.16),Fe.visible=!1,y.add(Fe);const fe=new Ta(new sr({map:Pe("#ff6b5a","N"),transparent:!0,depthWrite:!1}));fe.scale.setScalar(.9),y.add(fe);let pe=null;function ke(){const D=new X(b.x,T.elevation,b.z);fe.position.copy(D).addScaledVector(At,x*.5+.45).setY(T.elevation+.35);const q=pe?Vn(pe.elevation):-1,ie=Math.max(0,Math.sin(q)),de=Math.min(1,Math.max(0,pe?pe.elevation/25:0)),Me=pe?Vn(pe.azimuth):0,Ke=At.clone().multiplyScalar(Math.cos(Me)).addScaledVector(V,Math.sin(Me)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();w.position.copy(D).addScaledVector(Ke,18),w.target.position.copy(D),w.intensity=ie>0?.6+2.6*de:0;for(const Ce of ce){let We=0,nt=0;for(const Et of Ce.wins)We+=Et.area,nt+=Et.area*Math.max(0,Et.nx*Ke.x+Et.nz*Ke.z);Ce.light.intensity=ie>0&&Ce.level===T.id?de*(.2*We+.8*nt):0,Ce.light.color.set("#dfe9ff").lerp(new et("#ffe2b8"),Math.min(1,nt/Math.max(We,.01)))}w.color.set("#ff9a52").lerp(new et("#fff3dc"),de),Nt.intensity=.6*(1-de),$t.intensity=.42+.3*de;for(const{beam:Ce,w:We,level:nt}of he){const Et=Math.max(0,We.nx*Ke.x+We.nz*Ke.z)*Math.cos(q);Ce.intensity=ie>0&&nt===T.id?de*We.area*(2.2+9*Et):0,Ce.color.set("#dfeaff").lerp(new et("#ffd7a0"),Math.min(1,Et*1.5))}for(const Ce of U.values()){const We=Ce.house.glass;We&&(We.emissive.set("#3d5fae").lerp(new et("#e6f0ff"),de),We.emissiveIntensity=.5+1.1*de,We.opacity=.22+.25*de)}$t.color.set("#8ea6ff").lerp(new et("#bcd4ff"),de),Fe.visible=ie>0,Fe.position.copy(D).addScaledVector(Ke,x*1.15),Fe.material.color.set("#ffb36b").lerp(new et("#ffffff"),de)}ke(),$=ke;let Je=null,Se=null;function Oe(){if(Se){for(const D of Se.passes)D.dispose?.();Se.dispose(),Je?.dispose(),Se=null,Je=null}}function it(){Se||(Je=new Ln(4,4,{type:kn,samples:4}),Se=new uy(v,Je),Se.addPass(new dy(y,R)),Se.addPass(new go(new lt(4,4),.34,.5,1)),Se.addPass(new fy),Se.setPixelRatio(v.getPixelRatio()),Xe&&qe&&Se.setSize(Xe,qe))}let je=null;const _t=new lt;function j(){je||(je=new lM(v,{samples:h.glowSamples??0}),v.getDrawingBufferSize(_t),je.setSize(_t.x,_t.y))}const Be={PointLight:3,SpotLight:2},me=4,ze=8,He={PointLight:0,SpotLight:0},xe=new Set(he.map(D=>D.beam));let ot=null,st=!1,Gt="";const Ft=D=>{for(let q=D.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function Bn(){if(ot||(ot=[],y.traverse(D=>{(D.isPointLight||D.isSpotLight)&&ot.push(D)})),!h.lightBudget){if(st){for(const D of ot)D.visible=xe.has(D)?h.windowLight:!0;st=!1}return}if(st=!0,h.shadowMix===!1&&L){const D=!!h.sunShadows&&L.intensity>0;L.castShadow!==D&&(L.castShadow=D,v.shadowMap.needsUpdate=!0)}if(h.lampShadows){const D=[...ae.values()].filter(q=>q.cfg.level===T.id&&Ne(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!L?.castShadow}`;if(D!==Gt){Gt=D;const q=new Map($e.map(de=>[de,de.castShadow]));Ht(!0);let ie=!1;for(const[de,Me]of q)de.castShadow!==Me&&(de.shadow.needsUpdate=!0,ie=!0);ie&&(v.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const q=[],ie=[];for(const Me of ot)if(Me.type===D){if(xe.has(Me)&&!h.windowLight){Me.visible=!1;continue}Ft(Me)&&(Me.intensity>0||Me.castShadow?q:ie).push(Me)}q.length>He[D]&&(He[D]=Math.min(ze,Math.max(Be[D],Math.ceil(q.length/me)*me))),He[D]=Math.max(He[D],Be[D]),q.sort((Me,Ke)=>Ke.castShadow-Me.castShadow||Ke.intensity-Me.intensity);let de=He[D];for(const Me of q)Me.visible=de>0,de--;for(const Me of ie)Me.visible=de>0,de--}}let dn=null,Hi=[];const is={calls:0,tris:0},wi=v.getContext();let Yn=0,G=0,le=null;function ge(){y.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),v.shadowMap.needsUpdate=!0,k=3}function De(D){if(D<Yn)return;Yn=D+2e3;const q=wi.getError();for(let ie=0;ie<8&&wi.getError()!==wi.NO_ERROR;ie++);if(q!==wi.INVALID_OPERATION&&q!==wi.OUT_OF_MEMORY){G=0;return}G++,G===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),h.glowLite&&Se&&Oe(),ge()):G===4&&h.lampShadows&&(le=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${le}`),h.lampShadows=!1,Gt="",Ht(),ge())}const Ie=D=>{const q=dn?performance.now():0;dn&&Hi.push(q),dn&&v.info.reset(),Ue(D),De(performance.now()),dn&&(dn.push(performance.now()-q),is.calls=v.info.render.calls,is.tris=v.info.render.triangles)},Ue=D=>{Bn();const q=oe.length>0&&v.shadowMap.needsUpdate;if(q)for(const ie of oe)ie.visible=!0;if(h.glow?h.glowLite?(j(),je.render(y,R)):(it(),Se.render(D)):v.render(y,R),q)for(const ie of oe)ie.visible=!1};let Ae=0;const Q={az:I,el:F,dist:30,target:b.clone(),goal:{az:I,el:F,dist:30,target:b.clone()},zoom:1,focus:null,pan:new X,framed:b.clone()},we={az:I,el:F,zoom:1,pan:new X},ct=(D,q)=>q+((D-q)%360+540)%360-180;let Xe=1,qe=1,Ct=0,Pt=0,Xt=0;const Bt=new X,tn=new X,C=new X,W=new X;function re(D,q){const ie=Vn(D),de=Vn(q);W.set(-Math.sin(ie)*Math.cos(de),-Math.sin(de),-Math.cos(ie)*Math.cos(de)),tn.set(Math.cos(ie),0,-Math.sin(ie)),C.crossVectors(tn,W)}function ne(D,q,ie,de){re(q,ie);const Me=D.getCenter(new X),Ke=Math.max(.3,(qe-Ct-Pt)/qe),Ce=Math.tan(Vn(R.fov/2))*de*Ke,We=Math.max(.4,(Xe-Xt)/Xe),nt=Math.tan(Vn(R.fov/2))*R.aspect*de*We;let Et=0;for(let Yt=0;Yt<8;Yt++){Bt.set(Yt&1?D.max.x:D.min.x,Yt&2?D.max.y:D.min.y,Yt&4?D.max.z:D.min.z).sub(Me);const Ei=Bt.dot(W);Et=Math.max(Et,Math.abs(Bt.dot(tn))/nt-Ei,Math.abs(Bt.dot(C))/Ce-Ei)}return{dist:Et,center:Me}}function ee(){const D=Q.focus;let q,ie=.96;const de=T.elevation,Me=T.wallHeight;if(D?.kind==="room"){const nt=e.rooms.find(Et=>Et.id===D.id);q=new bi(new X(nt.x,de,nt.z),new X(nt.x+nt.w,de+Me*.75,nt.z+nt.d)),ie=.84}else if(D?.kind==="ac"){const nt=ht.get(D.id),Et=nt.group.getWorldPosition(new X),Yt=new X(0,0,1).applyQuaternion(nt.group.quaternion);q=new bi().setFromCenterAndSize(new X(Et.x+Yt.x*1.3,de+1.25,Et.z+Yt.z*1.3),new X(3.6,2.6,3.6)),ie=.92}else{const nt=T.bounds;q=new bi(new X(nt.minX,de,nt.minZ),new X(nt.maxX,de+Me*.8,nt.maxZ))}const{dist:Ke,center:Ce}=ne(q,Q.goal.az,Q.goal.el,ie);Q.goal.dist=Ke*Q.zoom,Q.framed.copy(Ce);const We=T.bounds;Q.goal.target.copy(Ce).add(Q.pan),Q.goal.target.x=ta(Q.goal.target.x,We.minX-na,We.maxX+na),Q.goal.target.z=ta(Q.goal.target.z,We.minZ-na,We.maxZ+na),Q.pan.subVectors(Q.goal.target,Ce)}function ve(D,q,ie){const de=Vn(Q.goal.az),Me=2*ie*Math.tan(Vn(R.fov/2))/qe,Ke=-q*Me/Math.max(TM,Math.sin(Vn(Q.goal.el)));return{x:Math.cos(de)*D*Me-Math.sin(de)*Ke,z:-Math.sin(de)*D*Me-Math.cos(de)*Ke}}let be=!1;function ue(){const D=Math.abs(ct(Q.goal.az,I)-I)>1||Math.abs(Q.goal.el-F)>1||Math.abs(Q.zoom-1)>.01||Q.pan.lengthSq()>.01;D!==be&&(be=D,l(D))}function Ee(){Q.focus?.kind!=="ac"&&(we.az=Q.goal.az,we.el=Q.goal.el),Q.focus||(we.zoom=Q.zoom,we.pan.copy(Q.pan)),ue()}function _e(D,q=!1){const ie=dt||Lt||performance.now()<Dn,de=q?1:1-Math.exp(-D*(ie?28:5.5)),Me=Q.goal,Ke=Math.abs(Me.az-Q.az)+Math.abs(Me.el-Q.el)+Math.abs(Me.dist-Q.dist)*2+Q.target.distanceTo(Me.target)*4,Ce=qe/(2*Math.tan(Vn(R.fov)/2)),We=x*.5;Ae=(Vn(Math.abs(Me.az-Q.az)+Math.abs(Me.el-Q.el))*de*We/Q.dist+Math.abs(Me.dist-Q.dist)*de/Q.dist*(We/Q.dist)+Q.target.distanceTo(Me.target)*de/Q.dist)*Ce,Q.az+=(Me.az-Q.az)*de,Q.el+=(Me.el-Q.el)*de,Q.dist+=(Me.dist-Q.dist)*de,Q.target.lerp(Me.target,de),re(Q.az,Q.el),R.position.copy(Q.target).addScaledVector(W,-Q.dist),R.up.set(0,1,0),R.lookAt(Q.target);const nt=Vn(Q.az);for(const{house:Et}of U.values())Et.view(Math.sin(nt),Math.cos(nt));return yn(Q.az),Ke>.002}function Ye(D){let q=!1;for(const{house:ie}of U.values()){const de=ie.update(D);de&&(q=!0),de==="stopped"&&(E=!0)}return q}function ft(D={}){let q=0;for(const[ie,de]of ae)de.apply(t.state.lights[ie],{...D,delay:D.stagger?.25+q++*.06:0});for(const[ie,de]of ht)de.apply(t.state.acs[ie],D);nn()}const Ze=t.on(D=>{D.type!=="tick"&&(D.type==="light"?ae.get(D.id).apply(t.state.lights[D.id]):D.type==="ac"?ht.get(D.id).apply(t.state.acs[D.id]):ft(),nn())}),tt=new ig,mt=new lt;let ut=null,rt=null;function qt(D,{zones:q=!1}={}){const ie=n.getBoundingClientRect();mt.set((D.clientX-ie.left)/ie.width*2-1,-((D.clientY-ie.top)/ie.height)*2+1),tt.setFromCamera(mt,R);const de=tt.intersectObjects(Ut,!1),Me=de.find(Ke=>Ke.object.userData.kind!=="room");if(Me)return Me.object.userData;if(q){const Ke=[...N].filter(([We])=>We.startsWith(`${T.id}|`)).map(([,We])=>We);let Ce=null;for(const We of tt.intersectObjects(Ke,!1)){const nt=We.object.userData;if(!nt.mask||!We.uv)continue;const Et=Math.min(nt.W-1,Math.floor(We.uv.x*nt.W)),Yt=Math.min(nt.H-1,Math.floor((1-We.uv.y)*nt.H));nt.mask[Et+Yt*nt.W]&&(!Ce||We.object.renderOrder>Ce.renderOrder)&&(Ce=We.object)}if(Ce)return{kind:"group",id:Ce.userData.id,x:D.clientX-ie.left,y:D.clientY-ie.top}}return de.length?de[0].object.userData:null}const Ge=36;function sn(D){const q=n.getBoundingClientRect(),ie=D.clientX-q.left,de=D.clientY-q.top;mt.set(ie/q.width*2-1,-(de/q.height)*2+1),tt.setFromCamera(mt,R);const Me=new Map;for(const Ke of tt.intersectObjects(Ut,!1)){const Ce=Ke.object.userData;Ce.kind!=="room"&&Me.set(`${Ce.kind}|${Ce.id}`,{kind:Ce.kind,id:Ce.id,d:0})}for(const Ke of[...ae.values(),...ht.values()]){if(!Ke.group.visible||(Ke.anchor(Bt).project(R),Bt.z>1))continue;const Ce=Math.hypot((Bt.x*.5+.5)*Xe-ie,(-Bt.y*.5+.5)*qe-de),We=Ke.hit.userData,nt=`${We.kind}|${We.id}`;Ce<Ge&&(!Me.has(nt)||Me.get(nt).d>Ce)&&Me.set(nt,{kind:We.kind,id:We.id,d:Ce})}return[...Me.values()].sort((Ke,Ce)=>Ke.d-Ce.d)}function bt(D){return D?.kind==="light"?ae.get(D.id):D?.kind==="ac"?ht.get(D.id):null}function rn(D){const q=bt(D);return q?(q.anchor(Bt).project(R),{x:(Bt.x*.5+.5)*Xe,y:(-Bt.y*.5+.5)*qe}):null}function Mn(D,q){for(const[ie,de]of N)ie.endsWith(`|${D}`)&&(de.userData.goal=q?1:z)}function zn(D){if(ut?.kind===D?.kind&&ut?.id===D?.id)return;const ie=bt(ut);ie&&(ie.hoverGoal=0),ut?.kind==="group"&&Mn(ut.id,!1),ut=D&&D.kind!=="room"?D:null;const de=bt(ut);de&&(de.hoverGoal=1),ut?.kind==="group"&&Mn(ut.id,!0),n.style.cursor=ut?"pointer":rt?.moved?"grabbing":"grab",i(ut?{...ut,...rn(ut)}:null),nn()}const gt=new Map;let dt=null,Lt=null,Hn=null,Vt=0,Dn=0;const ti=()=>{const[D,q=D]=gt.values();return[D,q]},bo=()=>{const[D,q]=ti();return Math.max(1,Math.hypot(D.x-q.x,D.y-q.y))},Wa=(D,q)=>{const ie=n.getBoundingClientRect();return{x:D-ie.left-Xe/2+Xt/2,y:q-ie.top-qe/2-(Ct-Pt)/2}},qu=()=>{const[D,q]=ti();return Wa((D.x+q.x)/2,(D.y+q.y)/2)},$a=D=>{const q=ve(D.x,D.y,Q.goal.dist);return{x:Q.goal.target.x+q.x,z:Q.goal.target.z+q.z}};function Rp(D,q){const ie=ve(q.x,q.y,Q.goal.dist);Q.pan.set(D.x-ie.x-Q.framed.x,0,D.z-ie.z-Q.framed.z),ee(),Ee(),nn()}function Xa(D,q,ie){Q.zoom=ta(D,wM,EM),ee(),Rp(q,ie)}function qa(){dt={fingers:Math.min(2,gt.size),spread:bo(),zoom:Q.zoom,spot:$a(qu())}}const Pp=()=>Xa(dt.zoom*dt.spread/bo(),dt.spot,qu());m("pointerdown",D=>{n.setPointerCapture(D.pointerId),gt.set(D.pointerId,{x:D.clientX,y:D.clientY});const q=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(gt.size===2||q){qa(),rt=null,zn(null),q&&(n.style.cursor="grabbing");return}if(gt.size>2)return;rt={x:D.clientX,y:D.clientY,az:Q.goal.az,el:Q.goal.el,moved:!1};const ie=o?qt(D,{zones:!0}):null,de=r?sn(D):[];if(ie&&ie.kind!=="room"||de.length>1){const Me=rt,Ke={x:D.clientX,y:D.clientY};Me.hold=setTimeout(()=>{rt!==Me||Me.moved||(Me.held=!0,de.length>1?r(de,Ke,"hold"):(bt(ie)?.bump?.(),o(ie)),nn())},450)}}),m("pointermove",D=>{if(gt.has(D.pointerId)&&gt.set(D.pointerId,{x:D.clientX,y:D.clientY}),dt){gt.size>=dt.fingers&&Pp();return}if(rt){const q=D.clientX-rt.x,ie=D.clientY-rt.y;!rt.moved&&Math.hypot(q,ie)>5&&(rt.moved=!0,clearTimeout(rt.hold),zn(null),n.style.cursor="grabbing"),rt.moved&&(Q.goal.az=rt.az-q*.35,Q.goal.el=ta(rt.el+ie*.3,bM,SM),ee(),Ee(),nn());return}zn(qt(D,{zones:!0}))}),m("pointerup",D=>{if(gt.delete(D.pointerId),dt){gt.size?gt.size>=2&&qa():(dt=null,n.style.cursor="grab");return}if(!rt)return;const q=rt.moved||rt.held;if(clearTimeout(rt.hold),rt=null,n.style.cursor="grab",q)return;if(r){const de=sn(D);if(de.length>1){r(de,{x:D.clientX,y:D.clientY},"tap"),nn();return}}const ie=qt(D);if(!ie){s(null);return}ie.kind==="light"&&ae.get(ie.id).bump(),s(ie),nn()}),m("pointercancel",D=>{gt.delete(D.pointerId),gt.size?dt&&gt.size>=2&&qa():(dt=null,n.style.cursor="grab"),rt&&clearTimeout(rt.hold),rt=null}),m("contextmenu",D=>D.preventDefault()),m("pointerleave",()=>{rt||zn(null)}),m("wheel",D=>{D.preventDefault();const q=D.ctrlKey||D.metaKey,ie=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Vt>160&&(Hn=ie?"zoom":"pan"),Vt=D.timeStamp,Dn=performance.now()+200;const de=D.deltaMode===1?16:1;if(q||Hn==="zoom"){const Ke=Wa(D.clientX,D.clientY);Xa(Q.zoom*Math.exp(D.deltaY*de*(q?.0075:.0015)),$a(Ke),Ke);return}const Me=ve(D.deltaX*de,D.deltaY*de,Q.goal.dist);Q.pan.x+=Me.x,Q.pan.z+=Me.z,ee(),Ee(),nn()},{passive:!1}),m("gesturestart",D=>{if(gt.size)return;D.preventDefault();const q=Wa(D.clientX,D.clientY);Lt={zoom:Q.zoom,spot:$a(q),m:q}}),m("gesturechange",D=>{Lt&&(D.preventDefault(),Xa(Lt.zoom/D.scale,Lt.spot,Lt.m))}),m("gestureend",()=>{Lt=null}),n.style.cursor="grab";let fi=0,Ya=0,Ns=0,So=!1,Yu=I;function nn(D=2){Ns=Math.max(Ns,D),So&&!fi&&(Ya=performance.now(),dr=0,fi=requestAnimationFrame(Za))}let ur=0,dr=0;function Lp(D){if(!(h.maxFps>0))return!1;const q=1e3/h.maxFps;return ur+=dr?D-dr:q,dr=D,ur<q-1.5?!0:(ur=Math.min(ur-q,q),!1)}const Ka=.08,Dp=.5,wo=()=>Math.min(window.devicePixelRatio||1,h.pixelRatio),Ku=()=>h.motionPixelRatio>0?Math.min(wo(),h.motionPixelRatio):wo();let hr=Ka,Fs=0;function Zu(D,q=!1,ie=!1){return!q&&D===Fs?!1:(Fs=D,v.setPixelRatio(D),v.setSize(Xe,qe,!1),Se?.setPixelRatio(D),Se?.setSize(Xe,qe),je&&(v.getDrawingBufferSize(_t),je.setSize(_t.x,_t.y,ie)),!0)}function Za(D){if(fi=0,Lp(D)){So&&(fi=requestAnimationFrame(Za));return}const q=Math.min(.05,(D-Ya)/1e3);Ya=D;let ie=_e(q);hr=ie&&Ae>=Dp||rt?0:hr+q;const de=Y.some(Ce=>Ce.movie.playing),Me=hr<Ka||de?Ku():wo(),Ke=Me>Fs&&Fs>0&&h.sharpFade>0&&!!je&&h.glow&&h.glowLite;Zu(Me,!1,Ke)&&(ie=!0,Ke&&je.startFade(h.sharpFade)),je?.fading&&(ie=!0),ie=Ye(q)||ie;for(const Ce of ae.values())ie=Ce.update(q)||ie;for(const Ce of ht.values())ie=Ce.update(q)||ie;ie=Te.update(q)||ie;for(const Ce of N.values()){const We=Ce.material.opacity,nt=Ce.userData.goal;Math.abs(We-nt)>.005?(Ce.material.opacity=We+(nt-We)*(1-Math.exp(-q*8)),ie=!0):We!==nt&&(Ce.material.opacity=nt,ie=!0)}if(k>0||!ie&&(E||Math.abs(Q.az-Yu)>1)){if(k>0||E)for(const Ce of Re)Ce.needsUpdate=!0;v.shadowMap.needsUpdate=!0,k=Math.max(0,k-1),E=!1,Yu=Q.az,ie=!0}(ie||Ns>0)&&(Ie(q),Ns=Math.max(0,Ns-1),ut&&ie&&i({...ut,...rn(ut)})),So&&(ie||Ns>0||Fs!==wo()&&!Y.some(Ce=>Ce.movie.playing))&&(fi=requestAnimationFrame(Za))}function fr(){const D=n.getBoundingClientRect();!D.width||!D.height||(Xe=D.width,qe=D.height,Zu(hr<Ka?Ku():wo(),!0),R.aspect=Xe/qe,R.setViewOffset(Xe,qe,Xt/2,-(Ct-Pt)/2,Xe,qe),R.updateProjectionMatrix(),ee(),nn(3))}const pr={lights:ae,acs:ht,zoneMeshes:N,setInsets(D,q,ie=0){Ct=D,Pt=q,Xt=ie,fr()},resize:fr,get level(){return T.id},setLevel(D){const q=S.get(D);!q||q===T||(T=q,en(),Q.focus&&ju(Q.focus)!==T.id&&(Q.focus=null),yn(Q.az),ee(),Ee(),nn(4),a(T.id))},focus(D){const q=D&&ju(D);q&&q!==T.id&&pr.setLevel(q),Q.focus=D,Q.zoom=D?1:we.zoom,D?Q.pan.set(0,0,0):Q.pan.copy(we.pan),Q.goal.az=ct(D?.kind==="ac"?Ju(ht.get(D.id).cfg):we.az,Q.goal.az),Q.goal.el=D?.kind==="ac"?30:we.el,ee(),ue(),nn()},setTimers(D){let q=!1;for(const[ie,de]of ae)q=de.setTimer(D.get(ie)||null)||q;q&&nn(2)},setPresence(D,q){Te.set(D,q),ae.get(D)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),nn(3)},setGraphics(D){const q=h.batch;if(Object.assign(h,D),("pixelRatio"in D||"motionPixelRatio"in D)&&fr(),("glow"in D||"glowLite"in D)&&h.glow&&(h.glowLite?j():it()),"glowSamples"in D&&je&&(je.dispose(),je=null),h.glowLite&&Se&&Oe(),"shadowMix"in D&&h.shadowMix!==!1&&(w.castShadow=h.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){Gt="",Ht();for(const ie of Re)ie.needsUpdate=!0}if("sunShadows"in D&&(w.castShadow=h.sunShadows),"sunDetail"in D&&(w.shadow.mapSize.setScalar(h.sunDetail),w.shadow.map?.dispose(),w.shadow.map=null),"windowLight"in D)for(const{beam:ie}of he)ie.visible=h.windowLight;return k=3,v.shadowMap.needsUpdate=!0,nn(4),"antialias"in D&&D.antialias!==v.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!q||"fastShaders"in D&&!!D.fastShaders!==g.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==g.lightCull},get graphics(){return{...h,drawnPixelRatio:v.getPixelRatio(),size:[Math.round(Xe),Math.round(qe)],fault:le}},measure(D=3){return new Promise(q=>{const ie=Q.goal.az;let de=0;const Me=performance.now(),Ke=Ce=>{de++,Q.goal.az=ie+(Ce-Me)/1e3*40,ee(),nn(2),Ce-Me<D*1e3?requestAnimationFrame(Ke):(Q.goal.az=ie,ee(),nn(3),q(Math.round(de/(Ce-Me)*1e4)/10))};requestAnimationFrame(Ke)})},bench(D=4){return new Promise(q=>{const ie=Q.goal.az;dn=[],Hi=[],v.info.autoReset=!1;const de=performance.now(),Me=(Ce,We)=>{const nt=[...Ce].sort((Et,Yt)=>Et-Yt);return nt.length?Math.round(nt[Math.min(nt.length-1,Math.floor(nt.length*We))]*10)/10:null},Ke=Ce=>{if(Q.goal.az=ie+(Ce-de)/1e3*40,ee(),nn(2),Ce-de<D*1e3){requestAnimationFrame(Ke);return}const We=dn,nt=Hi,Et=nt.slice(1).map((Yt,Ei)=>Yt-nt[Ei]);dn=null,v.info.autoReset=!0,Q.goal.az=ie,ee(),nn(3),q({fps:Math.round(nt.length/((Ce-de)/1e3)*10)/10,frameMed:Me(Et,.5),frameP90:Me(Et,.9),frameP99:Me(Et,.99),maxFps:h.maxFps||0,cpuMed:Me(We,.5),cpuP90:Me(We,.9),calls:is.calls,tris:is.tris,programs:v.info.programs?.length,lights:ot?.filter(Yt=>Yt.visible&&Ft(Yt)).length??null,fastShaders:{...eu},renderPixelRatio:Fs,graphics:pr.graphics})};requestAnimationFrame(Ke)})},setSun(D){pe=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,ke(),k=2,nn(3)},setGroups(D){for(const q of N.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();N.clear();for(const q of e.levels){const{group:ie,meshes:de}=jy(e,D,q);U.get(q.id).group.add(ie);for(const[Me,Ke]of de)Ke.userData.goal=z,Ke.material.opacity=z,N.set(`${q.id}|${Me}`,Ke)}nn(3)},showGroup(D,q){for(const[ie,de]of N)ie.endsWith(`|${D}`)&&(de.userData.goal=q?1:z);nn()},highlight(D,q){const ie=ae.get(D);return ie?(ie.cfg.level!==T.id&&pr.setLevel(ie.cfg.level),ie.highlight(q),nn(),!0):!1},resetView(){we.az=I,we.el=F,we.zoom=1,we.pan.set(0,0,0),Q.zoom=1,Q.pan.set(0,0,0),Q.goal.az=ct(Q.focus?.kind==="ac"?Ju(ht.get(Q.focus.id).cfg):I,Q.goal.az),Q.goal.el=Q.focus?.kind==="ac"?30:F,ee(),ue(),nn()},intro(){ft({instant:!0});for(const D of ae.values())D.level=0,D.write();for(const D of ht.values())D.power=0;ft({stagger:!0}),ee(),Q.az=Q.goal.az-16,Q.el=Q.goal.el+9,Q.dist=Q.goal.dist*1.28,Q.target.copy(Q.goal.target),nn(4)},setRunning(D){So=D,D?nn(4):fi&&(cancelAnimationFrame(fi),fi=0)},renderer:v,dispose({keepRenderer:D=!1}={}){Ze(),p.abort(),So=!1,fi&&cancelAnimationFrame(fi),fi=0,Oe(),Je?.dispose(),je?.dispose();for(const de of O)de.dispose();if(!D){v.dispose(),v.forceContextLoss();return}const q=new Set,ie=de=>{de&&!q.has(de)&&(q.add(de),de.dispose())};y.traverse(de=>{ie(de.geometry);for(const Me of[].concat(de.material||[]))if(!py(Me)){for(const Ke of Object.values(Me))Ke?.isTexture&&!Ke.userData.shared&&ie(Ke);ie(Me)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),y.environment?.isTexture&&ie(y.environment),y.background?.isTexture&&ie(y.background)},settle(D=6){for(let q=0;q<D;q+=.05){_e(.05),Ye(.05);for(const ie of ae.values())ie.update(.05);for(const ie of ht.values())ie.update(.05)}for(const q of Re)q.needsUpdate=!0;v.shadowMap.needsUpdate=!0,Ie(0)}},Ju=D=>I+(AM[D.wall]??0);function ju(D){return D.kind==="room"?e.rooms.find(q=>q.id===D.id)?.level:(D.kind==="ac"?ht:ae).get(D.id)?.cfg.level}return ft({instant:!0}),fr(),_e(0,!0),pr}const AM={north:-14,west:14,south:0,east:0};function _(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Xn=(n,e,t)=>Math.min(t,Math.max(e,n));function Vo({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=_("div.slider-fill"),c=_("div.slider-thumb"),f=_("div.slider-track",{vars:{"--gradient":s}},u,c),d=_(`div.slider${o?".compact":""}`,f,r?_("div.slider-scale",_("span",r[0]),_("span",r[1])):null);let h=i;const g=y=>{h=y,v(),a(h)},v=()=>{d.style.setProperty("--p",String(Xn((h-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${f.clientWidth}px`)).observe(f);const p=y=>{const R=f.getBoundingClientRect(),M=R.height,A=Xn((y.clientX-R.left-M/2)/(R.width-M),0,1),P=n+A*(e-n);return Xn(Math.round(P/t)*t,n,e)};f.addEventListener("pointerdown",y=>{f.setPointerCapture(y.pointerId),d.classList.add("dragging");const R=p(y);R!==h&&g(R)}),f.addEventListener("pointermove",y=>{if(!d.classList.contains("dragging"))return;const R=p(y);R!==h&&g(R)});const m=()=>d.classList.remove("dragging");return f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m),v(),{el:d,set(y){y!==h&&!d.classList.contains("dragging")&&(h=y,v())}}}function CM(n,e,t,{onClose:i}={}){const s=_("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(_("hr"));continue}s.append(_(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},_("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),f=s.offsetWidth,d=s.offsetHeight,h=c.top-u.top<d+16,g=Xn(c.right-u.left-f,10,u.width-f-10);s.style.left=`${g}px`,s.style.top=h?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const v=Xn((c.left+c.width/2-u.left-g)/f*100,10,90);return s.style.setProperty("--origin",`${v}% ${h?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function RM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Gl(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Vl=.12;function PM({value:n,onInput:e}){const t=_("div.pad-thumb"),i=_("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,f)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=f},r=u=>{const c=u&&RM(u);if(!c){i.classList.add("empty");return}o(c.h/360,Xn((1-c.s)/(1-Vl),0,1),Gl(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),f=Xn((u.clientX-c.left)/c.width,0,1),d=Xn((u.clientY-c.top)/c.height,0,1),h=Gl(Math.min(359.9,f*360),1-d*(1-Vl),1);o(f,d,h),e(h)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const f=Xn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=Xn((parseFloat(t.style.top)||0)/100+c[1],0,1),h=Gl(Math.min(359.9,f*360),1-d*(1-Vl),1);o(f,d,h),e(h)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=pp(s);i.appendChild(o)}),i},DM=(n,e={})=>{const i={...LM,...e};return pp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],qh={power:$b,sun:$h,sofa:rS,film:cb,moon:Ob,door:ob,ceiling:yb,pendant:Eb,spots:zh,floor:bb,table:Mb,strip:Wh,chandelier:mb,sconce:wb,track:lS,linear:Hh,cove:zb,mirror:Xb,garden:db,downlight:eb,pictureLight:pb,stepLight:fb,uplight:pS,lantern:Sb,cluster:NM,ring:_S,flood:$h,utensils:SS,pencil:Gb,wand:TS,car:$M,evCharger:lb,curtain:Bb,shutter:GM,cool:oS,heat:ub,dry:ab,fan:$l,auto:Yb,wind:AS,leaf:Cb,down:qM,back:YM,plus:Wb,minus:Hh,thermo:gS,sliders:iS,check:XM,home:vb,settings:Qb,ac:UM,folder:hb,plug:Gh,dim:fS,bright:hS,tv:yS,bed:zM,palette:kb,sparkles:Wh,close:CS,shield:eS,link:Rb,copy:ib,chat:Nb,book:VM,terminal:mS,rotate:Kb,globe:gb,laptop:Tb,clock:tb,box:Wl,download:rb,undo:MS,activity:IM,key:xb,external:kM,camera:WM,stop:dS,homeassistant:_b,phone:sS,radar:Vh,ok:QM,alert:jM,next:KM,unlink:bS,spinner:Lb,bridge:Jb,bulb:zh,list:Pb,trash:xS,fit:jb,redo:qb,map:Ib,opening:sb,furniture:OM,layers:Ab,stairs:JM,rotateCw:Zb,zoomIn:RS,zoomOut:PS,split:uS,duplicate:nb,window:FM,room:cS,switch:vS,outlet:Gh,ceilingFan:$l,speaker:aS,soundbar:BM,appliance:Wl,washer:Xh,dryer:Xh,fridge:Wl,maximize:Ub,minimize:Fb,lock:Db,presence:Vh,bike:HM,floorFan:$l,volume:wS,muted:ES,play:Vb,pause:Hb,skipBack:tS,skipFwd:nS,up:ZM};function Le(n,e=18,t=1.8){const i=DM(qh[n]||qh.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const iu="house3d:kiosk",su="house3d-kiosk",LS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,DS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function mp(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function Yh(n,e){if(!n||n.getElementById(su))return!!n;const t=document.createElement("style");return t.id=su,t.textContent=e,n.appendChild(t),!0}function Kh(n){n?.getElementById(su)?.remove()}const $u=()=>{try{return localStorage.getItem(iu)==="1"}catch{return!1}};function gp(){const{main:n,root:e}=mp(),t=Yh(n,LS),i=Yh(e,DS);return t&&i}function vp(){const{main:n,root:e}=mp();Kh(n),Kh(e)}function IS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function US(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function NS(){const n=!$u();try{n?localStorage.setItem(iu,"1"):localStorage.removeItem(iu)}catch{}return n?(IS(),{on:n,ok:gp()}):(vp(),US(),{on:n,ok:!0})}function FS(){if($u()){let n=0;const e=setInterval(()=>{(gp()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",vp)}const ln=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),Xl="house3d_auto_",OS=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],ql=n=>String(Math.abs(n)).padStart(2,"0"),rr=n=>JSON.parse(JSON.stringify(n??null)),Jt=n=>n==null?[]:Array.isArray(n)?n:[n],Ki=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let Mi=null,ia=null;function ou(){return Mi?Promise.resolve(Mi):ia||(ia=(async()=>{const n=cn(),e=v=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(y=>{m||(m=!0,p(y))},{type:v}).then(y=>setTimeout(()=>y(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),t=async v=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:v}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=v=>l[`component.${v}.title`]||Ki(v),c={...o,...r,...a},f=(v,p,m)=>{const[y,R]=p.split(".");return c[`component.${y}.${v}.${R}.${m}`]},d=Object.entries(i).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("triggers",v,"name")||Ki(v.split(".")[1]),desc:f("triggers",v,"description")||"",def:p,field:m=>f("triggers",v,`fields.${m}.name`)||Ki(m)})),h=Object.entries(s).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("conditions",v,"name")||Ki(v.split(".")[1]),desc:f("conditions",v,"description")||"",def:p,field:m=>f("conditions",v,`fields.${m}.name`)||Ki(m)})),g=[];for(const[v,p]of Object.entries(n.services))for(const[m,y]of Object.entries(p)){const R=`${v}.${m}`;g.push({key:R,kind:"service",group:u(v),name:f("services",R,"name")||y.name||Ki(m),desc:f("services",R,"description")||y.description||"",def:y,field:M=>f("services",R,`fields.${M}.name`)||y.fields?.[M]?.name||Ki(M)})}return Mi={triggers:d,conditions:h,actions:g,domainName:u},Mi})(),ia)}function Xu(){const n=cn(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const Ra=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function _p(n){const e=Jt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Jt(i.domain).includes(t.domain))&&(!i.device_class||Jt(i.device_class).includes(t.dc))):()=>!0}function cr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Xu().filter(i);let r=t?Jt(n):n||null;const a=_("input.rt-input",{type:"search",placeholder:s}),l=_("div.au-menu"),u=_("div.au-chips"),c=()=>{ln(u,...(t?r:r?[r]:[]).map(d=>_("span.au-chip",Ra(o.find(h=>h.id===d))||d,_("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(h=>h!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},f=()=>{const d=a.value.trim().toLowerCase(),h=(d?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);ln(l,...h.map(g=>_("button.au-opt",{onmousedown:v=>v.preventDefault(),onclick:()=>{r=t?[...new Set([...r,g.id])]:g.id,a.value="",ln(l),c(),e(r)}},_("b",g.name),_("small",g.area||g.domain))))};return a.addEventListener("input",f),a.addEventListener("focus",f),a.addEventListener("blur",()=>setTimeout(()=>ln(l),150)),c(),_("div.au-picker",u,a,l)}const On=(n,e,t)=>{const i=_("div.disp-seg"),s=()=>ln(i,...n.map(([o,r])=>_(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},es=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>_("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),Ss=(n,e,t="",i=!1)=>i?_("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):_("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function Pa(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const kS=n=>`${n<0?"-":""}${ql(Math.floor(Math.abs(n)/3600))}:${ql(Math.floor(Math.abs(n)%3600/60))}:${ql(Math.abs(n)%60)}`;function Ko(n,e,{signed:t=!1}={}){const i=Pa(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(kS((s?-1:1)*(r.h*3600+r.m*60+r.s)));return _("div.au-line",t?On([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,es(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),_("span","h"),es(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),_("span","min"),es(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),_("span","s"))}function ar(n,e,t=3){const i=_("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function La(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return _("div.au-line",es(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?_("span",o.unit_of_measurement):null);case"boolean":return On([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return Ss(e(),t,"",!!o.multiline);case"time":return _("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return _("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return _("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Ko(e(),t,{signed:o.mode==="offset"});case"select":{const r=Jt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Ki(a)]);if(o.multiple){const a=()=>Jt(e()),l=_("div.disp-seg"),u=()=>ln(l,...r.map(([c,f])=>_(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(h=>h!==c):[...d,c]),u()}},f)));return u(),l}return r.length<=8?On(r,e,t):_("select.rt-input",{onchange:a=>t(a.target.value||void 0)},_("option",{value:""},"—"),r.map(([a,l])=>_("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?On([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):On([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return cr(e(),t,{multi:!!o.multiple,filter:_p(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Jt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return _("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return _("div.au-line",es(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),_("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Jt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),_("div.au-line",On([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),es(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?On(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):_("span",r[0]||""))}case"constant":return _("span.au-note",String(o.label||o.value));default:return ar(e(),t)}}function BS(n,e,t){const i=_("div.au-fields"),s=[],o=(r,a)=>_("div.au-field",_("label",t(r),a.required?null:_("small"," optional")),La(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=rr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=_("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=_("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Le("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const xp=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],yp=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Mp=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],zS={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function HS(n,e){const t=n==="trigger"?Mi.triggers:n==="condition"?Mi.conditions:Mi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?xp:n==="condition"?yp:Mp).map(p=>({...p,group:i,kind:"classic"})),...t],r=zS[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const u=_("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=_("div.au-groups"),f=_("div.au-cat");let d=null;const h=p=>{d.remove(),e(p)},g=p=>_("button.au-cat-item",{onclick:()=>h(p)},_("b",p.name),_("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),v=()=>{const p=u.value.trim().toLowerCase();ln(c,_(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,v()}},"Popular"),a.map(y=>_(`button.pill${l===y?".on":""}`,{onclick:()=>{l=y,u.value="",v()}},y)));const m=p?o.filter(y=>`${y.name} ${y.desc} ${y.group} ${y.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(y=>y.group===l):r;ln(f,m.length?m.map(g):_("div.au-note","Nothing found"))};u.addEventListener("input",v),d=_("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},_("div.au-dialog",_("div.au-dialog-head",_("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),_("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Le("close",15))),u,c,f)),v(),document.body.append(d),u.focus()}function GS(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=rr(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function VS(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=Mi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:Mp.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?Mi.triggers:Mi.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Jt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?xp:yp).find(o=>o.key===t)?.name||Ki(t),sub:"Classic",classic:t}}const sa=new WeakSet,WS=n=>{const e=Jt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=cn()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function _i(n,e){const t=_("div.au-steps"),i=(o,r)=>{const a=VS(n,o),l=o.enabled===!1,u=sa.has(o),c=WS(o),f=()=>{u?sa.delete(o):sa.add(o),s()};return _(`div.au-step${l?".off":""}${u?".folded":""}`,_("div.au-step-head",_("button.au-fold",{title:u?"Open":"Fold",onclick:f},Le(u?"down":"up",13)),_("div.au-step-title",{onclick:f},_("b",a.title),_("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),_("div.au-step-tools",r>0?_("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},Le("up",13)):null,_("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Le(l?"ok":"power",13)),_("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,rr(o)),s()}},Le("duplicate",13)),_("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Le("close",13)))),u?null:bp(n,o,a))};function s(){ln(t,e.map(i),_("button.pill.au-add",{onclick:async()=>{await ou(),HS(n,o=>{e.forEach(a=>sa.add(a));const r=GS(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Le("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function $S(n,e){return n.target||={entity_id:[]},_("div.au-field",_("label","Devices"),cr(Jt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:_p(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const Da=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function bp(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return _("div.au-fields",t.it.def.target?$S(e,t.it.def.target):null,BS(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return _("div.au-field",_("label","At"),La({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return _("div.au-line",_("span","Every"),On([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return _("div.au-fields",_("div.au-field",_("label","Devices"),cr(Jt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),_("div.au-line",_("span","From"),Ss(e.from,i=>{i?e.from=i:delete e.from},"any"),_("span","To"),Ss(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),_("div.au-field",_("label","For at least"),Ko(e.for,i=>{Pa(i)?e.for=i:delete e.for})));case"numeric_state":return Sp(e);case"conversation":return _("div.au-field",_("label","Sentences (one per line)"),Ss(Jt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return On([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return _("div.au-field",_("label","Template"),Ss(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return ar(e,i=>Da(e,i),4)}if(n==="condition"||t.block==="condition")return XS(e);switch(t.block){case"delay":return _("div.au-field",_("label","Wait for"),Ko(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return _("div.au-fields",_("div.au-sub","Until"),_i("trigger",e.wait_for_trigger=Jt(e.wait_for_trigger)),_("div.au-field",_("label","Give up after"),Ko(e.timeout,i=>{Pa(i)?e.timeout=i:delete e.timeout})),_("div.au-field",_("label","If it gives up"),On([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return _("div.au-fields",_("div.au-sub","If"),_i("condition",e.if=Jt(e.if)),_("div.au-sub","Then"),_i("action",e.then=Jt(e.then)),_("div.au-sub","Else (optional)"),_i("action",e.else=Jt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=_("div"),r=()=>ln(o,s()==="count"?_("div.au-line",_("span","Times"),es(i.count,a=>{i.count=a||1},{min:1,width:70})):_i("condition",i[s()]=Jt(i[s()])));return r(),_("div.au-fields",On([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,_("div.au-sub","Do"),_i("action",i.sequence=Jt(i.sequence)))}case"parallel":return _i("action",e.parallel=Jt(e.parallel));case"stop":return _("div.au-field",_("label","Reason (optional)"),Ss(e.stop,i=>{e.stop=i}));default:return ar(e,i=>Da(e,i),4)}}function Sp(n){return _("div.au-fields",_("div.au-field",_("label","Sensor"),cr(Jt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),_("div.au-line",_("span","Above"),es(n.above,e=>{e===void 0?delete n.above:n.above=e}),_("span","Below"),es(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function XS(n){const e=n.condition;if(e==="state"&&Jt(n.entity_id)[0]==="sun.sun")return _("div.au-note","After sunset and before sunrise.");if(e==="state")return _("div.au-fields",_("div.au-field",_("label","Devices"),cr(Jt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),_("div.au-field",_("label","Is"),On([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),_("div.au-field",_("label","For at least"),Ko(n.for,i=>{Pa(i)?n.for=i:delete n.for})));if(e==="numeric_state")return Sp(n);if(e==="time"){const i=()=>Jt(n.weekday),s=_("div.disp-seg"),o=()=>ln(s,...OS.map(([r,a])=>_(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),_("div.au-fields",_("div.au-line",_("span","After"),La({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),_("span","Before"),La({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),_("div.au-field",_("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return _i("condition",n.conditions=Jt(n.conditions));if(e==="template")return _("div.au-field",_("label","Template"),Ss(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return _("div.au-line",_("span","After"),On([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),_("span","Before"),On([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=Mi.conditions.find(i=>i.key===e);return t?bp("condition",n,{it:t}):ar(n,i=>Da(n,i),4)}function qS(){const n=Xu(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(cn()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${Ra(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ra(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const wp=()=>Object.keys(cn()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function YS(n){const e=cn(),t=wp();if(!t)throw new Error("no-ai");const i=Xu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ra(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function KS(n,e){const t=cn();if(!t?.callApi||!t.user?.is_admin){ln(n,_("div.sheet-note","Automations need Home Assistant and an admin user."));return}ou();function i(){ln(e.headSlot);const o=Object.values(t.states).filter(h=>h.entity_id.startsWith("automation.")),r=o.filter(h=>String(h.attributes.id||"").startsWith(Xl)),a=o.filter(h=>!String(h.attributes.id||"").startsWith(Xl)),l=_("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=_("button.pill.primary",{onclick:()=>f()},Le("sparkles",14),"Make it"),c=_("div.au-ai-note");async function f(){const h=l.value.trim();if(!h){e.toast("Write your idea first");return}if(!wp()){ln(c,Le("alert",14),_("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,ln(c,Le("spinner",14),_("span","Thinking…"));try{const g=await YS(h);ln(c),e.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){ln(c,Le("alert",14),_("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(h,g)=>{const v=h.state==="on",p=h.attributes.id;return _("div.rt-row",_("span.rt-ic",Le("wand",17)),_("div.rt-txt",_("b",h.attributes.friendly_name),_("small",v?h.attributes.last_triggered?`Last ran ${new Date(h.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),_("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:h.entity_id}),e.toast("Running")}},Le("play",15)),_(`button.round${v?".on":""}`,{title:v?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",v?"turn_off":"turn_on",{entity_id:h.entity_id}),setTimeout(i,400)}},Le("power",15)),p?_("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},Le("pencil",15)):null,g?_("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${h.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},Le("trash",15)):null)};ln(n,_("div.au-ai",l,_("div.au-ai-row",u,_("button.pill",{onclick:()=>s(null,null)},Le("plus",14),"Build step by step"))),c,_("div.field-label",_("span","Ideas")),_("div.au-ideas",qS().map(h=>_("button.au-idea-btn",{onclick:()=>s(rr(h.cfg),null)},Le("wand",14),h.title))),_("div.field-label",_("span",`Made here (${r.length})`)),r.length?_("div.rt-list",r.map(h=>d(h,!0))):_("div.sheet-note","None yet."),a.length?_("div.field-label",_("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?_("div.rt-list",a.map(h=>d(h,!1))):null)}async function s(o,r){ln(n,_("div.au-note",Le("spinner",14)," Loading Home Assistant’s triggers and actions…")),await ou();const a=o?rr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Jt(a.triggers??a.trigger),delete a.trigger,a.conditions=Jt(a.conditions??a.condition),delete a.condition,a.actions=Jt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:h=>{a.alias=h.target.value}}),u=_("div.au-editor");let c=!1;const f=()=>{if(c){ln(u,ar(a,R=>Da(a,R),18),_("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const h=_("div.field-label.au-sec",_("span","1 · When")),g=_("div.field-label.au-sec",_("span","2 · And if (optional)")),v=_("div.field-label.au-sec",_("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),m=_("div.au-jump"),y=()=>ln(m,_("button.pill",{onclick:()=>p(h)},"When"),_("button.pill",{onclick:()=>p(g)},"And if"),_("button.pill",{onclick:()=>p(v)},"Then do"));y(),u.addEventListener("au-changed",y),ln(u,m,h,_i("trigger",a.triggers),g,_i("condition",a.conditions),v,_i("action",a.actions),_("div.field-label",_("span","If it starts again while still running")),On([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const h=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>h?.[p]&&!h[p].valid);if(g){e.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${h[g].error}`);return}const v=r||`${Xl}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${v}`,{...a,id:v,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}ln(n,_("div.field-label",_("span","Name")),l,_("div.au-line.au-view",_("span","View"),On([[!1,"Simple"],[!0,"JSON"]],()=>c,h=>{c=h,f()})),u,_("div.rt-actions",_("button.pill",{onclick:()=>i()},"Cancel"),_("button.pill.primary",{onclick:d},Le("check",15),"Save"))),ln(e.headSlot,_("button.pill.primary.rt-save-top",{onclick:d},Le("check",15),"Save")),f(),requestAnimationFrame(()=>{const h=n.closest(".sheet")?.querySelector(".rt-sticky");h&&u.style.setProperty("--au-jump-top",`${h.offsetHeight}px`)})}i()}const Yl=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),ZS=["sun","moon","bed","sofa","film","utensils","door","sparkles"],ru=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],JS=[-60,-30,-15,0,15,30,60],jS=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Ep(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":ru.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function QS(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&ri(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function e2(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function Zh(n,e,{remove:t=!1}={}){const i=cn();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=QS(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=e2(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Ep(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function Jh(){return structuredClone(await pf()||await fu())}function t2(n,e,t,{tab:i="scenes"}={}){const s=_("div.rt-body"),o=_("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=_("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=_("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,M])=>_(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),f()}},M))),f=()=>l==="autos"?KS(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],h=n.lights.filter(R=>!R.dumb&&!(R.plate&&!ri(R))),g=new Map(n.rooms.map(R=>[R.id,R.name])),v=new Map;for(const R of h)v.has(R.room)||v.set(R.room,[]),v.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;Yl(s,_("button.pill.primary.rt-new",{onclick:()=>{m(null)}},Le("plus",15),"New scene"),R.length?_("div.rt-list",R.map(M=>_("div.rt-row",_("span.rt-ic",Le(M.icon,18)),_("div.rt-txt",_("b",M.name),_("small",M.routine?Ep(M.routine.when):"Button only")),_("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(M.id),t.toast(`${M.name} on`)}},Le("play",15)),_("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},Le("pencil",15)),_("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>y(M)},Le("trash",15))))):null,_("div.sheet-note",Le("sparkles",16),_("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(R){const M=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},A=M.routine.when;A.days||=ru.map(([U])=>U),A.at||="22:30",A.offset??=0;const P=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:U=>{M.name=U.target.value}}),B=_("div.disp-seg"),b=()=>B.replaceChildren(...ZS.map(U=>_(`button.pill.rt-icon${M.icon===U?".on":""}`,{onclick:()=>{M.icon=U,b()}},Le(U,16)))),x=_("div.rt-devices"),S=()=>x.replaceChildren(...[...v].map(([U,N])=>_("div.rt-room",_("div.rt-room-head",_("b",g.get(U)||U),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!1};S()}},"All off"),_("button.pill",{onclick:()=>{for(const $ of N)delete M.lights[$.id];S()}},"Not in scene")),N.map($=>{const z=M.lights[$.id],oe=z?z.on?"on":"off":"skip",ae=Re=>{Re==="skip"?delete M.lights[$.id]:Re==="off"?M.lights[$.id]={on:!1}:M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},S()},Te=oe==="on"&&$.capabilities.includes("brightness")?Vo({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Re=>{M.lights[$.id].brightness=Re/100}}).el:null;return _(`div.rt-dev${oe!=="skip"?".picked":""}`,{"data-id":$.id},_("div.rt-dev-top",_("span.rt-dev-ic",Le($.type,15)),_("span.rt-dev-name",$.name,ri($)?null:_("small"," · not linked")),_("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Re,$e])=>_(`button.pill${oe===Re?".on":""}`,{onclick:()=>ae(Re)},$e)))),Te)})))),T=_("div.disp-seg"),I=_("div.rt-when"),F=()=>{T.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([N,$])=>_(`button.pill${A.kind===N?".on":""}`,{onclick:()=>{A.kind=N,F()}},$)));const U=_("div.disp-seg",ru.map(([N,$])=>_(`button.pill${A.days.includes(N)?".on":""}`,{onclick:()=>{A.days=A.days.includes(N)?A.days.filter(z=>z!==N):[...A.days,N],A.days.length||(A.days=[N]),F()}},$)));Yl(I,A.kind==="time"?_("input.rt-input.rt-time",{type:"time",value:A.at,oninput:N=>{A.at=N.target.value||"22:30"}}):null,A.kind==="sunset"||A.kind==="sunrise"?_("div.disp-seg",JS.map(N=>_(`button.pill${A.offset===N?".on":""}`,{onclick:()=>{A.offset=N,F()}},N===0?"On time":`${N>0?"+":"−"}${Math.abs(N)} min`))):null,A.kind!=="none"?_("div.field-label",_("span","Days")):null,A.kind!=="none"?U:null)},O=new Set(h.map(U=>U.id)),L=e.on(U=>{if(!x.isConnected){L();return}if(U.type!=="light"||!O.has(U.id))return;const N=h.find(oe=>oe.id===U.id),$=e.state.lights[U.id];M.lights[U.id]=$.on?{on:!0,...N.capabilities.includes("brightness")&&$.brightness!=null?{brightness:$.brightness}:{}}:{on:!1},S();const z=x.querySelector(`[data-id="${CSS.escape(U.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),k=_("button.pill.primary",{onclick:()=>E()},Le("check",15),"Save");async function E(){if(!M.name.trim()){t.toast("Give the scene a name"),P.focus();return}if(!Object.keys(M.lights).length){t.toast("Pick at least one light (On or Off)");return}k.disabled=!0;try{const U=await Jh();U.scenes||=[],M.name=M.name.trim(),M.id||=`${jS(M.name)}_${Math.random().toString(36).slice(2,6)}`;const N={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...A}}};A.kind==="none"&&(N.routine.when={kind:"none"});const $=U.scenes.findIndex(oe=>oe.id===M.id);$>=0?U.scenes[$]={...U.scenes[$],...N}:U.scenes.push(N);const z=await Zh(N,e);await rc(U),t.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){k.disabled=!1,t.toast(`Could not save: ${U?.message||U}`)}}Yl(s,_("div.field-label",_("span","Name")),P,_("div.field-label",_("span","Icon")),B,_("div.field-label",_("span","Lights")),_("div.rt-tip",Le("sparkles",14),_("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),_("div.disp-seg",_("button.pill",{onclick:()=>{M.lights={};for(const U of h){const N=e.state.lights[U.id];N?.on&&(M.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}})}S(),t.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),_("button.pill",{onclick:()=>{for(const U of h)M.lights[U.id]={on:!1};S()}},"Everything off"),_("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),x,_("div.field-label",_("span","When")),T,I,_("div.rt-actions",_("button.pill",{onclick:()=>p()},"Cancel"),k)),r.replaceChildren(_("button.pill.primary.rt-save-top",{onclick:()=>E()},Le("check",15),"Save")),b(),S(),F(),P.focus()}async function y(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Jh();M.scenes=(M.scenes||[]).filter(A=>A.id!==R.id),await Zh(R,e,{remove:!0}),await rc(M),t.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){t.toast(`Could not delete: ${M?.message||M}`)}}return c(),f(),{nodes:d,update(){}}}const Kl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},n2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},i2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},jh=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],s2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Qh="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",o2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Zl=new et("#17274f"),bs=new et,Jl=n=>`#${n.getHexString()}`;function jl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function r2(n,e){const t=Xn((n-e.min)/(e.max-e.min),0,1);return bs.set("#1c4fc0").lerp(new et("#8a3d12"),t).clone()}function a2(n,e,t,{onFocus:i,onMenu:s}){const{state:o}=t,r={room:"all",sheet:null,level:e.levels[0].id};let a=null;const l=new Map(e.rooms.map(G=>[G.id,G.name])),u=e.lights.filter(G=>!G.plate&&!G.dumb&&!G.device);let c=new Map,f=new Map;const d=[];function h(G,le){const ge=G.members.filter(De=>t.lightCfg.get(De)?.critical);if(!ge.length){p.toggle(G,le);return}for(const De of G.members)ge.includes(De)||t.setLight(De,{on:le});oe(`${G.name}: left ${ge.map(De=>t.lightCfg.get(De).name).join(", ")} as it is (critical)`)}let g=0;const v=G=>(G?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const y=new Map(e.rooms.map(G=>[G.id,G.level])),R=e.levels.length>1,M=_("canvas",{tabindex:-1}),A=_("div.tooltip"),P=_("div.home-sub"),B=_("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:un},Le("power",21,2.2)),b=_("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(b)},Le("settings",17)),x=_("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(x,"scan")},Le("camera",17)),S=_("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(S,"kiosk")},Le($u()?"minimize":"maximize",17)),T=_("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Se({kind:"routines",tab:"autos"})},Le("wand",17)),I=_("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(I,"layout")},Le("split",17)),F=_("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(F,"agent")},Le("sparkles",13,2.2),_("span","AI")),O=_("div.scenes"),L=_("div.groups");L.style.display="none";const k=_("div.rooms"),E=_("span.title"),U=_("div.grid"),N=_("section.panel",O,L,k,_("div.list-head",E,_("button.pill",{onclick:()=>Z(!0)},"All on"),_("button.pill",{onclick:()=>Z(!1)},"All off")),_("div.devices",U));e.hideRoomList&&N.classList.add("no-list");const $=_("section.sheet.hidden");$.inert=!0;const z=_("div.panel-toast");function oe(G,le=null){z.replaceChildren(...le?[_("span.toast-ai",Le("sparkles",13,2.2),le),_("span",G)]:[G]),z.classList.toggle("ai",!!le),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const ae=_("div.confirm.hidden"),Te=_("div.ring.hidden"),Re=new Map,$e=_("div.floors",{role:"group","aria-label":"Floors",hidden:!R},e.levels.map(G=>{const le=_("span.count.zero","0"),ge=_("button.floor",{"aria-label":G.name,onclick:()=>{yn(G.id)}},_("span",G.name),le);return Re.set(G.id,{b:ge,count:le}),ge})),Y=_("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},Le("fit",15,2)),J=_("div.card-clip",_("div.stage",M,$e,Y),_("div.tint"),_("header.top",_("div.home",_("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Ht()},Le("home",17)),_("div",_("div.home-name",e.name),P)),F,S,I,x,T,b,B),_("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),A,N,$,z,ae,Te),ye=_("div.card.booting",_("div.notch"),J);n.replaceChildren(ye);const Qe=new Map;for(const G of e.scenes){const le=_("button.scene",{onclick:()=>{t.applyScene(G.id)}},Le(G.icon,19),G.name);Qe.set(G.id,le),O.append(le)}O.append(_("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Se({kind:"routines"})}},Le("plus",19),"New"));const Ne="house3d:room",Mt=120*1e3,Wt=()=>{try{return localStorage.getItem(Ne)||null}catch{return null}},vt=G=>{try{G?localStorage.setItem(Ne,G):localStorage.removeItem(Ne)}catch{}};let Rt=Date.now();for(const G of["pointerdown","keydown","wheel"])n.addEventListener(G,()=>{Rt=Date.now()},{capture:!0,passive:!0});function Ht(){r.sheet&&Oe(),r.room!=="all"&&en("all"),a?.resetView()}function ht(){const G=Wt();G&&Ut.has(G)&&r.room!==G&&en(G)}setInterval(()=>{!r.sheet&&Wt()&&Date.now()-Rt>Mt&&ht()},15e3);const Ut=new Map;for(const G of[{id:"all",name:"All"},...e.rooms.filter(le=>!le.hidden&&le.active!==!1)]){const le=_("span.count.zero","0"),ge=_("button.room",{onclick:()=>{en(G.id)}},G.name,le);Ut.set(G.id,{b:ge,count:le}),k.append(ge)}function en(G){G!=="all"&&!Ut.has(G)||(r.room===G&&(G="all"),r.room=G,ke(),Yn(),Ut.get(G).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(G==="all"?null:{kind:"room",id:G}))}function yn(G){r.room!=="all"&&y.get(r.room)!==G&&(r.room="all",ke()),a?.setLevel(G),$t(G)}function $t(G){r.level!==G&&(r.level=G,R&&r.room==="all"&&ke(),Yn())}function Nt(G){return r.room==="all"||G.room===r.room}function Z(G){if(r.room==="all"){t.setAllLights(G);return}for(const le of u)le.room===r.room&&!le.critical&&t.setLight(le.id,{on:G})}function un(){if(Object.values(o.lights).some(le=>le.on)||Object.values(o.acs).some(le=>le.on)){t.setAllLights(!1);for(const le of Object.keys(o.acs))t.acCfg.get(le).critical||t.setAC(le,{on:!1})}else t.setAllLights(!0)}const At=new Map;function V(G){const le=G.capabilities.includes("brightness"),ge=()=>G.capabilities.length>0||v(G)||c.has(G.id),De=_("div.tile-sub"),Ie=Zn?null:_("button.tile-more",{"aria-label":`${G.name} settings`,onclick:we=>{we.stopPropagation(),Se({kind:"light",id:G.id})}},Le("sliders",15)),Ue=_(`div.tile${le?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":G.name},_("div.bubble",Le(G.plate||G.device||G.capabilities.length?G.type:"plug",19)),_("div.tile-text",_("div.tile-name",G.name),De),G.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Le("lock",14,2.2)):null,Ie,_("div.tile-level"));let Ae=null;Ue.addEventListener("pointerdown",we=>{if(we.target.closest(".tile-more")||we.button!==0)return;Ue.setPointerCapture(we.pointerId);const ct=o.lights[G.id];Ae={x:we.clientX,y:we.clientY,start:ct.on?ct.brightness:0,moved:!1,step:null},Ue.classList.add("pressed"),Zn&&ge()&&(Ae.hold=setTimeout(()=>{!Ae||Ae.moved||(Ae=null,Ue.classList.remove("pressed"),Se({kind:"light",id:G.id}))},420))}),Ue.addEventListener("pointermove",we=>{if(!Ae)return;const ct=we.clientX-Ae.x;if(Math.hypot(ct,we.clientY-Ae.y)>8&&clearTimeout(Ae.hold),!Ae.moved&&le&&Math.abs(ct)>6&&Math.abs(ct)>Math.abs(we.clientY-Ae.y)&&(Ae.moved=!0,Ue.classList.add("dragging")),Ae.moved){const Xe=Xn(Ae.start+ct/Ue.clientWidth,0,1),qe=Math.round(Xe*20);qe!==Ae.step&&(Ae.step,Ae.step=qe),t.setLight(G.id,Xe<.04?{on:!1}:{on:!0,brightness:Xe})}});const Q=we=>{if(!Ae)return;const ct=!Ae.moved&&we.type==="pointerup";clearTimeout(Ae.hold),Ae=null,Ue.classList.remove("pressed","dragging"),ct&&Pe(G.id)};return Ue.addEventListener("pointerup",Q),Ue.addEventListener("pointercancel",Q),Ue.addEventListener("keydown",we=>{(we.key===" "||we.key==="Enter")&&(we.preventDefault(),Pe(G.id))}),{el:Ue,cfg:G,kind:"light",update(){const we=o.lights[G.id];Ue.classList.toggle("on",we.on),Ue.style.setProperty("--c",Jl(ma(we,bs))),Ue.style.setProperty("--level",we.on?String(we.brightness):"0");const ct=f.get(G.id),Xe=ct?`${jl(G,we)} · off in ${np(ct.left)}`:jl(G,we);De.textContent=r.room==="all"&&!Zn?`${Xe} · ${l.get(G.room)}`:Xe,Ue.classList.toggle("timing",!!ct),Ie&&(Ie.hidden=!ge())}}}function w(G){const le=_("div.tile-sub"),ge=_("div.value"),De=_("div.bubble"),Ie=Q=>we=>{we.stopPropagation();const ct=o.acs[G.id];t.setAC(G.id,{on:!0,target:ct.target+Q})},Ue=_("div.tile.ac",{role:"button",tabindex:0,"aria-label":G.name,onclick:()=>Se({kind:"ac",id:G.id})},De,_("div.tile-text",_("div.tile-name",G.name),le),G.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Le("lock",14,2.2)):null,_("div.stepper",_("button",{"aria-label":"Cooler",onclick:Ie(-1)},Le("minus",15,2.2)),ge,_("button",{"aria-label":"Warmer",onclick:Ie(1)},Le("plus",15,2.2))),_("button.mini-power",{"aria-label":`${G.name} power`,onclick:Q=>{Q.stopPropagation();const we=!o.acs[G.id].on;pe(G,we,()=>{t.setAC(G.id,{on:we})})}},Le("power",16,2.2)));Ue.addEventListener("keydown",Q=>{Q.key==="Enter"&&Se({kind:"ac",id:G.id})});let Ae=null;return{el:Ue,cfg:G,kind:"ac",update(){const Q=o.acs[G.id];Ue.classList.toggle("on",Q.on),Ue.classList.toggle("idle",Q.on&&Q.idle),Ue.style.setProperty("--c",$n[Q.mode]),Ae!==Q.mode&&(De.replaceChildren(Le(G.type==="thermostat"?"thermo":Q.mode,19)),Ae=Q.mode),ge.textContent=`${Q.target}°`,le.textContent=`${Q.on?Q.idle?"Idle":Kl[Q.mode]:"Off"} · Room ${Q.roomTemp.toFixed(Zn?0:1)}°`}}}for(const G of e.acs)At.set(G.id,w(G));const se=new Set(e.lights.filter(G=>ri(G)).map(G=>G.id)),ce=new Set(e.lights.filter(G=>G.plate).map(G=>G.id)),he=G=>G.plate?se.has(G.id):G.dumb?se.has(G.poweredBy)&&ce.has(G.poweredBy):!0;for(const G of e.lights)he(G)&&At.set(G.id,V(G));function Pe(G){const le=t.lightCfg.get(G);pe(le,!o.lights[G].on,()=>{a?.lights.get(G)?.bump(),t.toggleLight(G)})}const Fe=G=>["tv","soundbar"].includes(G?.type)||(G?.link?.id||"").startsWith("media_player."),fe=(G,le)=>G?.confirm===!0||Fe(G)&&G?.confirm!==!1||!le&&G?.confirmOff===!0;function pe(G,le,ge){if(!fe(G,le)){ge();return}const De=()=>{ae.classList.add("hidden"),ae.replaceChildren()};ae.replaceChildren(_("div.confirm-box",_("div.confirm-title",`Turn ${G.name} ${le?"on":"off"}?`),_("div.confirm-actions",_("button.pill",{onclick:De},"Cancel"),_("button.pill.primary",{onclick:()=>{De(),ge()}},le?"Turn on":"Turn off")))),ae.classList.remove("hidden"),ae.onclick=Ie=>{Ie.target===ae&&De()}}function ke(){const G=[];let le=0;const ge=Ie=>{Ie.el.style.setProperty("--i",le++),G.push(Ie.el)},De=[...e.levels].sort((Ie,Ue)=>(Ue.id===r.level)-(Ie.id===r.level));for(const Ie of De){const Ue=G.length;for(const Ae of e.rooms){if(Ae.level!==Ie.id||r.room!=="all"&&Ae.id!==r.room)continue;const Q=[...At.values()].filter(we=>we.cfg.room===Ae.id);Q.length&&(r.room==="all"&&G.push(_("div.group-label",Ae.name)),Q.filter(we=>we.kind==="ac").forEach(ge),Q.filter(we=>we.kind==="light").forEach(ge))}R&&r.room==="all"&&G.length>Ue&&G.splice(Ue,0,_("div.level-label",Ie.name))}G.length?Zn&&e.lights.some(Ie=>Ie.capabilities.length&&Nt(Ie))&&G.push(_("div.grid-hint","Touch and hold a light for brightness and colour")):G.push(_("div.group-label","No devices in this room yet")),U.replaceChildren(...G),U.parentElement.scrollTop=0}let Je=null;function Se(G){r.sheet=G,G.kind==="group"&&p?.show(m.get(G.id),!0),Je=G.kind==="routines"?t2(e,t,{sheetHead:it,toast:oe,close:Oe},{tab:G.tab||"scenes"}):G.kind==="display"?j():G.kind==="ac"?_t(G.id):G.kind==="group"?Ft(G.id):v(t.lightCfg.get(G.id))?Gt(G.id):dn(G.id),clearInterval(g),Je.live&&(g=setInterval(()=>Je?.update(),1e3)),$.replaceChildren(...Je.nodes),N.classList.add("hidden"),$.classList.remove("hidden"),N.inert=!0,$.inert=!1,ye.classList.add("detail"),Hi(),G.kind!=="display"&&G.kind!=="routines"&&i(G.kind==="ac"?G:{kind:"room",id:t.lightCfg.get(G.kind==="group"?m.get(G.id).members[0]:G.id).room}),Yn()}function Oe(){return r.sheet?(clearInterval(g),r.sheet.kind==="group"&&p?.show(m.get(r.sheet.id),!1),r.sheet=null,Je=null,$.classList.add("hidden"),N.classList.remove("hidden"),N.inert=!1,$.inert=!0,ye.classList.remove("detail"),i(r.room==="all"?null:{kind:"room",id:r.room}),Yn(),!0):!1}function it(G,le,ge){return _("div.sheet-head",_("button.round",{"aria-label":"Back",onclick:Oe},Le("back",19,2.2)),_("div.sheet-title",_("div.sheet-name",G),le),ge)}function je(G){const le=_("span.num"),ge=_("div.big",le,_("small",G));let De=null;return{el:ge,set(Ie,Ue){ge.classList.toggle("off",Ue),Ie!==De&&(De!==null&&(le.classList.remove("tick-up","tick-down"),le.offsetWidth,le.classList.add(Ie>De?"tick-up":"tick-down")),le.textContent=Ie,De=Ie)}}}function _t(G){const le=t.acCfg.get(G),ge=()=>o.acs[G],De=W=>t.setAC(G,W),Ie=t.acCfg.get(G),Ue=_("div.sheet-sub"),Ae=_("button.round.power",{"aria-label":"Power",onclick:()=>{const W=!ge().on;pe(Ie,W,()=>{De({on:W})})}},Le("power",21,2.2)),Q=je("°C"),we=_("button.toggle-chip",{onclick:()=>{De({eco:!ge().eco})}},Le("leaf",17),"Eco Mode",_("span.switch")),ct=Vo({min:le.min,max:le.max,value:ge().target,gradient:s2,labels:[`${le.min}°`,`${le.max}°`],onInput:W=>De({on:!0,target:W})}),Xe=()=>t.acFeatures(G),qe=(W,re,ne,ee,ve)=>{const be=_("div.option-value");let ue=_("span");const Ee=_("button.option",{onclick:()=>{Ee.classList.add("open"),CM(J,Ee,ee().map(Ye=>({label:ne[Ye],selected:ge()[W]===Ye,icon:ge()[W]===Ye?Le("check",16,2.4):null,action:()=>{De(W==="mode"?{on:!0,mode:Ye}:{[W]:Ye})}})),{onClose:()=>Ee.classList.remove("open")})}},ue,_("span.corner",Le("down",15,2.2)),_("div.option-label",re),be);let _e=null;return{el:Ee,update(){be.textContent=ne[ge()[W]];const Ye=ve||ge().mode;if(_e!==Ye){const ft=Le(Ye,24,1.6);ue.replaceWith(ft),ue=ft,_e=Ye}}}},Ct=qe("mode","Mode",Kl,()=>Xe().modes,null),Pt=qe("fan",Zn?"Fan":"Fan speed",n2,()=>Xe().fans,"fan"),Xt=qe("swing","Airflow",i2,()=>p0,"wind"),Bt=_("div.option-value"),tn=_("button.option",{onclick:()=>{De({sleep:!ge().sleep})}},Le("moon",24,1.6),_("span.corner.dot"),_("div.option-label","Sleep"),Bt),C=_("div.options",Ct.el,Pt.el,tn,Xt.el);return{nodes:[it(le.name,Ue,Ae),_("div.readout",Q.el,we),_("div.slider-row",_("button.round",{"aria-label":"Cooler",onclick:()=>{De({on:!0,target:ge().target-1})}},Le("minus",18,2.2)),ct.el,_("button.round",{"aria-label":"Warmer",onclick:()=>{De({on:!0,target:ge().target+1})}},Le("plus",18,2.2))),C],update(){const W=ge(),re=Xe(),ne=[[Ct.el,re.modes.length>0],[Pt.el,re.fans.length>0],[tn,re.sleep],[Xt.el,re.swing]];for(const[ee,ve]of ne)ee.hidden=!ve;we.hidden=!re.eco,C.style.gridTemplateColumns=`repeat(${ne.filter(([,ee])=>ee).length||1}, 1fr)`,Ae.classList.toggle("on",W.on),Ue.replaceChildren(Le("thermo",14),"Room ",_("b",`${W.roomTemp.toFixed(1)}°C`),_("span.live",{style:{background:W.on?$n[W.mode]:"rgba(255,255,255,.25)",boxShadow:W.on&&!W.idle?`0 0 8px ${$n[W.mode]}`:"none"}})),Q.set(W.target,!W.on),ct.set(W.target),we.classList.toggle("on",W.eco),Ct.update(),Pt.update(),Xt.update(),tn.classList.toggle("active",W.sleep),Bt.textContent=W.sleep?"On":"Off"}}}function j(){const G=_("div.sheet-sub"),le=()=>a?a.graphics:si();let ge=null;const De=ue=>{Bh(ue),nu(),a?.setGraphics(ue)&&oe("This one takes effect after a refresh (button below)"),be.update()},Ie=(ue,Ee,_e)=>{const Ye=_("div.disp-seg");return{el:Ye,draw:()=>Ye.replaceChildren(...ue.map(([Ze,tt])=>_(`button.pill${Ee()===Ze?".on":""}`,{onclick:()=>{_e(Ze)}},tt)))}},Ue=(()=>{const ue=_("button.disp-toggle",{onclick:()=>{De({maxFps:(le().maxFps||0)>0?0:60})}},_("span.disp-knob"),_("span",_("b","Lock to 60 fps"),_("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ue,draw:()=>ue.classList.toggle("on",(le().maxFps||0)>0)}})(),Ae=(ue,Ee,_e)=>{const Ye=_("button.disp-toggle",{onclick:()=>{De({[ue]:!le()[ue]})}},_("span.disp-knob"),_("span",_("b",Ee),_e?_("small",_e):null));return{el:Ye,draw:()=>Ye.classList.toggle("on",!!le()[ue])}},Q=Ie([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],up,ue=>{vM(ue),be.update()}),we=Ie([[null,"Whole home"],...[...Ut.keys()].filter(ue=>ue!=="all").map(ue=>[ue,l.get(ue)])],Wt,ue=>{vt(ue),ue&&ht(),be.update()}),ct=Ie([["low","Low power"],["full","Full"],["device","Device default"]],()=>yM()?Object.entries(kh).find(([,ue])=>Object.entries(ue).every(([Ee,_e])=>si()[Ee]===_e))?.[0]||null:"device",ue=>{const Ee=ue==="device"?xM():Bh(kh[ue]);nu(),a?.setGraphics({...Ee})&&oe("This one takes effect after a refresh (button below)"),be.update()}),Xe=Ie([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>si().pixelRatio,ue=>De({pixelRatio:ue})),qe=Ie([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>si().motionPixelRatio>0?si().motionPixelRatio:null,ue=>De({motionPixelRatio:ue})),Ct=Ie([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>si().sharpFade??0,ue=>De({sharpFade:ue})),Pt=Ie([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>si().sunDetail,ue=>De({sunDetail:ue})),Xt=Ie([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>si().lampShadowCap,ue=>De({lampShadowCap:ue})),Bt=Ie([[0,"Off"],[4,"4×"]],()=>si().glowSamples,ue=>De({glowSamples:ue})),tn=[Ue,Ae("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Ae("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Ae("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Ae("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Ae("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],C=[Ae("glow","Glow","bloom around lit lamps"),Ae("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Ae("sunShadows","Sun shadows"),Ae("windowLight","Window light","soft daylight beams"),Ae("antialias","Smooth edges","MSAA; after a refresh"),Ae("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],W=_("span.disp-fps","—"),re=_("p.timer-note.disp-note.disp-fault"),ne=_("button.pill",{onclick:async()=>{a&&(ne.disabled=!0,W.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},ne.disabled=!1,be.update())}},Le("activity",14),"Benchmark"),ee=_("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Le("rotate",14),"Refresh dashboard (load updates)"),be={nodes:[it("Display",G,null),_("div.field-label",_("span","Layout")),Q.el,_("div.field-label",_("span","Room on this device")),we.el,_("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),_("div.field-label",_("span","Graphics on this device")),ct.el,_("div.field-label",_("span","Resolution when still (pixels per screen point)")),Xe.el,_("div.field-label",_("span","Resolution while moving")),qe.el,_("div.field-label",_("span","Sharpen after moving")),Ct.el,_("div.disp-toggles",C.map(ue=>ue.el)),_("div.field-label",_("span","Sun shadow detail")),Pt.el,_("div.field-label",_("span","Performance")),_("div.disp-toggles",tn.map(ue=>ue.el)),_("div.field-label",_("span","Lamps casting shadows, at most")),Xt.el,_("div.field-label",_("span","Glow smoothing (MSAA; costly on old tablets)")),Bt.el,_("div.disp-row",ne,W),re,ee,_("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ue=le();Q.draw(),we.draw(),ct.draw(),Xe.draw(),qe.draw(),Ct.draw(),Pt.draw(),Xt.draw(),Bt.draw();for(const Ye of[...C,...tn])Ye.draw();G.replaceChildren(`${As.gpu||"GPU unknown"} · started ${As.low?"low power":"full"} (${As.source})`),re.hidden=!ue.fault,re.textContent=ue.fault?`Graphics fallback: ${ue.fault}. Refresh to try again.`:"";const Ee=ue.size?`${ue.size[0]}×${ue.size[1]}`:"",_e=ge;W.textContent=_e==null?`drawing ${Ee} at ${ue.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${_e.fps} fps`,_e.frameP90!=null?`p90 ${_e.frameP90} ms`:null,_e.calls!=null?`${_e.calls} draws`:null,_e.cpuMed!=null?`CPU ${_e.cpuMed} ms`:null,_e.renderPixelRatio?`while moving at ${_e.renderPixelRatio}× (${Ee})`:`${Ee} at ${ue.drawnPixelRatio}×`,_e.fastShaders?`fast shaders ${Object.values(_e.fastShaders).filter(Boolean).length}/${Object.keys(_e.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return be}const Be={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},me=G=>G?.tvColour?{...G.tvColour}:{...Be},ze=G=>G?.tvColour?e.lights.find(le=>le.id===G.tvColour.light&&le.follow):e.lights.find(le=>le.follow),He=()=>e.lights.filter(G=>(G.capabilities||[]).includes("color")&&G.link?.service==="homeassistant"&&String(G.link.id||"").startsWith("light.")),xe=G=>!!an(`script.lamp_step_${String(G).split(".")[1]}`)||/KAJPLATS/i.test(td(G));function ot(G){let le=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const De=ze(ge),Ie=an(me(ge).target)?.state;if(!(!De||!Ie)){if(Ie===G.link?.id)return De.follow;De.id===G.id&&(le=!0)}}return le?null:G.follow||null}function st(G){const le=me(G);if(!an(le.interval)&&!an(le.band))return null;const ge=ze(G),De=(ve,be)=>ss("input_number","set_value",{value:be},ve).catch(ue=>oe(ue.message||String(ue))),Ie=ve=>e.lights.find(be=>be.link?.id===ve)?.name||an(ve)?.attributes?.friendly_name||ve,Ue=()=>an(le.target)?an(le.target).state:null,Ae=_("b"),Q=ge?_("button.disp-toggle",{onclick:ve=>{ve.currentTarget.classList.toggle("on"),ss("input_boolean","toggle",{},ge.follow).catch(be=>oe(be.message||String(be)))}},_("span.disp-knob"),_("span",Ae,_("small","takes the colour of the top of the screen"))):null,we=async ve=>{const be=an(le.target)?.attributes?.options||[];try{be.includes(ve)||await ss("input_select","set_options",{options:[...be,ve]},le.target),await ss("input_select","select_option",{option:ve},le.target)}catch(ue){oe(ue.message||String(ue))}},ct=_("div.field-label",_("span","Light that follows")),Xe=_("div.tv-target");let qe=null;const Ct=()=>{const ve=Ue();ct.style.display=Xe.style.display=ve==null?"none":"";const be=He(),ue=JSON.stringify([ve,be.map(_e=>[_e.id,_e.name])]);if(ve==null||ue===qe)return;qe=ue;const Ee=be.filter((_e,Ye)=>be.findIndex(ft=>ft.link.id===_e.link.id)===Ye).map(_e=>[_e.link.id,_e.name]);if(Ee.some(([_e])=>_e===ve)||Ee.push([ve,Ie(ve)]),Ee.length<=4)Xe.replaceChildren(_("div.disp-seg",...Ee.map(([_e,Ye])=>_(`button.pill${_e===ve?".on":""}`,{onclick:()=>{we(_e)}},Ye))));else{const _e=_("select.media-select",{"aria-label":"Light that follows",onchange:()=>we(_e.value)},...Ee.map(([Ye,ft])=>_("option",{value:Ye},ft)));_e.value=ve,Xe.replaceChildren(_e)}},Pt=(ve,be)=>{const ue=_("div.disp-seg");let Ee=null;return{row:ue,draw:()=>{const Ye=Number(an(ve)?.state);Ye!==Ee&&(Ee=Ye,ue.replaceChildren(...be.map(([ft,Ze])=>_(`button.pill${Ye===ft?".on":""}`,{onclick:()=>{De(ve,ft)}},Ze))))}}},Xt=Pt(le.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Bt=Pt(le.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),tn=Pt(le.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),C=_("div.field-label",_("span","Fade")),W=_("p.timer-note","This lamp can’t fade; steps only."),re=_("span"),ne=_("span");return{el:_("div.tv-colour",Q,ct,Xe,_("div.field-label",_("span","Colour sampled every"),re),Xt.row,_("div.field-label",_("span","Top band of the picture"),ne),Bt.row,_("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Q?.classList.toggle("on",an(ge.follow)?.state==="on");const ve=Ue();Q&&(Ae.textContent=`${ve?Ie(ve):ge.name} follows the picture`),Ct();const be=!!(ve&&an(le.fade)),ue=be&&!xe(ve);C.style.display=tn.row.style.display=ue?"":"none",W.style.display=be&&!ue?"":"none",be&&!ue&&(W.textContent=/KAJPLATS/i.test(td(ve))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ue&&tn.draw(),Xt.draw(),Bt.draw();const Ee=Number(an(le.interval)?.state),_e=Number(an(le.band)?.state);re.textContent=Number.isFinite(Ee)?Ee===0?"as fast as it can":`${Ee} s + sampling`:"—",ne.textContent=Number.isFinite(_e)?`top ${_e} %`:"—"}}}function Gt(G){const le=t.lightCfg.get(G),ge=le.link.id,De=()=>an(ge),Ie=(tt,mt)=>gr(ge,tt,mt).catch(ut=>oe(`${le.name}: ${ut.message||ut.code||ut}`)),Ue=_("div.sheet-sub"),Ae=_("button.round.power",{"aria-label":"Power",onclick:()=>Pe(G)},Le("power",21,2.2)),Q=je("%"),we=[it(le.name,Ue,Ae),_("div.readout",Q.el)];let ct=0;const Xe=Vo({min:0,max:100,value:Math.round((De()?.attributes?.volume_level??0)*100),gradient:Qh,detent:5,onInput:tt=>{ct=Date.now(),Q.set(tt,!1),clearTimeout(Xe.t),Xe.t=setTimeout(()=>Ie("volume_set",{volume_level:tt/100}),150)}}),qe=_("button.round",{"aria-label":"Mute",onclick:()=>{Ie("volume_mute",{is_volume_muted:!De()?.attributes?.is_volume_muted})}},Le("speaker",18)),Ct=_("div.slider-row",qe,Xe.el,_("button.round",{"aria-label":"Louder",onclick:()=>{Ie("volume_up")}},Le("plus",18))),Pt=_("div.media-transport",_("button.round",{"aria-label":"Previous",onclick:()=>Ie("media_previous_track")},Le("skipBack",18,2.2)),_("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Ie("media_play_pause")}},Le("play",20,2.2)),_("button.round",{"aria-label":"Next",onclick:()=>Ie("media_next_track")},Le("skipFwd",18,2.2))),Xt=Pt.children[1],Bt=_("select.media-select",{onchange:()=>Ie("select_source",{source:Bt.value})}),tn=_("select.media-select",{onchange:()=>Ie("select_sound_mode",{sound_mode:tn.value})}),C=_("label.media-field",_("span","Input"),Bt),W=_("label.media-field",_("span","Sound mode"),tn),re=_("div.sheet-note");let ne=null,ee=null,ve=null,be=null,ue=null,Ee=null;if(le.remote||le.volumeScript){const tt=gt=>ss("remote","send_command",{command:gt},le.remote).catch(dt=>oe(`Remote: ${dt.message||dt.code||dt}`)),mt=gt=>(le.volumeScript?ss("script",le.volumeScript.replace(/^script\./,""),{steps:gt}):gr(ge,gt>0?"volume_up":"volume_down")).catch(dt=>oe(`Volume: ${dt.message||dt.code||dt}`)),ut=(gt,dt,Lt,Hn="")=>{let Vt=0;const Dn=()=>{clearInterval(Vt),Vt=0};return _(`button.round${Hn}`,{"aria-label":gt,onpointerdown:ti=>{ti.preventDefault(),Lt(),Dn(),Vt=setInterval(Lt,260)},onpointerup:Dn,onpointerleave:Dn,onpointercancel:Dn,oncontextmenu:ti=>ti.preventDefault()},dt)},rt=(gt,dt,Lt,Hn="")=>_(`button.round${Hn}`,{"aria-label":gt,onclick:()=>{Lt()}},dt);ee=le.volumeScript?e.lights.find(gt=>gt.type==="soundbar"&&gt.room===le.room&&gt.link?.service==="homeassistant"&&gt.link.id.startsWith("media_player."))?.link.id||null:ge;const qt=ee;ve=_("div.vol-track",_("i.vol-fill")),be=_("span.vol-pct",""),ue=_("button.vol-mute",{"aria-label":"Mute",onclick:()=>{qt&&gr(qt,"volume_mute",{is_volume_muted:!an(qt)?.attributes?.is_volume_muted}).catch(gt=>oe(`Mute: ${gt.message||gt.code||gt}`))}},Le("volume",20,2));let Ge=null;const sn=gt=>{const dt=ve.getBoundingClientRect();return Xn(1-(gt.clientY-dt.top)/dt.height,0,1)},bt=gt=>{ct=Date.now(),ve.style.setProperty("--v",String(gt)),be.textContent=`${Math.round(gt*100)}%`};ve.addEventListener("pointerdown",gt=>{!qt||an(qt)?.attributes?.volume_level==null||(gt.preventDefault(),ve.setPointerCapture(gt.pointerId),Ge=!0,bt(sn(gt)))}),ve.addEventListener("pointermove",gt=>{Ge&&bt(sn(gt))});const rn=gt=>{if(!Ge)return;Ge=null;const dt=sn(gt);bt(dt),gr(qt,"volume_set",{volume_level:Math.round(dt*100)/100}).catch(Lt=>oe(`Volume: ${Lt.message||Lt.code||Lt}`))};ve.addEventListener("pointerup",rn),ve.addEventListener("pointercancel",()=>{Ge=null});const Mn=le.remote?_("div.dpad-ring",ut("Up",Le("up",26,2.4),()=>tt("DPAD_UP"),".arrow.up"),ut("Left",Le("back",26,2.4),()=>tt("DPAD_LEFT"),".arrow.left"),ut("Right",Le("next",26,2.4),()=>tt("DPAD_RIGHT"),".arrow.right"),ut("Down",Le("down",26,2.4),()=>tt("DPAD_DOWN"),".arrow.down"),rt("OK",_("span","OK"),()=>tt("DPAD_CENTER"),".ok")):null;Ee=le.remote?rt("Play or pause",Le("play",20,2.2),()=>tt("MEDIA_PLAY_PAUSE")):null;const zn=le.remote?_("div.remote-keys",rt("Back",Le("undo",20,2.2),()=>tt("BACK")),rt("Home",Le("home",20,2),()=>tt("HOME")),Ee):null;ne=_("div.remote-body",_("div.remote-main",Mn,zn),_("div.vol-pill",ue,ut("Volume up",Le("plus",20,2.4),()=>mt(1),".vol-key"),ve,ut("Volume down",Le("minus",20,2.4),()=>mt(-1),".vol-key"),be))}const _e=le.type==="tv"?st(le):null,Ye=_("div.field-label",_("span","Volume")),ft=_("div.field-label",_("span","Playback"));we.push(...ne?[_("div.field-label",_("span","Remote")),ne]:[],Ye,Ct,ft,Pt,..._e?[_("div.field-label",_("span","Backlight from the picture")),_e.el]:[],C,W,re);const Ze=(tt,mt,ut)=>{const rt=JSON.stringify(mt);tt.dataset.key!==rt&&(tt.dataset.key=rt,tt.replaceChildren(...mt.map(qt=>_("option",{value:qt},qt)))),ut!=null&&document.activeElement!==tt&&(tt.value=ut)};return{nodes:we,live:!0,update(){const tt=De(),mt=tt?.attributes||{},ut=o.lights[G].on;Ae.classList.toggle("on",ut);const rt=[mt.app_name,mt.media_title].filter(Boolean).join(" · ");Ue.replaceChildren(l.get(le.room)," · ",_("b",tt?tt.state==="unavailable"?"Offline":tt.state[0].toUpperCase()+tt.state.slice(1):"Not found"),rt?` · ${rt}`:"");const Ge=mt.volume_level!=null&&!le.volumeScript&&!ne;Ct.style.display=Ye.style.display=Ge?"":"none",Ge&&Date.now()-ct>2500&&(Xe.set(Math.round(mt.volume_level*100)),Q.set(Math.round(mt.volume_level*100),!ut||mt.is_volume_muted)),Ge||Q.set(ut?100:0,!ut),we[1].style.display=ne?"none":"",qe.classList.toggle("on",!!mt.is_volume_muted);const sn=tt?.state==="playing";Xt.replaceChildren(Le(sn?"pause":"play",20,2.2)),Ee?.replaceChildren(Le(sn?"pause":"play",20,2.2));const bt=["playing","paused","buffering"].includes(tt?.state)||!!mt.media_title;if(ft.style.display=Pt.style.display=bt?"":"none",ve){const rn=ee?an(ee)?.attributes||{}:{},Mn=rn.volume_level!=null;ve.classList.toggle("unknown",!Mn),Mn&&Date.now()-ct>2500&&(ve.style.setProperty("--v",String(rn.volume_level)),be.textContent=rn.is_volume_muted?"muted":`${Math.round(rn.volume_level*100)}%`),Mn||(be.textContent=""),ue.replaceChildren(Le(rn.is_volume_muted?"muted":"volume",20,2)),ue.classList.toggle("on",!!rn.is_volume_muted)}C.style.display=Array.isArray(mt.source_list)&&mt.source_list.length?"":"none",Array.isArray(mt.source_list)&&Ze(Bt,mt.source_list,mt.source),W.style.display=Array.isArray(mt.sound_mode_list)&&mt.sound_mode_list.length?"":"none",Array.isArray(mt.sound_mode_list)&&Ze(tn,mt.sound_mode_list,mt.sound_mode),re.textContent=tt?`${ge}${mt.source?` · input ${mt.source}`:""}`:`${ge} is not in Home Assistant right now`,_e?.update()}}}function Ft(G){const le=m.get(G),ge=le.members.filter(Ue=>o.lights[Ue]),De=[...new Set(ge.flatMap(Ue=>t.lightCfg.get(Ue).capabilities))],Ie=()=>o.lights[ge.find(Ue=>o.lights[Ue].on)||ge[0]];return dn(ge[0],{name:le.name,caps:De,s:Ie,set:Ue=>{for(const Ae of ge)t.setLight(Ae,Ue)},toggle:()=>{const Ue=!ge.some(Ae=>o.lights[Ae].on);h(le,Ue)},sub:()=>{const Ue=ge.filter(Ae=>o.lights[Ae].on).length;return[`Group · ${ge.length} lamps`," · ",_("b",Ue?`${Ue} on`:"Off")]}})}function Bn(G){const le=c.get(G);if(!le)return null;const ge=_("span.timer-text"),De=_("i"),Ie=(Xe,qe,Ct,Pt)=>ss(Xe,qe,Ct,Pt).catch(Xt=>oe(Xt.message||String(Xt))),Ue=[_("div.timer-line",Le("clock",15,2.2),ge),_("div.timer-bar",De)];let Ae=null,Q=null;const we=le.tplink;if(we?.enabled||we?.minutes){const Xe=[];if(we.enabled&&(Ae=_("button.disp-toggle.timer-auto",{onclick:()=>{Ie("switch","toggle",{},we.enabled)}},_("span.disp-knob"),_("span",_("b","Auto-off"),_("small","the plug switches itself off after a while"))),Xe.push(Ae)),we.minutes){Q=_("span.timer-mins");const qe=Ct=>()=>{const Pt=an(we.minutes),Xt=Pt?.attributes||{},Bt=Math.min(Xt.max??1440,Math.max(Xt.min??1,(Number(Pt?.state)||0)+Ct));Ie("number","set_value",{value:Bt},we.minutes)};Xe.push(_("div.timer-step",_("button.round",{"aria-label":"15 minutes less",onclick:qe(-15)},Le("minus",16,2.4)),Q,_("button.round",{"aria-label":"15 minutes more",onclick:qe(15)},Le("plus",16,2.4))))}Ue.push(...Xe)}if(le.countdown){const Xe=()=>an(le.countdown),qe=()=>({s:1,sec:1,min:60,h:3600})[Xe()?.attributes?.unit_of_measurement]||1,Ct=Pt=>()=>{Ie("number","set_value",{value:Math.round(Pt/qe())},le.countdown)};Ue.push(_("div.timer-pills",_("span.timer-pre","Turn off in"),_("button.pill",{onclick:Ct(1800)},"30 min"),_("button.pill",{onclick:Ct(3600)},"1 h"),_("button.pill",{onclick:Ct(2*3600)},"2 h"),_("button.pill",{onclick:Ct(0)},"Cancel")))}for(const Xe of le.autos)Ue.push(_("p.timer-note",`“${Xe.name}” switches it off ${Nl(Xe.delay)} after it comes on.`));const ct=_("div.timer-box",...Ue);return{el:ct,update(){const Xe=f.get(G);if(ct.classList.toggle("running",!!Xe),Xe)ge.replaceChildren("Turns off in ",_("b",Dy(Xe.left)),_("span.timer-how",` · ${Xe.how}`)),De.style.width=`${Math.max(0,Math.min(100,Xe.left/Xe.total*100))}%`;else{const qe=we?.enabled?an(we.enabled)?.state==="on":!!we,Ct=Number(an(we?.minutes)?.state);ge.replaceChildren(we&&qe&&Ct>0?`Auto-off ${Nl(Ct*60)} after it comes on`:le.autos.length?"Switched off by an automation after a while":we&&!qe?"Auto-off is off":"No timer running"),De.style.width="0%"}if(Ae?.classList.toggle("on",an(we.enabled)?.state==="on"),Q){const qe=Number(an(we.minutes)?.state);Q.textContent=Number.isFinite(qe)?`after ${Nl(qe*60)}`:"—"}}}}function dn(G,le=null){const ge=le?{...t.lightCfg.get(G),name:le.name,capabilities:le.caps}:t.lightCfg.get(G),De=le?le.s:()=>o.lights[G],Ie=le?le.set:W=>t.setLight(G,W),Ue=ge.capabilities,Ae=_("div.sheet-sub"),Q=_("button.round.power",{"aria-label":"Power",onclick:()=>le?le.toggle():Pe(G)},Le("power",21,2.2)),we=je("%"),ct=[it(ge.name,Ae,Q),_("div.readout",we.el)],Xe={};Ue.includes("brightness")&&(Xe.brightness=Vo({min:5,max:100,value:Math.round(De().brightness*100),gradient:Qh,detent:5,onInput:W=>Ie({on:!0,brightness:W/100})}),ct.push(_("div.slider-row",_("button.round",{"aria-label":"Dimmer",onclick:()=>{Ie({on:!0,brightness:De().brightness-.1})}},Le("dim",18)),Xe.brightness.el,_("button.round",{"aria-label":"Brighter",onclick:()=>{Ie({on:!0,brightness:De().brightness+.1})}},Le("bright",18)))));let qe=null;Ue.includes("temp")&&(qe=_("span"),Xe.temp=Vo({min:2200,max:6500,step:100,value:De().temp,gradient:o2,compact:!0,detent:500,onInput:W=>Ie({on:!0,temp:W})}),ct.push(_("div.field-label",_("span","Colour temperature"),qe),_("div.slider-row",Xe.temp.el)));let Ct=null;const Pt=le?null:ot(ge);Pt&&(Ct=_("button.disp-toggle.follow",{onclick:()=>{Ct.classList.toggle("on"),ss("input_boolean","toggle",{},Pt).catch(W=>oe(W.message||String(W)))}},_("span.disp-knob"),_("span",_("b",ge.followLabel||"Follow the TV picture"),_("small","its colour comes from the top of the TV screen"))),ct.push(Ct));const Xt=le?null:Bn(G);Xt&&ct.push(Xt.el);let Bt=[],tn=null,C=null;return Ue.includes("color")?(C=_("span"),tn=PM({value:De().color,onInput:W=>Ie({on:!0,color:W})}),Bt=jh.map(W=>_("button.swatch",{"aria-label":`Colour ${W}`,vars:{"--sw":W},onclick:()=>{Ie({on:!0,color:W})}})),ct.push(_("div.field-label",_("span","Colour"),C),tn.el,_("div.swatches",Bt))):ct.push(_("div.sheet-note",Le(ge.type,20),`${l.get(ge.room)} · drag across a light tile to dim it, or ${Zn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:ct,live:!!Ct,update(){const W=De();Q.classList.toggle("on",W.on),Ct&&Ct.classList.toggle("on",an(Pt)?.state==="on"),Xt?.update(),le?Ae.replaceChildren(...le.sub()):Ae.replaceChildren(l.get(ge.room)," · ",_("b",W.on?"On":"Off")),we.set(Ue.includes("brightness")?Math.round(W.brightness*100):W.on?100:0,!W.on),Xe.brightness?.set(Math.round(W.brightness*100)),Xe.temp?.set(W.temp),qe&&(qe.textContent=W.color?"—":`${W.temp} K`),Bt.forEach((re,ne)=>re.classList.toggle("selected",W.color?.toLowerCase()===jh[ne])),tn?.set(W.color),C&&(C.textContent=W.color?W.color.toUpperCase():"White")}}}function Hi(){A.classList.remove("show")}function is(G){if(!G){Hi();return}let le,ge,De,Ie;if(G.kind==="light"){const Ue=t.lightCfg.get(G.id),Ae=o.lights[G.id];le=Ue.name,ge=jl(Ue,Ae),De=Ae.on,Ie=Jl(ma(Ae,bs))}else if(G.kind==="group"){const Ue=m.get(G.id);if(!Ue){Hi();return}const Ae=Ue.members.filter(Q=>o.lights[Q]?.on).length;le=Ue.name,ge=`${Ae}/${Ue.members.length} on · hold for controls`,De=Ae>0,Ie=Ue.color||"#7fb0ff"}else{const Ue=t.acCfg.get(G.id),Ae=o.acs[G.id];le=Ue.name,ge=Ae.on?`${Ae.idle?"Idle":Kl[Ae.mode]} ${Ae.target}°`:"Off",De=Ae.on&&!Ae.idle,Ie=$n[Ae.mode]}A.replaceChildren(_("i.dot"),le,_("span",ge)),A.classList.toggle("on",De),A.style.setProperty("--dot",Ie),A.style.left=`${Xn(G.x,70,ye.clientWidth-70)}px`,A.style.top=`${Math.max(64,G.y)}px`,A.classList.add("show")}function wi(){if(r.sheet?.kind==="ac"){const ge=o.acs[r.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?r2(ge.target,t.acCfg.get(r.sheet.id)):new et($n[ge.mode]).multiplyScalar(.38):Zl.clone().multiplyScalar(.8)}const G=new et(0,0,0);let le=0;for(const ge of e.lights){const De=o.lights[ge.id];if(!De.on)continue;const Ie=ge.capabilities.includes("brightness")?De.brightness:1;ma(De,bs),G.r+=bs.r*Ie,G.g+=bs.g*Ie,G.b+=bs.b*Ie,le+=Ie}return le?(G.multiplyScalar(.42/le),Zl.clone().lerp(G,Xn(le/3.5,.25,.8))):Zl.clone()}function Yn(){const G=u.map(Q=>o.lights[Q.id]),le=G.filter(Q=>Q.on).length,ge=Object.values(o.acs).filter(Q=>Q.on),De=le>0||ge.length>0;P.replaceChildren(_("span.hs-count",_("span.live",{style:De?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),_("b",le?`${le} of ${G.length}`:"No")),_("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),B.classList.toggle("on",De);for(const[Q,we]of Qe)we.classList.toggle("active",t.sceneActive(Q));for(const[Q,{b:we,count:ct}]of Ut){we.classList.toggle("active",r.room===Q);const Xe=u.filter(qe=>(Q==="all"||qe.room===Q)&&o.lights[qe.id].on).length;ct.textContent=Xe,ct.classList.toggle("zero",Xe===0||Q==="all")}for(const[Q,{b:we,count:ct}]of Re){we.classList.toggle("active",r.level===Q),we.setAttribute("aria-pressed",String(r.level===Q));const Xe=u.filter(qe=>qe.level===Q&&o.lights[qe.id].on).length;ct.textContent=Xe,ct.classList.toggle("zero",Xe===0)}const Ie=u.filter(Nt),Ue=Ie.filter(Q=>o.lights[Q.id].on).length;E.replaceChildren(_("b",r.room==="all"?"Whole home":l.get(r.room)),` · ${Ue} of ${Ie.length} on`);for(const Q of At.values())Q.update();for(const Q of d)Q();Je?.update();const Ae=Jl(wi());ye.style.setProperty("--mood",Ae)}return t.on(()=>Yn()),window.addEventListener("keydown",G=>{G.key==="Escape"&&!Oe()&&s(null,"escape")}),ke(),Yn(),{canvas:M,card:ye,attach(G){a=G,ye.classList.remove("booting"),$t(G.level),ht()},setTimerSources(G){c=G;for(const le of G.keys())At.get(le)?.update()},setTimers(G){const le=new Set([...f.keys(),...G.keys()]);f=G;for(const ge of le)At.get(ge)?.update();r.sheet?.kind==="light"&&(le.has(r.sheet.id)||c.has(r.sheet.id))&&Je?.update()},levelShown:$t,viewMoved(G){Y.classList.toggle("show",G)},showTooltip:is,openSheet:Se,closeSheet:Oe,selectRoom:en,toggleLight:Pe,get room(){return r.room},setNotch(G){ye.style.setProperty("--notch-x",`${G}px`)},setAgentLive(G){F.hidden=!G},relayout(){ye.classList.remove("relayout"),ye.offsetWidth,ye.classList.add("relayout"),clearTimeout(ye.relayoutTimer),ye.relayoutTimer=setTimeout(()=>ye.classList.remove("relayout"),600)},setGroups(G,le){d.length=0,p=le,m=new Map(G.map(ge=>[ge.id,ge])),L.replaceChildren(...G.map(ge=>{const De=_("span.group-dot",{style:{background:ge.color}}),Ie=_("span.group-n");let Ue=0,Ae=!1;const Q=_("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Ae){Ae=!1;return}const we=!ge.members.some(ct=>o.lights[ct]?.on);h(ge,we),le.show(ge,!0),setTimeout(()=>le.show(ge,!1),1600)},onpointerdown:()=>{Ae=!1,Ue=setTimeout(()=>{Ae=!0,Se({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Ue),onpointercancel:()=>clearTimeout(Ue),onpointerenter:()=>le.show(ge,!0),onpointerleave:()=>{clearTimeout(Ue),r.sheet?.id!==ge.id&&le.show(ge,!1)},oncontextmenu:we=>we.preventDefault()},De,_("span.group-name",ge.name),Ie);return d.push(()=>{const we=ge.members.filter(ct=>o.lights[ct]?.on).length;Q.classList.toggle("on",we>0),Ie.textContent=`${we}/${ge.members.length}`}),Q})),L.style.display=G.length?"":"none",Yn()},confirmPower:pe,setKioskIcon(G){S.replaceChildren(Le(G?"minimize":"maximize",17))},choose(G,le,ge,{onHover:De=()=>{}}={}){const Ie=ye.getBoundingClientRect(),Ue=le.x-Ie.left,Ae=le.y-Ie.top,Q=G.length,we=Q<=2?62:Q<=4?74:88,ct=()=>{Te.classList.add("hidden"),Te.replaceChildren(),De(null)},Xe=G.slice(0,8).map((qe,Ct)=>{const Pt=qe.kind==="ac"?t.acCfg.get(qe.id):t.lightCfg.get(qe.id),Xt=-Math.PI/2+Ct*2*Math.PI/Math.min(Q,8),Bt=qe.kind==="ac"?o.acs[qe.id]?.on:o.lights[qe.id]?.on,tn=(Pt?.name||qe.id).length>16?`${(Pt?.name||qe.id).slice(0,15)}…`:Pt?.name||qe.id;return _(`button.ring-item${Bt?".on":""}`,{style:{left:`${Ue+Math.cos(Xt)*we}px`,top:`${Ae+Math.sin(Xt)*we}px`},onclick:C=>{C.stopPropagation(),ct(),ge(qe)},onpointerenter:()=>De(qe),onpointerleave:()=>De(null)},_("span.ring-icon",Le(qe.kind==="ac"?Pt?.type==="thermostat"?"thermo":"ac":Pt?.type||"bulb",17)),_("span.ring-name",tn))});Te.replaceChildren(_("div.ring-dot",{style:{left:`${Ue}px`,top:`${Ae}px`}}),...Xe),Te.classList.remove("hidden"),Te.onpointerdown=qe=>{qe.target===Te&&ct()}},toast:oe,anchorMenu:J}}const au=["sun","sofa","film","moon","door","bed","tv","sparkles"],lu=["north","south","east","west"],l2=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],ef=["id","name","room","type","pos","y","rot","length","capabilities","color"],tf=["id","name","room","wall","pos","y","min","max"];class Tp extends Error{}const xt=n=>{throw new Tp(n)},Zi=n=>typeof n=="number"&&Number.isFinite(n),Ia=n=>Array.isArray(n)&&n.length===2&&n.every(Zi),Li=n=>Math.round(n*100)/100,Zo=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function c2(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(Qo.some(s=>i[s])){for(const s of Qo)delete i[s];i.linked=!0}return e}function u2(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Zo(s,Qo)]));for(const s of n[t]||[]){delete s.linked;for(const o of Qo)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ga(n,e){(!n||typeof n!="object")&&xt(`${e}: a furniture item must be an object`),Aa.includes(n.type)||xt(`${e}: unknown furniture type "${n.type}". Use one of: ${Aa.join(", ")}`),Ia(n.pos)||xt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Zo(n,l2);t.pos=t.pos.map(Li),t.rot!=null&&(Zi(t.rot)||xt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Zi(t[i])&&t[i]>.1&&t[i]<12)&&xt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(Ia(t.size)&&t.size.every(i=>i>.1&&i<15))&&xt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&xt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&xt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Jo(n,[e,t],i){const s=hu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const cu=(n,e)=>e?.level??hu(n)[0].id,Ql=(n,e,t)=>cu(n,e)===cu(n,t);function Ms(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&xt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function nf(n,e){return Array.isArray(n)&&n.length===4&&n.every(Zi)&&n[2]>.3&&n[3]>.3||xt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Li)}function d2(n,e){(!Array.isArray(e)||!e.length)&&xt('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,f)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&xt(`${f}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&xt(`${f}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,f)=>{const d=`Operation ${f+1} (${c?.op})`;switch((!c||typeof c!="object")&&xt(`Operation ${f+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Zi(c.outdoorTemp)||xt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...Zo(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xt(`${d}: "id" must be a short word like "office"`),t.rooms.some(g=>g.id===c.id)&&xt(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!zo.includes(c.floor)&&xt(`${d}: "floor" must be one of ${zo.join(", ")}`);const h={id:c.id,name:String(c.name||c.id),rect:nf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(h.level=String(c.level)),t.rooms.push(h),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const h=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const p of t[v])p.level??="ground"}let g=t.levels.find(v=>v.id===c.id);h&&g&&xt(`${d}: a floor "${c.id}" already exists`),!h&&!g&&xt(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(v=>v.id).join(", ")}`),h&&(g={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(g):t.levels.push(g)),c.name!=null&&(g.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xt(`${d}: wallHeight must be 1.8–6 m`),g.wallHeight=c.wallHeight),l.push(`${h?"added":"changed"} floor ${g.name}`);break}case"update_room":{const h=t.rooms[Ms(t.rooms,c.id,"room")];if(c.name!=null&&(h.name=String(c.name)),c.rect!=null){const g=nf(c.rect,d),[v,p]=[g[0]-h.rect[0],g[1]-h.rect[1]];if(c.moveContents!==!1&&(v||p)){const m=y=>Jo({rooms:[h]},y);for(const y of t.furniture)Ql(t,y,h)&&m(y.pos)&&(y.pos=[Li(y.pos[0]+v),Li(y.pos[1]+p)]);for(const y of[...t.lights,...t.acs])y.room===h.id&&(y.pos=[Li(y.pos[0]+v),Li(y.pos[1]+p)])}h.rect=g}c.floor!=null&&(zo.includes(c.floor)||xt(`${d}: "floor" must be one of ${zo.join(", ")}`),h.floor=c.floor),l.push(`updated room ${h.name}`);break}case"remove_room":{const h=Ms(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(ri)&&xt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const v=t.rooms[h];t.furniture.forEach((p,m)=>{m<i&&Ql(t,p,v)&&Jo({rooms:[v]},p.pos)&&o.add(m)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(h,1),l.push(`removed room ${v.name}`);break}case"furnish_room":{const h=t.rooms[Ms(t.rooms,c.room,"room")];Array.isArray(c.items)||xt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((g,v)=>{v<i&&Array.isArray(g.pos)&&Ql(t,g,h)&&Jo({rooms:[h]},g.pos)?.id===h.id&&o.add(v)}),c.items.forEach((g,v)=>a.push(ga(h.level&&!g?.level?{...g,level:h.level}:g,`${d}, item ${v+1}`))),l.push(`refurnished ${h.name} (${c.items.length} pieces)`);break}case"add_furniture":{const h=c.items||[c.item];h.forEach((g,v)=>a.push(ga(g,`${d}, item ${v+1}`))),l.push(`added ${h.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const h=u(c,d);t.furniture[h]=ga({...t.furniture[h],...c.set||{}},d),l.push(`changed ${t.furniture[h].type} #${h}`);break}case"remove_furniture":{const h=u(c,d);o.add(h),l.push(`removed ${t.furniture[h].type} #${h}`);break}case"add_opening":{const h=c.type||"door";["door","window","open"].includes(h)||xt(`${d}: "type" must be door, window or open`),(!Ia(c.from)||!Ia(c.to))&&xt(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&xt(`${d}: an opening must be horizontal or vertical`);const g={type:h,from:c.from.map(Li),to:c.to.map(Li)};c.level!=null&&(g.level=String(c.level)),h==="window"&&(Zi(c.sill)&&(g.sill=c.sill),Zi(c.head)&&(g.head=c.head)),t.openings.push(g),l.push(`added a ${h}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&xt(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const h=c.op==="add_light",g=h?t.lights:t.acs,v=Zo(c,h?ef:tf);(typeof v.id!="string"||!v.id)&&xt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===v.id)&&xt(`${d}: id "${v.id}" is taken`),h&&!cc.includes(v.type)&&xt(`${d}: "type" must be one of ${cc.join(", ")}`),!h&&!lu.includes(v.wall)&&xt(`${d}: "wall" must be one of ${lu.join(", ")}`),g.push(v),l.push(`added ${h?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const h=c.op==="update_light",g=h?t.lights:t.acs,v=Ms(g,c.id,h?"light":"AC"),p=Zo(c.set,(h?ef:tf).filter(m=>m!=="id"));(Qo.some(m=>c.set?.[m])||c.set?.linked!=null)&&xt(`${d}: links to real devices are made in the editor, not here`),Object.assign(g[v],p),l.push(`changed ${g[v].name||g[v].id}`);break}case"remove_light":case"remove_ac":{const h=c.op==="remove_light",g=h?t.lights:t.acs,v=Ms(g,c.id,h?"light":"AC");ri(g[v])&&xt(`${d}: "${g[v].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(v,1);for(const m of t.scenes)delete m[h?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const h=c.op==="add_scene",g=h?c:{...t.scenes[Ms(t.scenes,c.id,"scene")],...c.set||{}};h&&t.scenes.some(p=>p.id===c.id)&&xt(`${d}: a scene "${c.id}" already exists`),(typeof g.id!="string"||!g.id)&&xt(`${d}: "id" is required`),g.icon!=null&&!au.includes(g.icon)&&xt(`${d}: "icon" must be one of ${au.join(", ")}`);const v={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(v.lights))p!=="*"&&!t.lights.some(y=>y.id===p)&&xt(`${d}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&xt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(v.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&xt(`${d}: unknown AC "${p}"`);h?t.scenes.push(v):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=v,l.push(`${h?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const h=Ms(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[h].name}`),t.scenes.splice(h,1);break}default:xt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,f)=>!o.has(f)).concat(a),t.openings=t.openings.filter((c,f)=>!r.has(f)),{plan:t,changes:l,warnings:Ap(t)}}function Ap(n){try{pu(structuredClone(n))}catch(t){xt(t.message)}const e=[];n.furniture.forEach((t,i)=>{Aa.includes(t.type)||xt(`Furniture #${i} has unknown type "${t.type}"`),Jo(n,t.pos,cu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Jo({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function h2(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&xt('"plan" must be a floor plan object with a "rooms" list');const t=u2(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>ga(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ri(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&xt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Ap(t)}}const f2={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function ec(){return Aa.map(n=>{const[e,t]=Ty({type:n});return{type:n,footprint:[Li(e),Li(t)],about:f2[n]||n}})}const ko={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Bo={warm:2700,neutral:4e3,cool:6500},oa=(n,e,t)=>Math.min(t,Math.max(e,n)),sf=n=>`${Math.round(n*100)}%`;class uu extends Error{}const Fn=n=>{throw new uu(n)};function p2({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(E=>[E.id,E.name]));function a(E){const U=E.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(E,U=o.lights[E.id]){if(!U.on)return"off";const N=["on"];return E.capabilities.includes("brightness")&&N.push(sf(U.brightness)),U.color&&E.capabilities.includes("color")?N.push(`colour ${U.color}`):E.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function u(E,U=o.acs[E.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const c=E=>({id:E.id,name:E.name,room:E.room,type:E.type,abilities:E.capabilities,real:ri(E),...o.lights[E.id],brightness:Math.round(o.lights[E.id].brightness*100)}),f=E=>({id:E.id,name:E.name,room:E.room,real:ri(E),min:E.min,max:E.max,modes:n.acFeatures(E.id).modes,fans:n.acFeatures(E.id).fans,on:o.acs[E.id].on,target:o.acs[E.id].target,mode:o.acs[E.id].mode,fan:o.acs[E.id].fan,roomTemp:o.acs[E.id].roomTemp});function d(){const E=e.lights.filter(z=>o.lights[z.id].on).length,U=e.acs.filter(z=>o.acs[z.id].on).length,N=e.scenes.find(z=>z.id===o.scene),$=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${E} on), ${e.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const z of e.rooms){const oe=e.lights.filter(Te=>Te.room===z.id),ae=e.acs.filter(Te=>Te.room===z.id);if(!oe.length&&!ae.length){$.push("",`${z.name} [${z.id}] — no devices`);continue}$.push("",`${z.name} [${z.id}]`);for(const Te of oe)$.push(`  • ${Te.name} [${Te.id}] — light (${Te.type}; ${a(Te)}): ${l(Te)}`);for(const Te of ae)$.push(`  • ${Te.name} [${Te.id}] — air conditioner (${Te.min}–${Te.max}°C): ${u(Te)}`)}return e.scenes.length&&$.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),$.join(`
`)}function h(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(E=>({id:E.id,name:E.name,lights:e.lights.filter(U=>U.room===E.id).map(c),acs:e.acs.filter(U=>U.room===E.id).map(f)})),scenes:e.scenes.map(E=>({id:E.id,name:E.name}))}}const g=E=>String(E).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(E,U,N){E==null&&Fn(`Say which ${N} to change: ids, room ids, names, or "all".`);const $=Array.isArray(E)?E:[E];$.length||Fn(`The list of ${N} is empty.`);const z=new Set;for(const oe of $){const ae=g(oe);if(ae==="all"||ae==="*"||ae==="everything"){for(const J of U)z.add(J);continue}const Te=U.find(J=>J.id===oe);if(Te){z.add(Te);continue}const Re=e.rooms.find(J=>J.id===oe||g(J.name)===ae);if(Re){const J=U.filter(ye=>ye.room===Re.id);J.length||Fn(`${Re.name} has no ${N}.`);for(const ye of J)z.add(ye);continue}const $e=U.filter(J=>g(J.name)===ae||g(`${r.get(J.room)} ${J.name}`)===ae);if($e.length===1){z.add($e[0]);continue}const Y=U.filter(J=>g(`${r.get(J.room)} ${J.name} ${J.id}`).includes(ae));if(($e.length>1||Y.length>1)&&Fn(`"${oe}" matches several ${N}: ${($e.length>1?$e:Y).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),Y.length===1){z.add(Y[0]);continue}Fn(`No ${N.replace(/s$/,"")} matches "${oe}". Known: ${U.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...z]}function p(E){const U=g(E);if(ko[U])return ko[U];const N=String(E).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(Fn(`Colour "${E}" is not understood. Use #rrggbb or one of ${Object.keys(ko).join(", ")}.`),null)}function m(E){const U=v(E.lights??E.targets??E.target,e.lights,"lights"),N=[],$=[];for(const z of U){const oe=z.capabilities,ae={};if(E.on!=null&&(ae.on=!!E.on),E.brightness!=null){const Te=Number(E.brightness);Number.isFinite(Te)||Fn('"brightness" is a percentage, 1–100.'),oe.includes("brightness")?(ae.brightness=oa(Te>1||Te===0?Te/100:Te,.05,1),ae.on??=!0):N.push(`${z.name} cannot dim.`)}E.white!=null&&E.color_temperature==null&&(E.color_temperature=Bo[g(E.white)]??Fn('"white" is warm, neutral or cool.')),E.color_temperature!=null&&(oe.includes("temp")?(ae.temp=oa(Number(E.color_temperature),2200,6500),ae.color=null,ae.on??=!0):N.push(`${z.name} has no adjustable white.`)),E.color!=null&&(oe.includes("color")?(ae.color=p(E.color),ae.on??=!0):N.push(`${z.name} cannot change colour.`)),E.toggle&&(ae.on=!o.lights[z.id].on),Object.keys(ae).length&&(n.setLight(z.id,ae),$.push(z))}return!$.length&&!N.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:$,notes:N}}function y(E){const U=v(E.acs??E.targets??E.target,e.acs,"air conditioners"),N=[],$=[];for(const z of U){const oe=n.acFeatures(z.id),ae={};if(E.temperature!=null){const Te=Math.round(Number(E.temperature));Number.isFinite(Te)||Fn('"temperature" is in °C.'),(Te<z.min||Te>z.max)&&N.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${oa(Te,z.min,z.max)}.`),ae.target=oa(Te,z.min,z.max)}E.mode!=null&&(oe.modes.includes(E.mode)||Fn(`${z.name} modes: ${oe.modes.join(", ")}.`),ae.mode=E.mode),E.fan!=null&&(oe.fans.includes(E.fan)||Fn(`${z.name} fan speeds: ${oe.fans.join(", ")}.`),ae.fan=E.fan),E.on!=null?ae.on=!!E.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(z.id,ae),$.push(z))}return $.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:$,notes:N}}function R(E){const U=g(E.scene??""),N=e.scenes.find($=>$.id===E.scene||g($.name)===U);return N||Fn(`No scene "${E.scene}". Scenes: ${e.scenes.map($=>`${$.name} [${$.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function M(E,U,N){return[...E.map(z=>N==="light"?`${r.get(z.room)} · ${z.name}: ${l(z)}`:`${r.get(z.room)} · ${z.name}: ${u(z)}`),...U].join(`
`)}function A(E,U){const N=E.map(oe=>oe.name),$=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const oe=E.filter($e=>o.lights[$e.id].on).length,ae=oe===E.length?"On":oe===0?"Off":"Set",Te=o.lights[E[0].id],Re=E.length===1&&Te.on&&E[0].capabilities.includes("brightness")?` · ${sf(Te.brightness)}`:"";return`${ae}: ${$}${Re}`}const z=o.acs[E[0].id];return z.on?`${$} → ${z.target}° ${z.mode}`:`Off: ${$}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:ec().map(E=>E.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},b=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:h(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Bo)},color:{type:"string",description:`#rrggbb or ${Object.keys(ko).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=m(E);return{text:M(U,N,"light")||N.join(`
`),summary:U.length?A(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:gf},fan:{type:"string",enum:vf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=y(E);return{text:M(U,N,"ac"),summary:A(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const U=R(E),N=e.lights.filter($=>o.lights[$.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map($=>`${$.name} (${l($)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const E=c2(t),U=(E.furniture||[]).map((N,$)=>({index:$,...N}));return{text:`${of}

Furniture catalogue (type — default [width, depth] in m — notes):
`+ec().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...E,furniture:U},null,1)}`,data:{plan:{...E,furniture:U},catalogue:ec()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:zo,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${cc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:lu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:au},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(E){const{plan:U,changes:N,warnings:$}=d2(t,E.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+($.length?`
Check: ${$.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:E.note||m2(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(E){const U=typeof E.plan=="string"?JSON.parse(E.plan):E.plan;for(const z of U?.furniture||[])delete z.index;const{plan:N,warnings:$}=h2(t,U);return{text:"Saved. The 3D model on the user's screen is updating now."+($.length?`
Check: ${$.join("; ")}.`:""),summary:E.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(E){E.room&&!e.rooms.some(z=>z.id===E.room)&&Fn(`No room "${E.room}".`);const U=await i?.(E.room||null);U||Fn("The 3D view cannot draw right now.");const[N,$]=U.split(",");return{image:{data:$,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${E.room?` of ${r.get(E.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(E,U)=>E.group==="read"||E.group==="control"&&U?.control!==!1||E.group==="edit"&&U?.edit!==!1;function S(E){return b.filter(U=>x(U,E)).map(({name:U,title:N,description:$,inputSchema:z,annotations:oe})=>({name:U,title:N,description:$,inputSchema:z,annotations:oe}))}async function T(E,U,N,$){const z=b.find(oe=>oe.name===E);if(!z)return I(`Unknown tool "${E}". Tools: ${S(N).map(oe=>oe.name).join(", ")}.`,`Unknown tool ${E}`);if(!x(z,N))return I(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const oe=await z.run(U||{});z.group==="control"&&s?.({client:$,summary:oe.summary});const ae=[];oe.image&&ae.push({type:"image",...oe.image}),ae.push({type:"text",text:oe.text});const Te={content:ae,isError:!1,summary:oe.summary,quiet:oe.quiet||!1};return oe.data&&(Te.structuredContent=oe.data),oe.savePlan&&(Te.savePlan=oe.savePlan),oe.undo&&(Te.undo=!0),Te}catch(oe){return!(oe instanceof uu)&&!(oe instanceof Tp)&&!(oe instanceof SyntaxError)&&console.error(oe),I(oe.message,`${z.title} failed: ${oe.message.length>80?`${oe.message.slice(0,78)}…`:oe.message}`)}}function I(E,U){return{content:[{type:"text",text:`Error: ${E}`}],isError:!0,summary:U}}function F(E,U,N,$){const[z,oe,ae,Te]=E,Re=(Y,J)=>({text:`${Y}

${O(U)}`,summary:J,ok:!0}),$e=(Y,J=400)=>({text:`Not done: ${Y}

The guide with every link: ${U}`,status:J,ok:!1,summary:`Link refused: ${Y}`});try{if(z==="state"||!z)return{text:`${d()}

${O(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return $e("the owner has not allowed controlling devices through this link.",403);let Y;if(z==="light"){const J={lights:[oe]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="toggle")J.toggle=!0;else if(ae==="brightness")J.brightness=Number(Te);else if(Bo[ae])J.color_temperature=Bo[ae];else if(ae==="kelvin")J.color_temperature=Number(Te);else if(ae==="color")J.color=Te;else return $e(`unknown light action "${ae}".`);return Y=m(J),s?.({client:$,summary:A(Y.changed,"light")}),Re(`Done.
${M(Y.changed,Y.notes,"light")}`,A(Y.changed,"light"))}if(z==="ac"){const J={acs:[oe]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="temp")J.temperature=Number(Te);else if(ae==="mode")J.mode=Te;else if(ae==="fan")J.fan=Te;else return $e(`unknown AC action "${ae}".`);return Y=y(J),s?.({client:$,summary:A(Y.changed,"ac")}),Re(`Done.
${M(Y.changed,Y.notes,"ac")}`,A(Y.changed,"ac"))}if(z==="scene"){const J=R({scene:oe});return s?.({client:$,summary:`Scene · ${J.name}`}),Re(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(z==="room"||z==="all"){const J=z==="room"?oe:"all",[ye,Qe]=z==="room"?[ae,Te]:[oe,ae];if(z==="all"&&ye==="off"){n.setAllLights(!1);for(const Ne of e.acs)n.setAC(Ne.id,{on:!1});return s?.({client:$,summary:"Everything off"}),Re("Done. Every light and air conditioner is off.","Everything off")}if(ye==="lights"&&(Qe==="on"||Qe==="off")){Y=m({lights:[J],on:Qe==="on"});const Ne=`${Qe==="on"?"On":"Off"}: ${J==="all"?"all lights":`${r.get(J)||J} lights`}`;return s?.({client:$,summary:Ne}),Re(`Done.
${M(Y.changed,Y.notes,"light")}`,Ne)}if(ye==="acs"&&(Qe==="on"||Qe==="off")){Y=y({acs:[J],on:Qe==="on"});const Ne=`${Qe==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${r.get(J)||J} ACs`}`;return s?.({client:$,summary:Ne}),Re(`Done.
${M(Y.changed,Y.notes,"ac")}`,Ne)}}return $e(`"${E.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof uu||console.error(Y),$e(Y.message)}}const O=E=>`The home now:
${d()}

All actions: ${E}`;function L(E){const U=[E?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",E?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(E?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function k(E,U){const N=U?.control!==!1,$=U?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${E}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(U).map(oe=>oe.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${E}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${E}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${E}/api/tools\`; OpenAPI: \`${E}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${E}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${E}/do/state`,""),N){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${E}/do/all/lights/on`),z.push(`- All lights off: ${E}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${E}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${E}/do/all/off`);for(const oe of e.scenes)z.push(`- Scene "${oe.name}": ${E}/do/scene/${encodeURIComponent(oe.id)}`);for(const oe of e.rooms){const ae=e.lights.filter(Re=>Re.room===oe.id),Te=e.acs.filter(Re=>Re.room===oe.id);if(!(!ae.length&&!Te.length)){z.push("",`### ${oe.name}`),ae.length>1&&z.push(`- All ${oe.name} lights: on ${E}/do/room/${oe.id}/lights/on · off ${E}/do/room/${oe.id}/lights/off`);for(const Re of ae){const $e=`${E}/do/light/${encodeURIComponent(Re.id)}`,Y=[`on ${$e}/on`,`off ${$e}/off`];if(Re.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])Y.push(`${J}% ${$e}/brightness/${J}`);if(Re.capabilities.includes("temp"))for(const J of Object.keys(Bo))Y.push(`${J} white ${$e}/${J}`);if(Re.capabilities.includes("color"))for(const J of Object.keys(ko))Y.push(`${J} ${$e}/color/${J}`);z.push(`- ${Re.name} [${l(Re)}]: ${Y.join(" · ")}`)}for(const Re of Te){const $e=`${E}/do/ac/${encodeURIComponent(Re.id)}`,Y=n.acFeatures(Re.id),J=[];for(let ye=Math.max(Re.min,17);ye<=Math.min(Re.max,28);ye++)J.push(`${ye}° ${$e}/temp/${ye}`);z.push(`- ${Re.name} [${u(Re)}]: on ${$e}/on · off ${$e}/off`),z.push(`  - temperature (switches it on): ${J.join(" · ")}`),z.push(`  - mode: ${Y.modes.map(ye=>`${ye} ${$e}/mode/${ye}`).join(" · ")}`),z.push(`  - fan: ${Y.fans.map(ye=>`${ye} ${$e}/fan/${ye}`).join(" · ")}`)}}}z.push("")}if($){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${E}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const oe=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${oe}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(of,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(E){const{op:U,permissions:N,base:$,client:z}=E;switch(U){case"tools":return{tools:S(N)};case"call":return T(E.tool,E.arguments,N,z);case"guide":return{text:k($,N)};case"instructions":return{text:L(N)};case"link":return F(E.path||[],$,N,z);default:return{error:`Unknown request ${U}`}}}}}const m2=n=>n.charAt(0).toUpperCase()+n.slice(1),of=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,g2=720,rf=360,af=480,v2=600;function _2(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(af,Math.max(rf,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=g2&&n>e*.8){const s=Math.min(af,Math.max(rf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=v2&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const x2=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function y2(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const M2=900;let tc=0,lf=0;function b2(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function cf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function uf(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const nc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function S2(){const n=b2();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(cf(n)){uf(n,e),tc=i+M2,nc(t);return}if(i<tc){nc(t);return}e!=="pointermove"&&i-lf>1e3&&(lf=i,uf(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<tc||cf(n))&&nc(t)},{capture:!0,passive:!1})}}nu();const ic=[62,50],co=document.getElementById("app");Zn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Zn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function sc(){const n=document.body.appendChild(_("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function w2(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function E2(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function jo(n,e){console.error(e),co.replaceChildren(_("div.fatal",_("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",_("code",String(e?.message||e)))),String(e?.message||e)}async function T2(){let n,e;try{e=await fu(),n=pu(structuredClone(e))}catch(T){jo("Could not open this home",T);return}const t=v0(n);Xp(n);const i=[...n.lights,...n.acs].some(ri);if(!t.restored&&!i){const T=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];T&&t.applyScene(T.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=a2(co,n,t,{onFocus:T=>s?.focus(T),onMenu:(T,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")w2("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:F,ok:O}=NS();o.setKioskIcon(F),o.toast(O?F?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):E2()}}});try{let T=function(F){if(F.kind==="ac"||F.kind==="group"){o.openSheet({kind:F.kind,id:F.id});return}const O=t.lightCfg.get(F.id);if(O.dumb||O.plate&&!ri(O)){I(F);return}o.openSheet({kind:"light",id:F.id})},I=function(F){if(F)if(F.kind==="light"){const O=t.lightCfg.get(F.id);if(O.dumb){const L=O.poweredBy&&t.lightCfg.get(O.poweredBy);L&&s.highlight(L.id),o.toast(L?`${O.name} is powered by ${L.name}${ri(L)?"":" (a plain switch)"}`:`${O.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(O.plate&&!ri(O)){s.highlight(O.id,2);const L=n.lights.filter(k=>k.poweredBy===O.id).map(k=>k.name);o.toast(`${O.name} is a plain switch${L.length?` for ${L.join(", ")}`:""}`);for(const k of n.lights)k.poweredBy===O.id&&s.highlight(k.id,2);return}o.confirmPower(O,!t.state.lights[F.id].on,()=>{t.toggleLight(F.id);for(const L of n.lights)L.poweredBy===F.id&&s.highlight(L.id,2)})}else F.kind==="ac"?o.openSheet(F):F.kind==="room"&&o.selectRoom(F.id)};s=fp(o.canvas,n,t,{level:A2(n),onLevel(F){o.levelShown(F);try{localStorage.setItem(Cp(n),F)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onPick:F=>I(F),onAmbiguous:(F,O,L)=>o.choose(F,O,k=>L==="hold"?T(k):I(k),{onHover:k=>{k?.kind==="light"&&s.highlight(k.id,1.2)}}),onHold:F=>T(F)})}catch(T){jo("3D view failed to start",T);return}o.attach(s),FS(),e0(n,(T,I)=>s.setPresence(T,I));let r=new Map;Iy(n,{sources(T){o.setTimerSources(T);const I=new Map;for(const[F,O]of T)I.set(O.entity,[...I.get(O.entity)||[],F]);r=new Map;for(const F of I.values()){const O=F.filter(L=>!n.lights.find(k=>k.id===L)?.plate);for(const L of O.length?O:F)r.set(L,!0)}},tick(T){o.setTimers(T),s.setTimers(new Map([...T].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[T,I]=a.split(",").map(Number);s.setSun({azimuth:T,elevation:I})}else Qp(T=>s.setSun(T));const l=Jp(n).map((T,I)=>({...T,color:Ca[I%Ca.length]}));l.length&&(s.setGroups(l),o.setGroups(l,{toggle:(T,I)=>jp(T.id,I).catch(F=>o.toast(`${T.name}: ${F.message||F}`)),show:(T,I)=>s.showGroup(T.id,I)}));const u=document.documentElement,[c,f,d,h]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(h?{x:c,y:f,width:d,height:h}:null),v=null,p=innerWidth>=600;function m(){if(!Zn)return;const T=_2(innerWidth,innerHeight,g,up()),I=innerWidth>=600;if(v&&I&&!p&&s.intro(),p=I,x2(v,T))return;const F=v&&v.kind!==T.kind;v=T,u.classList.toggle("split",T.kind==="split"),u.classList.toggle("table",T.kind==="table");for(const[O,L]of[["--split-start",T.start],["--split-end",T.end]])L==null?u.style.removeProperty(O):u.style.setProperty(O,`${Math.round(L)}px`);F&&(o.relayout(),A())}ai.setFold=T=>{g=T||null,m()},window.addEventListener("house3d:layout",m),window.addEventListener("resize",m),m();const y=n.levels.length>1?44:0,R=n.hideRoomList===!0;u.classList.toggle("no-list",R);const M=n.scenesDock;u.dataset.dock=M;function A(){const T=Zn?50+sc():ic[0],I=innerWidth<600;R&&I?s.setInsets(sc()+104,y+86):R&&M==="top"?s.setInsets(T+84,y):R&&M==="bottomRight"?s.setInsets(T,y+90):R?s.setInsets(T,y,M==="rail"?84:112):Zn?s.setInsets(50+sc(),(v?.kind==="stack"?36:0)+y):s.setInsets(ic[0],ic[1]+y)}A(),new ResizeObserver(()=>Zn?A():s.resize()).observe(o.canvas);const P=()=>{s.setRunning(!0),s.intro()},B=()=>{s.setRunning(!1)};if(ai.shown=P,ai.hidden=()=>{B(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ai.setNotch=T=>o.setNotch(T),Zn){let T=null;window.addEventListener("pointerdown",I=>{const F=v?.kind==="split"?v.end:0;T=I.clientX>=F&&I.clientX-F<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const F=T&&I.clientX-T.x>56&&Math.abs(I.clientY-T.y)<80;T=null,F&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{T=null},!0)}ai.applyRemote=T=>t.applyRemote(T),t.onSettled=Yp,Kp(T=>t.applyRemote(T)),ai.adopt=T=>t.adopt(T),ai.share=()=>t.share(),ai.widget=T=>{t.source="Widget";try{for(const I of[].concat(T))y2(t,n,I)}finally{t.source=null}},ai.openDevice=T=>{t.acCfg.has(T)?o.openSheet({kind:"ac",id:T}):t.lightCfg.has(T)?o.openSheet({kind:"light",id:T}):n.rooms.some(I=>I.id===T)&&(o.closeSheet(),o.selectRoom(T))};const b=p2({store:t,config:n,raw:e,render:T=>C2(n,t,T),onAction:({client:T,summary:I})=>{I&&o.toast(I,T||"AI")}});ai.agent=async T=>{t.source=T.client||"AI";try{return JSON.stringify(await b.handle(T))}finally{t.source=null}},ai.agentLive=T=>o.setAgentLive(!!T),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ai.openAtLogin=T=>{},t.onDeviceError=(T,I)=>{const F=t.lightCfg.get(T)?.name||t.acCfg.get(T)?.name||T;o.toast(`${F}: ${I}`)};const x=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?B():x());for(const T of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(T,x,{passive:!0});const S=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(S)?o.openSheet({kind:"ac",id:S}):t.lightCfg.has(S)&&o.openSheet({kind:"light",id:S}),P(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const Cp=n=>`house.level:${n.name}`;function A2(n){try{return localStorage.getItem(Cp(n))}catch{return null}}async function C2(n,e,t){const i=_("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=_("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=fp(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}S2();const ra=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";ra==="editor"?(document.documentElement.classList.add("mode-editor"),mr(()=>import("./editor-Cxf0TeiV.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(co)).catch(n=>jo("Editor failed to start",n))):ra==="scan"?(document.documentElement.classList.add("mode-scan"),mr(()=>import("./scan-zqGcZ7Hd.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(co)).catch(n=>jo("Scan page failed to start",n))):ra==="agent"?mr(()=>import("./console-CHB9SpFC.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(co)).catch(n=>jo("AI Access failed to start",n)):ra==="island"?(document.documentElement.classList.add("mode-island"),mr(()=>import("./island-D2kdTpFH.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(co)).catch(n=>console.error(n))):T2();export{v0 as A,ma as B,et as C,Aa as F,P2 as L,$n as M,As as Q,id as R,L2 as S,i0 as W,f0 as a,I2 as b,mf as c,fu as d,hu as e,Zn as f,cn as g,_ as h,Le as i,ri as j,fp as k,d0 as l,Ty as m,pu as n,o0 as o,Xn as p,ai as q,r0 as r,u0 as s,U2 as t,N2 as u,pM as v,mM as w,zo as x,cc as y,D2 as z};

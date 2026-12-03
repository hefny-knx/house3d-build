const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-BRQgUTTn.js","./editor-j_BiE2LQ.css","./scan-BnW0R6L5.js","./scan-DrPONqNR.css","./console-D-OgeTet.js","./console-keppEKOa.css","./island-CF2rD0LN.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Dp="modulepreload",Ip=function(n,e){return new URL(n,e).href},ju={},mr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=Ip(c,i),c in ju)return;ju[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===c&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":Dp,f||(g.as="script"),g.crossOrigin="",g.href=c,u&&g.setAttribute("nonce",u),document.head.appendChild(g),f)return new Promise((v,p)=>{g.addEventListener("load",v),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},uu="homeassistant";function ln(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const aa=(n,e,t)=>Math.min(t,Math.max(e,n)),Up=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(aa(i,0,255)).toString(16).padStart(2,"0")).join(""),Np=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},Ua=n=>!n||n.state==="unavailable"||n.state==="unknown";function uf(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const Fp=["auto","low","medium","high","turbo"],Op={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function df(n=[]){const e={};for(const[t,i]of Object.entries(Op)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function kp(n){if(Ua(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:aa(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=aa(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=aa(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Up(...e.rgb_color)),t}function Bp(n){if(Ua(n))return null;const e=n.attributes||{},t=uf(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=df(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:Fp.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function zp(n){if(Ua(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const Qu="script.light_soft_fade",Hp=.6;function Gp([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function Vp(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=Gp(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function Wp(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,h={},g=o)=>[g,d,{...r,...h}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const h=Np(e.color);if(h&&(d.rgb_color=h),!Object.keys(d).length&&e.on!==!0)return[];const g=Object.keys(d).length&&s?.[Qu]?Vp(e,i,h,t):null;return g?[["script","turn_on",{entity_id:Qu,variables:{lights:n,to:g,seconds:Hp}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=uf(l.hvac_modes),c=df(l.fan_modes),f=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",h=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",g=e.mode||(d?h:t?.mode)||h,v=u[g]||Object.values(u)[0];v&&f.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(e.target)&&f.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&f.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&f.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&f.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return f}const Vo=new Map;function $p(n){Vo.clear();const e=t=>t?.service===uu&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Vo.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Vo.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function Xp({id:n,patch:e,state:t}){const i=Vo.get(n),s=ln();if(!i?.entity||!s)return;const o=Wp(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const hf=new Set,qp=n=>{hf.add(n)};function Yp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=ln();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of Vo){const f=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,h=t.get(u);if(hf.delete(u)||i||!h||h.s!==f||h.t!==d)if(t.set(u,{s:f,t:d}),c.kind==="light"){const p=kp(f);p&&(a.lights[u]=p,l=!0)}else{const p=f?Bp(f):null,m=p?{...p.ac}:{},y=zp(d);y!=null&&(m.roomTemp=y),Object.keys(m).length&&(a.acs[u]=m,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function Kp(){const n=ln();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:uu,id:i,name:a.friendly_name||i,room:e(i),online:!Ua(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(f=>f!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(f=>["hs","xy","rgb","rgbw","rgbww"].includes(f))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const sc="house3d-data";async function ff(){const n=ln();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:sc}))?.house3d_plan||null}catch{return null}}async function oc(n){const e=ln();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:sc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:sc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function Zp(n){const e=ln();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===uu&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function Jp(n,e){const t=ln();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function jp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=ln()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const rn=n=>ln()?.states?.[n]||null;function ed(n){const e=ln();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function gr(n,e,t={}){const i=ln();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function is(n,e,t={},i=null){const s=ln();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function Qp(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=ln()?.states;if(l)for(const u of i){const c=l[u.distance];let f=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?f/=100:d==="mm"?f/=1e3:d==="ft"&&(f*=.3048);const h={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(f)?Math.round(f*20)/20:null,inBed:o(l[u.inBed])},g=JSON.stringify(h);s.get(u.id)!==g&&(s.set(u.id,g),e(u.id,h))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const rc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],e0=["switch","outlet"],t0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],R2=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],n0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],i0=["curtain","shutter"],s0=n=>t0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),o0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},td=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],r0={switch:1.2,outlet:.3},vr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},a0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},l0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},nd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function c0([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in vr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??l0[o.type])+.04,a=a0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],f=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(f)>r/2||Math.abs(d)>a/2)continue;const h=typeof vr[o.type]=="function"?vr[o.type](o):vr[o.type];(!s||h>s.top)&&(s={type:o.type,top:h})}return s}function id([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,f,d,h,[g,v],p]of u)for(let m=c+.1;m<=f-.1+1e-6;m+=a){const[y,R]=h==="x"?[m,d]:[d,m];if(s(y+g*.06,R+v*.06)||o(y,R))continue;const M=Math.hypot(n-y,e-R);(!r||M<r.d)&&(r={d:M,pos:[Math.round(y*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const sd=["north","south","east","west"];class ac extends Error{}const lc=rc,jo=["tuya","link","sensor"];function u0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ri=n=>!!u0(n),P2={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Bo=["oak","walnut","tile","stone","marble","carpet","paving","grass"],va=.3;function du(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function hu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await ff();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new ac(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new ac(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function L2(){return fu(await hu())}function pn(n,e){if(!n)throw new ac(e)}const _r=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function fu(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(x,S)=>{pn(typeof x=="string"&&x,`${S} is missing an "id"`),pn(!e.has(x),`Duplicate id "${x}"`),e.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=du(n).map(x=>{pn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const S=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,T={id:x.id,name:x.name||x.id,wallHeight:S,elevation:o,wallColor:[x.wallColor,n.wallColor].find(I=>typeof I=="string"&&/^#[0-9a-f]{6}$/i.test(I))||null};return o+=S+va,T}),a=r[0].id,l=(x,S)=>x.level==null?a:(pn(s.has(x.level),`${S} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{t(x.id,"A room"),pn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[S,T,I,F]=x.rect;return pn(I>0&&F>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:S,z:T,w:I,d:F,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),f=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const S=x.partOf?f.get(x.partOf):x;pn(S,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:S.id,part:x.id,name:S.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?S.floor:x.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const d=[...f.values()].map(x=>{const S=u.filter(L=>L.id===x.id),T=Math.min(...S.map(L=>L.x)),I=Math.min(...S.map(L=>L.z)),F=Math.max(...S.map(L=>L.x+L.w)),O=Math.max(...S.map(L=>L.z+L.d));return{id:x.id,name:x.name,x:T,z:I,w:F-T,d:O-I,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),h=new Set(d.map(x=>x.id)),g=new Map(c.map(x=>[x.id,x.partOf||x.id])),v=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,S)=>(pn(_r(x.from)&&_r(x.to),`Opening #${S+1} needs "from" and "to" points`),pn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${S+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${S+1}`)})),m=(n.lights||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};return t(S.id,"A light"),pn(h.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),pn(rc.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${rc.join(", ")})`),pn(_r(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:v.get(S.room),...R(S)}}),y=new Set(m.map(x=>x.id));for(const x of m)pn(!x.poweredBy||y.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),pn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function R(x){const S=e0.includes(x.type),T=!!(x.link?.id||x.tuya?.deviceId),I=i0.includes(x.type),F={plate:S,dumb:!S&&!I&&!T&&(!!x.poweredBy||td.includes(x.type)),device:td.includes(x.type),poweredBy:x.poweredBy||null};if(S){F.capabilities=[];const O=id(x.pos,u.filter(L=>L.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot),F.y=x.y??r0[x.type]}if(n0.includes(x.type)){const O=id(x.pos,u.filter(L=>L.id===x.room),p);O&&O.d<.6&&(F.pos=O.pos,F.rot=O.rot)}if((F.dumb||F.device)&&!I&&(F.capabilities=[]),I&&(F.cover=!0),x.type==="tv"&&(F.color=x.color||"#7fb0ff"),x.type==="washer"&&(F.color=x.color||"#9cc8ff"),x.type==="dryer"&&(F.color=x.color||"#ffb27a"),x.type==="bike"&&(F.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(F.color=x.color||"#4dff9a"),nd[x.type]&&x.ySnap!==!1){const O=c0(x.pos,n.furniture||[],x.level);O&&(F.surface=O,F.y=Math.round((O.top+nd[x.type](x))*1e3)/1e3)}return F}const M=(n.acs||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};t(S.id,"An AC"),pn(h.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),pn(_r(S.pos),`AC "${S.id}" needs "pos": [x, z]`),pn(sd.includes(S.wall),`AC "${S.id}" needs "wall": one of ${sd.join(", ")}`);const T=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",I=n.wallHeight??2.6,F={thermostat:1.5,cassette:I,ducted:I,floor:0,ac:2.2}[T];return{...S,name:S.name||S.id,type:T,y:S.y??F,min:S.min??16,max:S.max??30,level:v.get(S.room)}}),A=(n.scenes||[]).map(x=>(pn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),P=(n.furniture||[]).map((x,S)=>{const T=l(x,`Furniture #${S+1}`),I=r.find(F=>F.id===T).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:T,height:I+va}:{...x,level:T}}),B=x=>({minX:Math.min(...x.map(S=>S.x)),minZ:Math.min(...x.map(S=>S.z)),maxX:Math.max(...x.map(S=>S.x+S.w)),maxZ:Math.max(...x.map(S=>S.z+S.d))}),b=B(d);for(const x of r){const S=d.filter(T=>T.level===x.id);x.bounds=S.length?B(S):b}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:P,lights:m,acs:M,scenes:A,bounds:b}}const D2=!1,od=new URLSearchParams(location.search),d0=od.get("platform")||(od.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Zn=d0==="ios",pf=()=>!!ln();function I2(){}function U2(){}const ai=window.house=window.house||{};async function h0(n,e={}){if(n==="command")return Xp(e);if(n==="services.info")return{homeassistant:{connected:pf(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Kp(),errors:{}};if(n==="savePlan")return await oc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const rd="house-control:state:v1",mf=["cool","heat","dry","fan","auto"],gf=["auto","low","medium","high","turbo"],f0=["swing","l1","l2","l3","l4","l5","off"],Ja=(n,e,t)=>Math.min(t,Math.max(e,n));function p0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const vf=n=>!n.plate&&!n.dumb&&!n.device,ja=n=>vf(n)&&!n.critical;function m0(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function g0(n){const e=new Set,t=new Map(n.lights.map(L=>[L.id,L])),i=new Map(n.acs.map(L=>[L.id,L])),s={lights:{},acs:{},scene:null};for(const L of n.lights)s.lights[L.id]=p0(L);for(const L of n.acs)s.acs[L.id]=m0(L,n.outdoorTemp);const o={};let r=!1;try{const L=JSON.parse(localStorage.getItem(rd)||"null");if(L&&L.home===n.name){for(const[k,E]of Object.entries(L.lights||{}))s.lights[k]&&Object.assign(s.lights[k],E);for(const[k,E]of Object.entries(L.acs||{}))s.acs[k]&&Object.assign(s.acs[k],E);for(const[k,E]of Object.entries(L.features||{}))s.acs[k]&&(o[k]=E);s.scene=L.scene||null,r=!0}}catch{}for(const L of n.lights)s0(L)&&Object.assign(s.lights[L.id],o0(L));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(rd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(L=>L.dumb&&L.poweredBy);function c(){for(const L of u)s.lights[L.id].on=!!s.lights[L.poweredBy]?.on}function f(L){c();for(const k of e)k(L);L.type!=="tick"&&(l(),F(),L.adopted||(s.lights,s.acs,s.scene,L.source??O.source,void 0))}const d={light:300,ac:900},h=new Map,g={light:2500,ac:6e3},v=new Map,p=L=>typeof L=="string"&&/^#[0-9a-f]{6}$/i.test(L)?[1,3,5].map(k=>parseInt(L.slice(k,k+2),16)):null,m=(L,k,E)=>{if(L===k)return!0;if(typeof L=="number"&&typeof k=="number")return Math.abs(L-k)<(E==="temp"?60:E==="target"?.5:.015);const U=p(L),N=p(k);return!!(U&&N&&U.every(($,z)=>Math.abs($-N[z])<=8))};function y(L,k){const E=v.get(L)||{want:{},timer:0};Object.assign(E.want,k),clearTimeout(E.timer),E.timer=0,v.set(L,E)}function R(L,k){const E=v.get(k);E&&(clearTimeout(E.timer),E.timer=setTimeout(()=>{v.get(k)===E&&v.delete(k),O.onSettled?.(k)},g[L]))}function M(L,k){const E=v.get(L);if(!E)return k;const U={};for(const[N,$]of Object.entries(k))N in E.want?m($,E.want[N],N)&&(delete E.want[N],U[N]=$):U[N]=$;return U}function A(L,k,E){if(!pf())return Promise.resolve();const U=L==="light"?s.lights[k]:s.acs[k],N=h0("command",{id:k,patch:E,state:{...U}});return Promise.race([N,new Promise($=>setTimeout($,2e4))])}function P(L,k,E,U){const N=h.get(k);if(N){N.pending={...N.pending,...E},N.before={...U,...N.before};return}const $={pending:null,before:null};h.set(k,$),B(L,k,E,U,$)}function B(L,k,E,U,N){const $=performance.now();A(L,k,E).catch(z=>b(L,k,E,U,N,z)).then(()=>setTimeout(()=>{if(!N.pending){h.delete(k),R(L,k);return}const[z,oe]=[N.pending,N.before];N.pending=N.before=null,B(L,k,z,oe,N)},Math.max(0,d[L]-(performance.now()-$))))}function b(L,k,E,U,N,$){const z=L==="light"?s.lights[k]:s.acs[k];let oe=!1;for(const ae of $.detail?.failed||Object.keys(E))if(ae in E){if(N.pending&&ae in N.pending){N.before[ae]=U[ae];continue}z[ae]===E[ae]&&(z[ae]=U[ae],oe=!0)}oe&&f({type:L,id:k,reverted:!0}),O.onDeviceError?.(k,$.message)}function x(L,k){const E=t.get(L).capabilities,U={};return"on"in k&&(U.on=!!k.on),"brightness"in k&&E.includes("brightness")&&(U.brightness=Ja(k.brightness,.05,1)),"temp"in k&&E.includes("temp")&&(U.temp=Ja(k.temp,2200,6500),U.color=null),"color"in k&&E.includes("color")&&(U.color=k.color),U}function S(L,k,{remote:E=!1}={}){const U=s.lights[L];if(!U)return!1;const N=x(L,k),$=Object.fromEntries(Object.entries(N).filter(([oe,ae])=>U[oe]!==ae));if(!E&&t.get(L).tuya?.sceneSwitch&&"on"in N&&($.on=N.on),!Object.keys($).length)return!1;const z=Object.fromEntries(Object.keys($).map(oe=>[oe,U[oe]]));return Object.assign(U,N),E||(y(L,$),P("light",L,$,z)),!0}function T(L,k,{remote:E=!1}={}){const U=s.acs[L],N=i.get(L);if(!U)return!1;const $={...k};"target"in $&&($.target=Ja(Math.round($.target),N.min,N.max)),!E&&$.on===!0&&!U.on&&($.idle=!1);const z=Object.fromEntries(Object.entries($).filter(([Xe,Y])=>U[Xe]!==Y));if(!Object.keys(z).length)return!1;const oe=Object.fromEntries(Object.keys(z).map(Xe=>[Xe,U[Xe]]));Object.assign(U,$);const{roomTemp:ae,idle:Te,...Ce}=z;return!E&&Object.keys(Ce).length&&(y(L,Ce),P("ac",L,Ce,oe)),!0}function I(L,k="lights"){const E=L[k]||{},U=Object.keys(k==="lights"?s.lights:s.acs),N=$=>k==="lights"?ja(t.get($))?E["*"]?.on:void 0:i.get($)?.critical?void 0:E["*"]?.on;return U.filter($=>(E[$]?.on??N($))===!0)}function F(){const L=Object.entries(s.lights).filter(([E])=>vf(t.get(E))).map(([,E])=>E),k=Object.entries(s.acs).filter(([,E])=>E.on);return{lightsOn:L.filter(E=>E.on).length,lightsTotal:L.length,acOn:k.length,acTarget:k.length?k[0][1].target:null,acMode:k.length?k[0][1].mode:null}}const O={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:F,onDeviceError:null,source:null,acFeatures(L){return o[L]||{modes:mf,fans:gf,sleep:!0,eco:!0,swing:!0}},on(L){return e.add(L),()=>e.delete(L)},setLight(L,k){const E=t.get(L);if(E?.dumb){E.poweredBy&&"on"in k&&O.setLight(E.poweredBy,{on:k.on});return}S(L,k)&&(s.scene=null,f({type:"light",id:L}))},toggleLight(L){O.setLight(L,{on:!s.lights[L].on})},setAllLights(L){let k=!1;for(const E of Object.keys(s.lights))ja(t.get(E))&&(k=S(E,{on:L})||k);k&&(s.scene=null,f({type:"bulk"}))},setAC(L,k){T(L,k)&&f({type:"ac",id:L})},sceneActive(L){const k=n.scenes.find(E=>E.id===L);return k?.toggle?I(k).some(E=>s.lights[E]?.on):s.scene===L},applyScene(L){const k=n.scenes.find(E=>E.id===L);if(k){if(k.toggle&&O.sceneActive(L)){for(const E of I(k))S(E,{on:!1});for(const E of I(k,"acs"))T(E,{on:!1});s.scene===L&&(s.scene=null),f({type:"bulk"});return}for(const E of Object.keys(s.lights)){if(t.get(E).dumb)continue;const U={...ja(t.get(E))?k.lights["*"]||{}:{},...k.lights[E]||{}};!("color"in U)&&"temp"in U&&(U.color=null),S(E,U)}for(const E of Object.keys(s.acs)){const U={...i.get(E).critical?{}:k.acs["*"]||{},...k.acs[E]||{}};Object.keys(U).length&&T(E,U)}s.scene=L,f({type:"bulk",scene:L})}},share(){s.lights,s.acs,s.scene},adopt(L){let k=!1;for(const[U,N]of Object.entries(L.lights||{}))k=S(U,N,{remote:!0})||k;for(const[U,N]of Object.entries(L.acs||{}))k=T(U,N,{remote:!0})||k;const E=L.scene??null;E!==s.scene&&(s.scene=E,k=!0),k&&f({type:"bulk",remote:!0,adopted:!0,source:L.source||null})},applyRemote(L){let k=!1;for(const[E,U]of Object.entries(L.lights||{}))k=S(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(L.acs||{}))k=T(E,M(E,U),{remote:!0})||k;for(const[E,U]of Object.entries(L.features||{}))!s.acs[E]||JSON.stringify(o[E])===JSON.stringify(U)||(o[E]=U,k=!0);k&&f({type:"bulk",remote:!0})}};return setInterval(()=>{let L=!1;for(const[k,E]of Object.entries(s.acs)){const U=i.get(k);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),$=E.on&&E.mode!=="fan"?E.target:N,z=E.on?.2:.1,oe=Math.abs($-E.roomTemp)<=z?$:E.roomTemp+Math.sign($-E.roomTemp)*z;oe!==E.roomTemp&&(E.roomTemp=Math.round(oe*10)/10,L=!0)}if(L){for(const k of e)k({type:"tick"});l()}},3e3),O}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pu="186",v0=0,ad=1,_0=2,Wo=1,x0=2,zo=3,As=0,ei=1,ui=2,Fi=0,$o=1,_a=2,ld=3,cd=4,y0=5,oo=100,M0=101,b0=102,S0=103,w0=104,E0=200,T0=201,A0=202,C0=203,_f=204,xf=205,R0=206,P0=207,L0=208,D0=209,I0=210,U0=211,N0=212,F0=213,O0=214,cc=0,uc=1,dc=2,Qo=3,hc=4,fc=5,pc=6,mc=7,yf=0,k0=1,B0=2,Oi=0,mu=1,gu=2,vu=3,Na=4,_u=5,xu=6,yu=7,Mf=300,Cs=301,ho=302,Qa=303,el=304,Fa=306,xa=1e3,Zi=1001,gc=1002,Rn=1003,z0=1004,xr=1005,vn=1006,tl=1007,Ss=1008,oi=1009,bf=1010,Sf=1011,er=1012,Mu=1013,ki=1014,Ii=1015,kn=1016,bu=1017,Su=1018,tr=1020,wf=35902,Ef=35899,Tf=1021,Af=1022,yi=1023,es=1026,ws=1027,Cf=1028,wu=1029,Rs=1030,Eu=1031,Tu=1033,la=33776,ca=33777,ua=33778,da=33779,vc=35840,_c=35841,xc=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,wc=37488,Ec=37489,ya=37490,Tc=37491,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Lc=37812,Dc=37813,Ic=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,kc=37819,Bc=37820,zc=37821,Hc=36492,Gc=36494,Vc=36495,Wc=36283,$c=36284,Ma=36285,Xc=36286,H0=3200,qc=0,G0=1,ds="",gn="srgb",ba="srgb-linear",Sa="linear",Yt="srgb",nl=7680,V0=519,W0=512,$0=513,X0=514,Au=515,q0=516,Y0=517,Cu=518,K0=519,Rf=35044,ud=35048,dd="300 es",Ui=2e3,nr=2001;function Z0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){const n=wa("canvas");return n.style.display="block",n}const hd={};function Ea(...n){const e="THREE."+n.shift();console.log(e,...n)}function Pf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=Pf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ht(...n){n=Pf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function co(...n){const e=n.join(" ");e in hd||(hd[e]=!0,xt(...n))}function j0(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Q0={[cc]:uc,[dc]:pc,[hc]:mc,[Qo]:fc,[uc]:cc,[pc]:dc,[mc]:hc,[fc]:Qo};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fd=1234567;const Xo=Math.PI/180,fo=180/Math.PI;function Ji(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function em(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tm(n,e,t){return n!==e?(t-n)/(e-n):0}function qo(n,e,t){return(1-t)*n+t*e}function nm(n,e,t,i){return qo(n,e,1-Math.exp(-t*i))}function im(n,e=1){return e-Math.abs(Ru(n,e*2)-e)}function sm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function am(n,e){return n+Math.random()*(e-n)}function lm(n){return n*(.5-Math.random())}function cm(n){n!==void 0&&(fd=n);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function um(n){return n*Xo}function dm(n){return n*fo}function hm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mm(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),f=o((e-i)/2),d=r((e-i)/2),h=o((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*f,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*f,a*u);break;case"ZXZ":n.set(l*f,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*h,a*u);break;case"YXY":n.set(l*h,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*h,a*c,a*u);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ts={DEG2RAD:Xo,RAD2DEG:fo,generateUUID:Ji,clamp:Et,euclideanModulo:Ru,mapLinear:em,inverseLerp:tm,lerp:qo,damp:nm,pingpong:im,smoothstep:sm,smootherstep:om,randInt:rm,randFloat:am,randFloatSpread:lm,seededRandom:cm,degToRad:um,radToDeg:dm,isPowerOfTwo:hm,ceilPowerOfTwo:fm,floorPowerOfTwo:pm,setQuaternionFromProperEuler:mm,normalize:Kt,denormalize:xi};class rt{static{rt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class go{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],d=o[r+0],h=o[r+1],g=o[r+2],v=o[r+3];if(f!==v||l!==d||u!==h||c!==g){let p=l*d+u*h+c*g+f*v;p<0&&(d=-d,h=-h,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){const y=Math.acos(p),R=Math.sin(y);m=Math.sin(m*y)/R,a=Math.sin(a*y)/R,l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a}else{l=l*m+d*a,u=u*m+h*a,c=c*m+g*a,f=f*m+v*a;const y=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=y,u*=y,c*=y,f*=y}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],f=o[r],d=o[r+1],h=o[r+2],g=o[r+3];return e[t]=a*g+c*f+l*h-u*d,e[t+1]=l*g+c*d+u*f-a*h,e[t+2]=u*g+c*h+a*d-l*f,e[t+3]=c*g-a*f-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),f=a(o/2),d=l(i/2),h=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"YXZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"ZXY":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"ZYX":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"YZX":this._x=d*c*f+u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f-d*h*g;break;case"XZY":this._x=d*c*f-u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f+d*h*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(o-u)*h,this._z=(r-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(c-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+u)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(o-u)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(r-s)/h,this._x=(o+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+l*u+r*f-a*c,this.y=i+l*c+a*u-o*f,this.z=s+l*f+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const il=new X,pd=new go;class wt{static{wt.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],R=s[4],M=s[7],A=s[2],P=s[5],B=s[8];return o[0]=r*v+a*y+l*A,o[3]=r*p+a*R+l*P,o[6]=r*m+a*M+l*B,o[1]=u*v+c*y+f*A,o[4]=u*p+c*R+f*P,o[7]=u*m+c*M+f*B,o[2]=d*v+h*y+g*A,o[5]=d*p+h*R+g*P,o[8]=d*m+h*M+g*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*r-a*u,d=a*l-c*o,h=u*o-r*l,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*u-c*i)*v,e[2]=(a*i-s*r)*v,e[3]=d*v,e[4]=(c*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=h*v,e[7]=(i*l-u*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sl=new wt,md=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){const n={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Yt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Yt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ba]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const Nt=gm();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fs;class vm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=wa("canvas")),Fs.width=e.width,Fs.height=e.height;const s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ji(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _m=0;class Pu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ol(s[r].image)):o.push(ol(s[r]))}else o=ol(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let xm=0;const rl=new X;class Pn extends Ds{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=Zi,s=Zi,o=vn,r=Ss,a=yi,l=oi,u=Pn.DEFAULT_ANISOTROPY,c=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ji(),this.name="",this.source=new Pu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Mf;Pn.DEFAULT_ANISOTROPY=1;class jt{static{jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],h=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(u+1)/2,M=(h+1)/2,A=(m+1)/2,P=(c+d)/4,B=(f+v)/4,b=(g+p)/4;return R>M&&R>A?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=B/i):M>A?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=P/s,o=b/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=B/o,s=b/o),this.set(i,s,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-v)/y,this.z=(d-c)/y,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ym extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Pn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends ym{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Lf extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mm extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qt{static{Qt.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p)}set(e,t,i,s,o,r,a,l,u,c,f,d,h,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=u,m[6]=c,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),o=1/Os.setFromMatrixColumn(e,1).length(),r=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=h+g*u,t[5]=d-v*u,t[9]=-a*l,t[2]=v-d*u,t[6]=g+h*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d+v*a,t[4]=g*a-h,t[8]=r*u,t[1]=r*f,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,h=l*f,g=u*c,v=u*f;t[0]=d-v*a,t[4]=-r*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=v-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,h=r*f,g=a*c,v=a*f;t[0]=l*c,t[4]=g*u-h,t[8]=d*u+v,t[1]=l*f,t[5]=v*u+d,t[9]=h*u-g,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=v-d*f,t[8]=g*f+h,t[1]=f,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=h*f+g,t[10]=d-v*f}else if(e.order==="XZY"){const d=r*l,h=r*u,g=a*l,v=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+v,t[5]=r*c,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*c,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Sm)}lookAt(e,t,i){const s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ss.crossVectors(i,ni),ss.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ss.crossVectors(i,ni)),ss.normalize(),yr.crossVectors(ni,ss),s[0]=ss.x,s[4]=yr.x,s[8]=ni.x,s[1]=ss.y,s[5]=yr.y,s[9]=ni.y,s[2]=ss.z,s[6]=yr.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],R=i[7],M=i[11],A=i[15],P=s[0],B=s[4],b=s[8],x=s[12],S=s[1],T=s[5],I=s[9],F=s[13],O=s[2],L=s[6],k=s[10],E=s[14],U=s[3],N=s[7],$=s[11],z=s[15];return o[0]=r*P+a*S+l*O+u*U,o[4]=r*B+a*T+l*L+u*N,o[8]=r*b+a*I+l*k+u*$,o[12]=r*x+a*F+l*E+u*z,o[1]=c*P+f*S+d*O+h*U,o[5]=c*B+f*T+d*L+h*N,o[9]=c*b+f*I+d*k+h*$,o[13]=c*x+f*F+d*E+h*z,o[2]=g*P+v*S+p*O+m*U,o[6]=g*B+v*T+p*L+m*N,o[10]=g*b+v*I+p*k+m*$,o[14]=g*x+v*F+p*E+m*z,o[3]=y*P+R*S+M*O+A*U,o[7]=y*B+R*T+M*L+A*N,o[11]=y*b+R*I+M*k+A*$,o[15]=y*x+R*F+M*E+A*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],h=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*h-u*d,R=a*h-u*f,M=a*d-l*f,A=r*h-u*c,P=r*d-l*c,B=r*f-a*c;return t*(v*y-p*R+m*M)-i*(g*y-p*A+m*P)+s*(g*R-v*A+m*B)-o*(g*M-v*P+p*B)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],h=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*a-i*r,R=t*l-s*r,M=t*u-o*r,A=i*l-s*a,P=i*u-o*a,B=s*u-o*l,b=c*v-f*g,x=c*p-d*g,S=c*m-h*g,T=f*p-d*v,I=f*m-h*v,F=d*m-h*p,O=y*F-R*I+M*T+A*S-P*x+B*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=(a*F-l*I+u*T)*L,e[1]=(s*I-i*F-o*T)*L,e[2]=(v*B-p*P+m*A)*L,e[3]=(d*P-f*B-h*A)*L,e[4]=(l*S-r*F-u*x)*L,e[5]=(t*F-s*S+o*x)*L,e[6]=(p*M-g*B-m*R)*L,e[7]=(c*B-d*M+h*R)*L,e[8]=(r*I-a*S+u*b)*L,e[9]=(i*S-t*I-o*b)*L,e[10]=(g*P-v*M+m*y)*L,e[11]=(f*M-c*P-h*y)*L,e[12]=(a*x-r*T-l*b)*L,e[13]=(t*T-i*x+s*b)*L,e[14]=(v*R-g*A-p*y)*L,e[15]=(c*A-f*R+d*y)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,f=a+a,d=o*u,h=o*c,g=o*f,v=r*c,p=r*f,m=a*f,y=l*u,R=l*c,M=l*f,A=i.x,P=i.y,B=i.z;return s[0]=(1-(v+m))*A,s[1]=(h+M)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(h-M)*P,s[5]=(1-(d+m))*P,s[6]=(p+y)*P,s[7]=0,s[8]=(g+R)*B,s[9]=(p-y)*B,s[10]=(1-(d+v))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Os.set(s[0],s[1],s[2]).length();const a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();o<0&&(r=-r),pi.copy(this);const u=1/r,c=1/a,f=1/l;return pi.elements[0]*=u,pi.elements[1]*=u,pi.elements[2]*=u,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Ui,l=!1){const u=this.elements,c=2*o/(t-e),f=2*o/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(l)g=o/(r-o),v=r*o/(r-o);else if(a===Ui)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===nr)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ui,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(l)g=1/(r-o),v=r/(r-o);else if(a===Ui)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===nr)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Os=new X,pi=new Qt,bm=new X(0,0,0),Sm=new X(1,1,1),ss=new X,yr=new X,ni=new X,vd=new Qt,_d=new go;class hs{constructor(e=0,t=0,i=0,s=hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,h),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hs.DEFAULT_ORDER="XYZ";let Lu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0;const xd=new X,ks=new go,Hi=new Qt,Mr=new X,wo=new X,Em=new X,Tm=new go,yd=new X(1,0,0),Md=new X(0,1,0),bd=new X(0,0,1),Sd={type:"added"},Am={type:"removed"},Bs={type:"childadded",child:null},al={type:"childremoved",child:null};class xn extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new X,t=new hs,i=new go,s=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new wt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(wo,Mr,this.up):Hi.lookAt(Mr,wo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Hi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),f=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new X(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cm={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(u,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),h=.02,g=.005;u.inputState.pinching&&d>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},br={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=Ru(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=cl(r,o,e+1/3),this.g=cl(r,o,e),this.b=cl(r,o,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(o){o!==void 0&&parseFloat(o)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Nt.workingToColorSpace(Un.copy(this),e),Math.round(Et(Un.r*255,0,255))*65536+Math.round(Et(Un.g*255,0,255))*256+Math.round(Et(Un.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,o=Un.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const f=r-a;switch(u=c<=.5?f/(r+a):f/(2-r-a),r){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=gn){Nt.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,s=Un.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(br);const i=qo(os.h,br.h,t),s=qo(os.s,br.s,t),o=qo(os.l,br.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new et;et.NAMES=Df;class Rm extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new X,Gi=new X,ul=new X,Vi=new X,zs=new X,Hs=new X,wd=new X,dl=new X,hl=new X,fl=new X,pl=new jt,ml=new jt,gl=new jt;class di{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){mi.subVectors(s,t),Gi.subVectors(i,t),ul.subVectors(e,t);const r=mi.dot(mi),a=mi.dot(Gi),l=mi.dot(ul),u=Gi.dot(Gi),c=Gi.dot(ul),f=r*u-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,h=(u*l-a*c)*d,g=(r*c-a*l)*d;return o.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vi.x),l.addScaledVector(r,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,i),gl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(pl,o.x),r.addScaledVector(ml,o.y),r.addScaledVector(gl,o.z),r}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Gi.subVectors(e,t),mi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return di.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;zs.subVectors(s,i),Hs.subVectors(o,i),dl.subVectors(e,i);const l=zs.dot(dl),u=Hs.dot(dl);if(l<=0&&u<=0)return t.copy(i);hl.subVectors(e,s);const c=zs.dot(hl),f=Hs.dot(hl);if(c>=0&&f<=c)return t.copy(s);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(zs,r);fl.subVectors(e,o);const h=zs.dot(fl),g=Hs.dot(fl);if(g>=0&&h<=g)return t.copy(o);const v=h*u-l*g;if(v<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Hs,a);const p=c*g-h*f;if(p<=0&&f-c>=0&&h-g>=0)return wd.subVectors(o,s),a=(f-c)/(f-c+(h-g)),t.copy(s).addScaledVector(wd,a);const m=1/(p+v+d);return r=v*m,a=d*m,t.copy(i).addScaledVector(zs,r).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),wr.subVectors(this.max,Eo),Gs.subVectors(e.a,Eo),Vs.subVectors(e.b,Eo),Ws.subVectors(e.c,Eo),rs.subVectors(Vs,Gs),as.subVectors(Ws,Vs),ps.subVectors(Gs,Ws);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-ps.z,ps.y,rs.z,0,-rs.x,as.z,0,-as.x,ps.z,0,-ps.x,-rs.y,rs.x,0,-as.y,as.x,0,-ps.y,ps.x,0];return!vl(t,Gs,Vs,Ws,wr)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Gs,Vs,Ws,wr))?!1:(Er.crossVectors(rs,as),t=[Er.x,Er.y,Er.z],vl(t,Gs,Vs,Ws,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new X,new X,new X,new X,new X,new X,new X,new X],gi=new X,Sr=new bi,Gs=new X,Vs=new X,Ws=new X,rs=new X,as=new X,ps=new X,Eo=new X,wr=new X,Er=new X,ms=new X;function vl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ms.fromArray(n,o);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),u=t.dot(ms),c=i.dot(ms);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const mn=new X,Tr=new rt;let Pm=0;class Qn extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),o=Kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class If extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Uf extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lm=new bi,To=new X,_l=new X;class ar{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);const t=To.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(_l)),this.expandByPoint(To.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Dm=0;const li=new Qt,xl=new xn,$s=new X,ii=new bi,Ao=new bi,wn=new X;class hn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?Uf:If)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new wt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];ii.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ii.min,Ao.min),ii.expandByPoint(wn),wn.addVectors(ii.max,Ao.max),ii.expandByPoint(wn)):(ii.expandByPoint(Ao.min),ii.expandByPoint(Ao.max))}ii.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)wn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)wn.fromBufferAttribute(a,u),l&&($s.fromBufferAttribute(e,u),wn.add($s)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new X,l[b]=new X;const u=new X,c=new X,f=new X,d=new rt,h=new rt,g=new rt,v=new X,p=new X;function m(b,x,S){u.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,S),d.fromBufferAttribute(o,b),h.fromBufferAttribute(o,x),g.fromBufferAttribute(o,S),c.sub(u),f.sub(u),h.sub(d),g.sub(d);const T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),p.copy(f).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(T),a[b].add(v),a[x].add(v),a[S].add(v),l[b].add(p),l[x].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,x=y.length;b<x;++b){const S=y[b],T=S.start,I=S.count;for(let F=T,O=T+I;F<O;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const R=new X,M=new X,A=new X,P=new X;function B(b){A.fromBufferAttribute(s,b),P.copy(A);const x=a[b];R.copy(x),R.sub(A.multiplyScalar(A.dot(x))).normalize(),M.crossVectors(P,x);const T=M.dot(l[b])<0?-1:1;r.setXYZW(b,R.x,R.y,R.z,T)}for(let b=0,x=y.length;b<x;++b){const S=y[b],T=S.start,I=S.count;for(let F=T,O=T+I;F<O;F+=3)B(e.getX(F+0)),B(e.getX(F+1)),B(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,u=new X,c=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),f.subVectors(s,o),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let h=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*c;for(let m=0;m<c;m++)d[g++]=u[h++]}return new Qn(d,c,f)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const h=u[f];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],f=o[u];for(let d=0,h=f.length;d<h;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const f=r[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Gn=new X;class Ni{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),o=Kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ni(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const yl=new X,Im=new X,Um=new wt;class us{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=yl.subVectors(i,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(yl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Um.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nm=0;class vo extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=$o,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=xf,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new us().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ir extends vo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xs;const Co=new X,qs=new X,Ys=new X,Ks=new rt,Ro=new rt,Ff=new Qt,Ar=new X,Po=new X,Cr=new X,Ed=new rt,Ml=new rt,Td=new rt;class Ta extends xn{constructor(e=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nf(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new Ni(i,3,0,!1)),Xs.setAttribute("uv",new Ni(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Rr(Ar.set(-.5,-.5,0),Ys,r,qs,s,o),Rr(Po.set(.5,-.5,0),Ys,r,qs,s,o),Rr(Cr.set(.5,.5,0),Ys,r,qs,s,o),Ed.set(0,0),Ml.set(1,0),Td.set(1,1);let a=e.ray.intersectTriangle(Ar,Po,Cr,!1,Co);if(a===null&&(Rr(Po.set(-.5,.5,0),Ys,r,qs,s,o),Ml.set(0,1),a=e.ray.intersectTriangle(Ar,Cr,Po,!1,Co),a===null))return;const l=e.ray.origin.distanceTo(Co);l<e.near||l>e.far||t.push({distance:l,point:Co.clone(),uv:di.getInterpolation(Co,Ar,Po,Cr,Ed,Ml,Td,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rr(n,e,t,i,s,o){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ro.x=o*Ks.x-s*Ks.y,Ro.y=s*Ks.x+o*Ks.y):Ro.copy(Ks),n.copy(e),n.x+=Ro.x,n.y+=Ro.y,n.applyMatrix4(Ff)}const $i=new X,bl=new X,Pr=new X,Lr=new X;class Of{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bl.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(bl);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Pr),a=Lr.dot(this.direction),l=-Lr.dot(Pr),u=Lr.lengthSq(),c=Math.abs(1-r*r);let f,d,h,g;if(c>0)if(f=r*l-a,d=r*a-l,g=o*c,f>=0)if(d>=-g)if(d<=g){const v=1/c;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*l)+u}else d=o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d=-o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+u):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+u);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bl).addScaledVector(Pr,d),h}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);const i=$i.dot(this.direction),s=$i.dot($i)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-r.x,d=e.y-r.y,h=e.z-r.z,g=t.x-r.x,v=t.y-r.y,p=t.z-r.z,m=i.x-r.x,y=i.y-r.y,R=i.z-r.z,M=Math.abs(l),A=Math.abs(u),P=Math.abs(c);let B,b,x,S,T,I,F,O,L,k,E,U;if(M>=A&&M>=P?(x=l,I=f,L=g,U=m,l>=0?(B=u,b=c,S=d,T=h,F=v,O=p,k=y,E=R):(B=c,b=u,S=h,T=d,F=p,O=v,k=R,E=y)):A>=P?(x=u,I=d,L=v,U=y,u>=0?(B=c,b=l,S=h,T=f,F=p,O=g,k=R,E=m):(B=l,b=c,S=f,T=h,F=g,O=p,k=m,E=R)):(x=c,I=h,L=p,U=R,c>=0?(B=l,b=u,S=f,T=d,F=g,O=v,k=m,E=y):(B=u,b=l,S=d,T=f,F=v,O=g,k=y,E=m)),x===0)return null;const N=B/x,$=b/x,z=1/x,oe=S-N*I,ae=T-$*I,Te=F-N*L,Ce=O-$*L,Xe=k-N*U,Y=E-$*U,Z=Xe*Ce-Y*Te,ye=oe*Y-ae*Xe,Qe=Te*ae-Ce*oe;if(s){if(Z<0||ye<0||Qe<0)return null}else if((Z<0||ye<0||Qe<0)&&(Z>0||ye>0||Qe>0))return null;const Ue=Z+ye+Qe;if(Ue===0)return null;const yt=z*(Z*I+ye*L+Qe*U);return(Ue>0?yt<0:yt>0)?null:this.at(yt/Ue,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ad=new Qt,gs=new Of,Dr=new ar,Cd=new X,Ir=new X,Ur=new X,Nr=new X,Sl=new X,Fr=new X,Rd=new X,Or=new X;class ft extends xn{constructor(e=new hn,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Fr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],f=o[l];c!==0&&(Sl.fromBufferAttribute(f,e),r?Fr.addScaledVector(Sl,c):Fr.addScaledVector(Sl.sub(t),c))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(o),gs.copy(e.ray).recast(e.near),!(Dr.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Dr,Cd)===null||gs.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Ad.copy(o).invert(),gs.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,f=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=a.getX(M),B=a.getX(M+1),b=a.getX(M+2);s=kr(this,m,e,i,u,c,f,P,B,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,h.start),R=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,A=R;M<A;M+=3){const P=M,B=M+1,b=M+2;s=kr(this,m,e,i,u,c,f,P,B,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){const y=p,R=p+1,M=p+2;s=kr(this,r,e,i,u,c,f,y,R,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Fm(n,e,t,i,s,o,r,a){let l;if(e.side===ei?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===As,a),l===null)return null;Or.copy(a),Or.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Or);return u<t.near||u>t.far?null:{distance:u,point:Or.clone(),object:n}}function kr(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Ir),n.getVertexPosition(l,Ur),n.getVertexPosition(u,Nr);const c=Fm(n,e,t,i,Ir,Ur,Nr,Rd);if(c){const f=new X;di.getBarycoord(Rd,Ir,Ur,Nr,f),s&&(c.uv=di.getInterpolatedAttribute(s,a,l,u,f,new rt)),o&&(c.uv1=di.getInterpolatedAttribute(o,a,l,u,f,new rt)),r&&(c.normal=di.getInterpolatedAttribute(r,a,l,u,f,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};di.getNormal(Ir,Ur,Nr,d.normal),c.face=d,c.barycoord=f}return c}class Om extends Pn{constructor(e=null,t=1,i=1,s,o,r,a,l,u=Rn,c=Rn,f,d){super(null,r,a,l,u,c,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vs=new ar,km=new rt(.5,.5),Br=new X;class Du{constructor(e=new us,t=new us,i=new us,s=new us,o=new us,r=new us){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],f=o[5],d=o[6],h=o[7],g=o[8],v=o[9],p=o[10],m=o[11],y=o[12],R=o[13],M=o[14],A=o[15];if(s[0].setComponents(u-r,h-c,m-g,A-y).normalize(),s[1].setComponents(u+r,h+c,m+g,A+y).normalize(),s[2].setComponents(u+a,h+f,m+v,A+R).normalize(),s[3].setComponents(u-a,h-f,m-v,A-R).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,h-d,m-p,A-M).normalize();else if(s[4].setComponents(u-l,h-d,m-p,A-M).normalize(),t===Ui)s[5].setComponents(u+l,h+d,m+p,A+M).normalize();else if(t===nr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=km.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bm extends Pn{constructor(e,t,i,s,o=vn,r=vn,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const c=this;function f(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class kf extends Pn{constructor(e=[],t=Cs,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Is extends Pn{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sr extends Pn{constructor(e,t,i=ki,s,o,r,a=Rn,l=Rn,u,c=es,f=1){if(c!==es&&c!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zm extends sr{constructor(e,t=ki,i=Cs,s,o,r=Rn,a=Rn,l,u=es){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bf extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends hn{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(f,2));function g(v,p,m,y,R,M,A,P,B,b,x){const S=M/B,T=A/b,I=M/2,F=A/2,O=P/2,L=B+1,k=b+1;let E=0,U=0;const N=new X;for(let $=0;$<k;$++){const z=$*T-F;for(let oe=0;oe<L;oe++){const ae=oe*S-I;N[v]=ae*y,N[p]=z*R,N[m]=O,u.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=P>0?1:-1,c.push(N.x,N.y,N.z),f.push(oe/B),f.push(1-$/b),E+=1}}for(let $=0;$<b;$++)for(let z=0;z<B;z++){const oe=d+z+L*$,ae=d+z+L*($+1),Te=d+(z+1)+L*($+1),Ce=d+(z+1)+L*$;l.push(oe,ae,Ce),l.push(ae,Te,Ce),U+=6}a.addGroup(h,U,x),h+=U,d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Iu extends hn{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+o,v=s+1,p=new X,m=new X;for(let y=0;y<=g;y++){let R=0,M=0,A=0,P=0;if(y<=i){const x=y/i,S=x*Math.PI/2;M=-c-e*Math.cos(S),A=e*Math.sin(S),P=-e*Math.cos(S),R=x*f}else if(y<=i+o){const x=(y-i)/o;M=-c+x*t,A=e,P=0,R=f+x*d}else{const x=(y-i-o)/i,S=x*Math.PI/2;M=c+e*Math.sin(S),A=e*Math.cos(S),P=e*Math.sin(S),R=f+d+x*f}const B=Math.max(0,Math.min(1,R/h));let b=0;y===0?b=.5/s:y===g&&(b=-.5/s);for(let x=0;x<=s;x++){const S=x/s,T=S*Math.PI*2,I=Math.sin(T),F=Math.cos(T);m.x=-A*F,m.y=M,m.z=A*I,a.push(m.x,m.y,m.z),p.set(-A*F,P,A*I),p.normalize(),l.push(p.x,p.y,p.z),u.push(S+b,B)}if(y>0){const x=(y-1)*v;for(let S=0;S<s;S++){const T=x+S,I=x+S+1,F=y*v+S,O=y*v+S+1;r.push(T,I,F),r.push(I,O,F)}}}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Uu extends hn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new X,c=new rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends hn{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],f=[],d=[],h=[];let g=0;const v=[],p=i/2;let m=0;y(),r===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(h,2));function y(){const M=new X,A=new X;let P=0;const B=(t-e)/i;for(let b=0;b<=o;b++){const x=[],S=b/o,T=S*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,O=F*l+a,L=Math.sin(O),k=Math.cos(O);A.x=T*L,A.y=-S*i+p,A.z=T*k,f.push(A.x,A.y,A.z),M.set(L,B,k).normalize(),d.push(M.x,M.y,M.z),h.push(F,1-S),x.push(g++)}v.push(x)}for(let b=0;b<s;b++)for(let x=0;x<o;x++){const S=v[x][b],T=v[x+1][b],I=v[x+1][b+1],F=v[x][b+1];(e>0||x!==0)&&(c.push(S,T,F),P+=3),(t>0||x!==o-1)&&(c.push(T,I,F),P+=3)}u.addGroup(m,P,0),m+=P}function R(M){const A=g,P=new rt,B=new X;let b=0;const x=M===!0?e:t,S=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*S,0),d.push(0,S,0),h.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const O=I/s*l+a,L=Math.cos(O),k=Math.sin(O);B.x=x*k,B.y=p*S,B.z=x*L,f.push(B.x,B.y,B.z),d.push(0,S,0),P.x=L*.5+.5,P.y=k*.5*S+.5,h.push(P.x,P.y),g++}for(let I=0;I<s;I++){const F=A+I,O=T+I;M===!0?c.push(O,O+1,F):c.push(O+1,O,F),b+=3}u.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oa extends hn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const R=new X,M=new X,A=new X;for(let P=0;P<t.length;P+=3)h(t[P+0],R),h(t[P+1],M),h(t[P+2],A),l(R,M,A,y)}function l(y,R,M,A){const P=A+1,B=[];for(let b=0;b<=P;b++){B[b]=[];const x=y.clone().lerp(M,b/P),S=R.clone().lerp(M,b/P),T=P-b;for(let I=0;I<=T;I++)I===0&&b===P?B[b][I]=x:B[b][I]=x.clone().lerp(S,I/T)}for(let b=0;b<P;b++)for(let x=0;x<2*(P-b)-1;x++){const S=Math.floor(x/2);x%2===0?(d(B[b][S+1]),d(B[b+1][S]),d(B[b][S])):(d(B[b][S+1]),d(B[b+1][S+1]),d(B[b+1][S]))}}function u(y){const R=new X;for(let M=0;M<o.length;M+=3)R.x=o[M+0],R.y=o[M+1],R.z=o[M+2],R.normalize().multiplyScalar(y),o[M+0]=R.x,o[M+1]=R.y,o[M+2]=R.z}function c(){const y=new X;for(let R=0;R<o.length;R+=3){y.x=o[R+0],y.y=o[R+1],y.z=o[R+2];const M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;r.push(M,1-A)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){const R=r[y+0],M=r[y+2],A=r[y+4],P=Math.max(R,M,A),B=Math.min(R,M,A);P>.9&&B<.1&&(R<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function h(y,R){const M=y*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function g(){const y=new X,R=new X,M=new X,A=new X,P=new rt,B=new rt,b=new rt;for(let x=0,S=0;x<o.length;x+=9,S+=6){y.set(o[x+0],o[x+1],o[x+2]),R.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),P.set(r[S+0],r[S+1]),B.set(r[S+2],r[S+3]),b.set(r[S+4],r[S+5]),A.copy(y).add(R).add(M).divideScalar(3);const T=p(A);v(P,S+0,y,T),v(B,S+2,R,T),v(b,S+4,M,T)}}function v(y,R,M,A){A<0&&y.x===1&&(r[R]=y.x-1),M.x===0&&M.z===0&&(r[R]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.vertices,e.indices,e.radius,e.detail)}}class Nu extends Oa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nu(e.radius,e.detail)}}class Fu extends Oa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class Bi extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,f=e/a,d=t/l,h=[],g=[],v=[],p=[];for(let m=0;m<c;m++){const y=m*d-r;for(let R=0;R<u;R++){const M=R*f-o;g.push(M,-y,0),v.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const R=y+u*m,M=y+u*(m+1),A=y+1+u*(m+1),P=y+1+u*m;h.push(R,M,P),h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ou extends hn{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let f=e;const d=(t-e)/s,h=new X,g=new rt;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const m=o+p/i*r;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){const p=v*(i+1);for(let m=0;m<i;m++){const y=m+p,R=y,M=y+i+1,A=y+i+2,P=y+1;a.push(R,M,P),a.push(M,A,P)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ou(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Li extends hn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],f=new X,d=new X,h=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],R=m/i,M=r+R*a,A=e*Math.cos(M),P=Math.sqrt(e*e-A*A);let B=0;m===0&&r===0?B=.5/t:m===i&&l===Math.PI&&(B=-.5/t);for(let b=0;b<=t;b++){const x=b/t,S=s+x*o;f.x=-P*Math.cos(S),f.y=A,f.z=P*Math.sin(S),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(x+B,1-R),y.push(u++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const R=c[m][y+1],M=c[m][y],A=c[m+1][y],P=c[m+1][y+1];(m!==0||r>0)&&h.push(R,M,P),(m!==i-1||l<Math.PI)&&h.push(M,A,P)}this.setIndex(h),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vi extends hn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],f=[],d=new X,h=new X,g=new X;for(let v=0;v<=i;v++){const p=r+v/i*a;for(let m=0;m<=s;m++){const y=m/s*o;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),u.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,R=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,y,M),l.push(y,R,M)}this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Hm extends hn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,o=new X;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const f=l[u],d=f.start,h=f.count;for(let g=d,v=d+h;g<v;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),y=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,y),Pd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,f=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,f),Pd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new kt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Pd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function po(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ld(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){const e={};for(let t=0;t<n.length;t++){const i=po(n[t]);for(const s in i)e[s]=i[s]}return e}function Ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const Ps={clone:po,merge:Wn};var Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hf extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Si extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $m extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xm extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ka extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qm extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wl=new Qt,Dd=new X,Id=new X;class ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Du,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new X,Hr=new go,Ei=new X;let Gf=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,Hr,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zr,Hr,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ls=new X,Ud=new rt,Nd=new rt;class Jn extends Gf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Nd),t.subVectors(Nd,Ud)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ym extends ku{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=fo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Vf extends ka{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ym}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Km extends ku{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ba extends ka{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Km}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class za extends Gf{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zm extends ku{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fd extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Zm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Jm extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Zs=-90,Js=1;class jm extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Zs,Js,e,t);s.layers=this.layers,this.add(s);const o=new Jn(Zs,Js,e,t);o.layers=this.layers,this.add(o);const r=new Jn(Zs,Js,e,t);r.layers=this.layers,this.add(r);const a=new Jn(Zs,Js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Zs,Js,e,t);l.layers=this.layers,this.add(l);const u=new Jn(Zs,Js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qm extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class eg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function tg(){this._document.hidden===!1&&this.reset()}class Yc extends Nf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Od=new Qt;class ng{constructor(e,t,i=0,s=1/0){this.ray=new Of(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Lu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,i=[]){return Kc(e,this,i,t),i.sort(kd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)Kc(e[s],this,i,t);return i.sort(kd),i}}function kd(n,e){return n.distance-e.distance}function Kc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Kc(o[r],e,t,!0)}}class Wf{static{Wf.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const Bd=new X,Gr=new X,js=new X,Qs=new X,El=new X,ig=new X,sg=new X;class og{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bd.subVectors(e,this.start),Gr.subVectors(this.end,this.start);const i=Gr.dot(Gr);if(i===0)return 0;let o=Gr.dot(Bd)/i;return t&&(o=Et(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=ig,i=sg){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;js.subVectors(u,a),Qs.subVectors(c,l),El.subVectors(a,l);const f=js.dot(js),d=Qs.dot(Qs),h=Qs.dot(El);if(f<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)o=0,r=h/d,r=Et(r,0,1);else{const g=js.dot(El);if(d<=s)r=0,o=Et(-g/f,0,1);else{const v=js.dot(Qs),p=f*d-v*v;p!==0?o=Et((v*h-g*d)/p,0,1):o=0,r=(v*o+h)/d,r<0?(r=0,o=Et(-g/f,0,1)):r>1&&(r=1,o=Et((v-g)/f,0,1))}}return t.copy(a).addScaledVector(js,o),i.copy(l).addScaledVector(Qs,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function zd(n,e,t,i){const s=rg(i);switch(t){case Tf:return n*e;case Cf:return n*e/s.components*s.byteLength;case wu:return n*e/s.components*s.byteLength;case Rs:return n*e*2/s.components*s.byteLength;case Eu:return n*e*2/s.components*s.byteLength;case Af:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Tu:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case yc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case bc:case wc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case ya:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Gc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ma:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(n){switch(n){case oi:case bf:return{byteLength:1,components:1};case er:case Sf:case kn:return{byteLength:2,components:1};case bu:case Su:return{byteLength:2,components:4};case ki:case Mu:case Ii:return{byteLength:4,components:1};case wf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pu}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $f(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function ag(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,rv=`uniform sampler2D dfgLUT;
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
}`,av=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,N_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:hg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:_g,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Lg,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Ug,displacementmap_vertex:Ng,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:kg,colorspace_pars_fragment:Bg,envmap_fragment:zg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:ev,envmap_vertex:Wg,fog_vertex:$g,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:ov,lights_physical_pars_fragment:rv,lights_fragment_begin:av,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:vv,map_particle_pars_fragment:_v,metalnessmap_fragment:xv,metalnessmap_pars_fragment:yv,morphinstance_vertex:Mv,morphcolor_vertex:bv,morphnormal_vertex:Sv,morphtarget_pars_vertex:wv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Cv,normal_pars_vertex:Rv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Nv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:kv,project_vertex:Bv,dithering_fragment:zv,dithering_pars_fragment:Hv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:$v,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:Kv,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:o_,uv_vertex:r_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:h_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:v_,equirect_vert:__,equirect_frag:x_,linedashed_vert:y_,linedashed_frag:M_,meshbasic_vert:b_,meshbasic_frag:S_,meshlambert_vert:w_,meshlambert_frag:E_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:C_,meshnormal_frag:R_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:I_,meshtoon_vert:U_,meshtoon_frag:N_,points_vert:F_,points_frag:O_,shadow_vert:k_,shadow_frag:B_,sprite_vert:z_,sprite_frag:H_},Ve={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},jn={basic:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Wn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Wn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Wn([Ve.points,Ve.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Wn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Wn([Ve.common,Ve.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Wn([Ve.sprite,Ve.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Wn([Ve.common,Ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Wn([Ve.lights,Ve.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};jn.physical={uniforms:Wn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Vr={r:0,b:0,g:0},G_=new Qt,Xf=new wt;Xf.set(-1,0,0,0,1,0,0,0,1);function V_(n,e,t,i,s,o){const r=new et(0);let a=s===!0?0:1,l,u,c=null,f=0,d=null;function h(y){let R=y.isScene===!0?y.background:null;if(R&&R.isTexture){const M=y.backgroundBlurriness>0;R=e.get(R,M)}return R}function g(y){let R=!1;const M=h(y);M===null?p(r,a):M&&M.isColor&&(p(M,1),R=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,R){const M=h(R);M&&(M.isCubeTexture||M.mapping===Fa)?(u===void 0&&(u=new ft(new qn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:po(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Xf),u.material.toneMapped=Nt.getTransfer(M.colorSpace)!==Yt,(c!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ft(new Bi(2,2),new _n({name:"BackgroundMaterial",uniforms:po(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,R){y.getRGB(Vr,zf(n)),t.buffers.color.setClear(Vr.r,Vr.g,Vr.b,R,o)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,R=1){r.set(y),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(r,a)},render:g,addToRenderList:v,dispose:m}}function W_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(T,I,F,O,L){let k=!1;const E=f(T,O,F,I);o!==E&&(o=E,u(o.object)),k=h(T,O,F,L),k&&g(T,O,F,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(T,I,F,O),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function u(T){return n.bindVertexArray(T)}function c(T){return n.deleteVertexArray(T)}function f(T,I,F,O){const L=O.wireframe===!0;let k=i[I.id];k===void 0&&(k={},i[I.id]=k);const E=T.isInstancedMesh===!0?T.id:0;let U=k[E];U===void 0&&(U={},k[E]=U);let N=U[F.id];N===void 0&&(N={},U[F.id]=N);let $=N[L];return $===void 0&&($=d(l()),N[L]=$),$}function d(T){const I=[],F=[],O=[];for(let L=0;L<t;L++)I[L]=0,F[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:T,attributes:{},index:null}}function h(T,I,F,O){const L=o.attributes,k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){const z=L[N];let oe=k[N];if(oe===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor)),z===void 0||z.attribute!==oe||oe&&z.data!==oe.data)return!0;E++}return o.attributesNum!==E||o.index!==O}function g(T,I,F,O){const L={},k=I.attributes;let E=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){let z=k[N];z===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const oe={};oe.attribute=z,z&&z.data&&(oe.data=z.data),L[N]=oe,E++}o.attributes=L,o.attributesNum=E,o.index=O}function v(){const T=o.newAttributes;for(let I=0,F=T.length;I<F;I++)T[I]=0}function p(T){m(T,0)}function m(T,I){const F=o.newAttributes,O=o.enabledAttributes,L=o.attributeDivisors;F[T]=1,O[T]===0&&(n.enableVertexAttribArray(T),O[T]=1),L[T]!==I&&(n.vertexAttribDivisor(T,I),L[T]=I)}function y(){const T=o.newAttributes,I=o.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==T[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function R(T,I,F,O,L,k,E){E===!0?n.vertexAttribIPointer(T,I,F,L,k):n.vertexAttribPointer(T,I,F,O,L,k)}function M(T,I,F,O){v();const L=O.attributes,k=F.getAttributes(),E=I.defaultAttributeValues;for(const U in k){const N=k[U];if(N.location>=0){let $=L[U];if($===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){const z=$.normalized,oe=$.itemSize,ae=e.get($);if(ae===void 0)continue;const Te=ae.buffer,Ce=ae.type,Xe=ae.bytesPerElement,Y=Ce===n.INT||Ce===n.UNSIGNED_INT||$.gpuType===Mu;if($.isInterleavedBufferAttribute){const Z=$.data,ye=Z.stride,Qe=$.offset;if(Z.isInstancedInterleavedBuffer){for(let Ue=0;Ue<N.locationSize;Ue++)m(N.location+Ue,Z.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ue=0;Ue<N.locationSize;Ue++)R(N.location+Ue,oe/N.locationSize,Ce,z,ye*Xe,(Qe+oe/N.locationSize*Ue)*Xe,Y)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)m(N.location+Z,$.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Z=0;Z<N.locationSize;Z++)R(N.location+Z,oe/N.locationSize,Ce,z,oe*Xe,oe/N.locationSize*Z*Xe,Y)}}else if(E!==void 0){const z=E[U];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(N.location,z);break;case 3:n.vertexAttrib3fv(N.location,z);break;case 4:n.vertexAttrib4fv(N.location,z);break;default:n.vertexAttrib1fv(N.location,z)}}}}y()}function A(){x();for(const T in i){const I=i[T];for(const F in I){const O=I[F];for(const L in O){const k=O[L];for(const E in k)c(k[E].object),delete k[E];delete O[L]}}delete i[T]}}function P(T){if(i[T.id]===void 0)return;const I=i[T.id];for(const F in I){const O=I[F];for(const L in O){const k=O[L];for(const E in k)c(k[E].object),delete k[E];delete O[L]}}delete i[T.id]}function B(T){for(const I in i){const F=i[I];for(const O in F){const L=F[O];if(L[T.id]===void 0)continue;const k=L[T.id];for(const E in k)c(k[E].object),delete k[E];delete L[T.id]}}}function b(T){for(const I in i){const F=i[I],O=T.isInstancedMesh===!0?T.id:0,L=F[O];if(L!==void 0){for(const k in L){const E=L[k];for(const U in E)c(E[U].object),delete E[U];delete L[k]}delete F[O],Object.keys(F).length===0&&delete i[I]}}}function x(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function $_(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function X_(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==yi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const b=B===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==oi&&B!==Ii&&!b&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(xt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:P}}function q_(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new us,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||o&&!p)o?c(null):u();else{const y=o?0:i,R=y*4;let M=m.clippingState||null;l.value=M,M=c(g,d,R,h);for(let A=0;A!==R;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,h,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,M=h;R!==v;++R,M+=4)r.copy(f[R]).applyMatrix4(y,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const ao=4,Y_=6,K_=20,Z_=256,Lo=new za,Hd=new et;let Tl=null,Al=0,Cl=0,Rl=!1;const J_=new X,_s=new X;class Gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=J_}=o;Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,Al,Cl),this._renderer.xr.enabled=Rl,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:kn,format:yi,colorSpace:ba,depthBuffer:!1},s=Vd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=j_(o)),this._blurMaterial=e1(o,e,t),this._ggxMaterial=Q_(o,e,t)}return s}_compileMaterial(e){const t=new ft(new hn,e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,i,s,o){const l=new Jn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Hd),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new qn,new hi({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(Hd),m=!0);for(let R=0;R<6;R++){const M=R%3;M===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):M===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const A=this._cubeSize;eo(s,M*A,R>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=h,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Cs||e.mapping===ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;eo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Lo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-c*c),d=u*1.25,h=f*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-ao?i-g+ao:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=g-t,eo(o,p,m,3*v,2*v),s.setRenderTarget(o),s.render(a,Lo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,eo(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(a,Lo)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],f=3*c*(s>this._lodMax-ao?s-this._lodMax+ao:0),d=4*(this._cubeSize-c);eo(t,f,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Lo)}}function j_(n){const e=[],t=[];let i=n;const s=n-ao+1+Y_;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,d=6,h=3,g=new Float32Array(h*d*f),v=new Float32Array(h*d*f);for(let m=0;m<f;m++){const y=m%3*2/3-1,R=m>2?0:-1,M=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];g.set(M,h*d*m);for(let A=0;A<d;A++){const P=c[A*2]*2-1,B=c[A*2+1]*2-1;m===0?_s.set(1,B,P):m===1?_s.set(-P,1,-B):m===2?_s.set(-P,B,1):m===3?_s.set(-1,B,-P):m===4?_s.set(-P,-1,B):_s.set(P,B,-1),_s.toArray(v,(m*d+A)*h)}}const p=new hn;p.setAttribute("position",new Qn(g,h)),p.setAttribute("outputDirection",new Qn(v,h)),t.push(new ft(p,null)),i>ao&&i--}return{lodMeshes:t,sizeLods:e}}function Vd(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q_(n,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Z_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function e1(n,e,t){return new _n({name:"SphericalGaussianBlur",defines:{SAMPLES:K_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Wd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function $d(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ha(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class qf extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),o=new _n({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Fi});o.uniforms.tEquirect.value=t;const r=new ft(s,o),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=vn),new jm(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function t1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?r(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===Qa||h===el)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new qf(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",u),a(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const h=d.mapping,g=h===Qa||h===el,v=h===Cs||h===ho;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Gd(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Gd(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,h){return h===Qa?d.mapping=Cs:h===el&&(d.mapping=ho),d}function l(d){let h=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&h++;return h===g}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function n1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function i1(n,e,t,i){const s={},o=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const h=o.get(d);h&&(e.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(g===void 0)return;if(h!==null){const y=h.array;v=h.version;for(let R=0,M=y.length;R<M;R+=3){const A=y[R+0],P=y[R+1],B=y[R+2];d.push(A,P,P,B,B,A)}}else{const y=g.array;v=g.version;for(let R=0,M=y.length/3-1;R<M;R+=3){const A=R+0,P=R+1,B=R+2;d.push(A,P,P,B,B,A)}}const p=new(g.count>=65535?Uf:If)(d,1);p.version=v;const m=o.get(f);m&&e.remove(m),o.set(f,p)}function c(f){const d=o.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&u(f)}else u(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function s1(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(i,d,o,f*r),t.update(d,i,1)}function u(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,o,f*r,h),t.update(d,i,h))}function c(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,h);let v=0;for(let p=0;p<h;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function o1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Ht("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function r1(n,e,t){const i=new WeakMap,s=new jt;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let R=0;h===!0&&(R=1),g===!0&&(R=2),v===!0&&(R=3);let M=a.attributes.position.count*R,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const P=new Float32Array(M*A*4*f),B=new Lf(P,M,A,f);B.type=Ii,B.needsUpdate=!0;const b=R*4;for(let S=0;S<f;S++){const T=p[S],I=m[S],F=y[S],O=M*A*4*S;for(let L=0;L<T.count;L++){const k=L*b;h===!0&&(s.fromBufferAttribute(T,L),P[O+k+0]=s.x,P[O+k+1]=s.y,P[O+k+2]=s.z,P[O+k+3]=0),g===!0&&(s.fromBufferAttribute(I,L),P[O+k+4]=s.x,P[O+k+5]=s.y,P[O+k+6]=s.z,P[O+k+7]=0),v===!0&&(s.fromBufferAttribute(F,L),P[O+k+8]=s.x,P[O+k+9]=s.y,P[O+k+10]=s.z,P[O+k+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new rt(M,A)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function a1(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,f=u.geometry,d=e.get(u,f);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;o.get(h)!==c&&(h.update(),o.set(h,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const l1={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function c1(n,e,t,i,s,o){const r=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new hn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const c=new Hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(u,c),d=new za(-1,1,1,-1,0,1);let h=null,g=null,v=!1,p,m=null,y=[],R=!1;this.setSize=function(M,A){r.setSize(M,A),a!==null&&a.setSize(M,A),l!==null&&l.setSize(M,A);for(let P=0;P<y.length;P++){const B=y[P];B.setSize&&B.setSize(M,A)}},this.setEffects=function(M){y=M,R=y.length>0&&y[0].isRenderPass===!0;const A=r.width,P=r.height;y.length>0&&a===null&&(a=new Ln(A,P,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(A,P,{type:kn,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<y.length;B++){const b=y[B];b.setSize&&b.setSize(A,P)}},this.begin=function(M,A){if(v||M.toneMapping===Oi&&y.length===0)return!1;if(m=A,A!==null){const P=A.width,B=A.height;(r.width!==P||r.height!==B)&&this.setSize(P,B)}return R===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return R},this.end=function(M,A){M.toneMapping=p,v=!0;let P=r,B=a;for(let b=0;b<y.length;b++){const x=y[b];x.enabled!==!1&&(x.render(M,B,P,A),x.needsSwap!==!1&&(P=B,B=B===a?l:a))}if(h!==M.outputColorSpace||g!==M.toneMapping){h=M.outputColorSpace,g=M.toneMapping,c.defines={},Nt.getTransfer(h)===Yt&&(c.defines.SRGB_TRANSFER="");const b=l1[g];b&&(c.defines[b]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(m),M.render(f,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const Yf=new Pn,Zc=new sr(1,1),Kf=new Lf,Zf=new Mm,Jf=new kf,Xd=[],qd=[],Yd=new Float32Array(16),Kd=new Float32Array(9),Zd=new Float32Array(4);function _o(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=Xd[s];if(o===void 0&&(o=new Float32Array(s),Xd[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function u1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function p1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),Sn(t,i)}}function m1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),Sn(t,i)}}function g1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),Sn(t,i)}}function v1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function x1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function y1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function M1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function b1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function S1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function w1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function E1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=t.isReversedDepthBuffer()?Cu:Au,o=Zc):o=Yf,t.setTexture2D(e||o,s)}function T1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zf,s)}function A1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Jf,s)}function C1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kf,s)}function R1(n){switch(n){case 5126:return u1;case 35664:return d1;case 35665:return h1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return x1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(n,e){n.uniform1fv(this.addr,e)}function L1(n,e){const t=_o(e,this.size,2);n.uniform2fv(this.addr,t)}function D1(n,e){const t=_o(e,this.size,3);n.uniform3fv(this.addr,t)}function I1(n,e){const t=_o(e,this.size,4);n.uniform4fv(this.addr,t)}function U1(n,e){const t=_o(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N1(n,e){const t=_o(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function F1(n,e){const t=_o(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function O1(n,e){n.uniform1iv(this.addr,e)}function k1(n,e){n.uniform2iv(this.addr,e)}function B1(n,e){n.uniform3iv(this.addr,e)}function z1(n,e){n.uniform4iv(this.addr,e)}function H1(n,e){n.uniform1uiv(this.addr,e)}function G1(n,e){n.uniform2uiv(this.addr,e)}function V1(n,e){n.uniform3uiv(this.addr,e)}function W1(n,e){n.uniform4uiv(this.addr,e)}function $1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Zc:r=Yf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function X1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Zf,o[r])}function q1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Jf,o[r])}function Y1(n,e,t){const i=this.cache,s=e.length,o=Ga(t,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Kf,o[r])}function K1(n){switch(n){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return I1;case 35674:return U1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return k1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return H1;case 36294:return G1;case 36295:return V1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}class Z1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}}class J1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}}class j1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Pl=/(\w+)(\])?(\[|\.)?/g;function Jd(n,e){n.seq.push(e),n.map[e.id]=e}function Q1(n,e,t){const i=n.name,s=i.length;for(Pl.lastIndex=0;;){const o=Pl.exec(i),r=Pl.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Jd(t,u===void 0?new Z1(a,n,e):new J1(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new j1(a),Jd(t,f)),t=f}}}class ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);Q1(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function jd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ex=37297;let tx=0;function nx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const Qd=new wt;function ix(n){Nt._getMatrix(Qd,Nt.workingColorSpace,n);const e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function eh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+nx(n.getShaderSource(e),a)}else return o}function sx(n,e){const t=ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ox={[mu]:"Linear",[gu]:"Reinhard",[vu]:"Cineon",[Na]:"ACESFilmic",[xu]:"AgX",[yu]:"Neutral",[_u]:"Custom"};function rx(n,e){const t=ox[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new X;function ax(){Nt.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function cx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Ho(n){return n!==""}function th(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(dx,fx)}const hx=new Map;function fx(n,e){let t=Tt[e];if(t===void 0){const i=hx.get(e);if(i!==void 0)t=Tt[i],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Jc(t)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(px,mx)}function mx(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const gx={[Wo]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function vx(n){return gx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _x={[Cs]:"ENVMAP_TYPE_CUBE",[ho]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE_UV"};function xx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":_x[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const yx={[ho]:"ENVMAP_MODE_REFRACTION"};function Mx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bx={[yf]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function Sx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bx[n.combine]||"ENVMAP_BLENDING_NONE"}function wx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ex(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=vx(t),u=xx(t),c=Mx(t),f=Sx(t),d=wx(t),h=lx(t),g=cx(o),v=s.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(p=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),r=Jc(r),r=th(r,t),r=nh(r,t),a=Jc(a),a=th(a,t),a=nh(a,t),r=ih(r),a=ih(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=y+p+r,M=y+m+a,A=jd(s,s.VERTEX_SHADER,R),P=jd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function B(T){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(P)||"",L=I.trim(),k=F.trim(),E=O.trim();let U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,P);else{const $=eh(s,A,"vertex"),z=eh(s,P,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+$+`
`+z)}else L!==""?xt("WebGLProgram: Program Info Log:",L):(k===""||E==="")&&(N=!1);N&&(T.diagnostics={runnable:U,programLog:L,vertexShader:{log:k,prefix:p},fragmentShader:{log:E,prefix:m}})}s.deleteShader(A),s.deleteShader(P),b=new ha(s,v),x=ux(s,v)}let b;this.getUniforms=function(){return b===void 0&&B(this),b};let x;this.getAttributes=function(){return x===void 0&&B(this),x};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,ex)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=P,this}let Tx=0;class Ax{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Cx(e),t.set(e,i)),i}}class Cx{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}}function Rx(n){return n===Rs||n===ya||n===Ma}function Px(n,e,t,i,s,o){const r=new Lu,a=new Ax,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,x,S,T,I,F){const O=T.fog,L=I.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,E=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=e.get(b.envMap||k,E),N=U&&U.mapping===Fa?U.image.height:null,$=h[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&xt("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=z!==void 0?z.length:0;let ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let Te,Ce,Xe,Y;if($){const qt=jn[$];Te=qt.vertexShader,Ce=qt.fragmentShader}else{Te=b.vertexShader,Ce=b.fragmentShader;const qt=a.getVertexShaderStage(b),Ft=a.getFragmentShaderStage(b);a.update(b,qt,Ft),Xe=qt.id,Y=Ft.id}const Z=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Qe=I.isInstancedMesh===!0,Ue=I.isBatchedMesh===!0,yt=!!b.map,Vt=!!b.matcap,gt=!!U,At=!!b.aoMap,Mt=!!b.lightMap,bt=!!b.bumpMap&&b.wireframe===!1,Bt=!!b.normalMap,en=!!b.displacementMap,fn=!!b.emissiveMap,Ct=!!b.metalnessMap,Xt=!!b.roughnessMap,J=b.anisotropy>0,un=b.clearcoat>0,Pt=b.dispersion>0,H=b.retroreflectivity>0,w=b.iridescence>0,se=b.sheen>0,ce=b.transmission>0,fe=J&&!!b.anisotropyMap,Ee=un&&!!b.clearcoatMap,Be=un&&!!b.clearcoatNormalMap,he=un&&!!b.clearcoatRoughnessMap,pe=w&&!!b.iridescenceMap,Ne=w&&!!b.iridescenceThicknessMap,He=se&&!!b.sheenColorMap,Fe=se&&!!b.sheenRoughnessMap,ke=!!b.specularMap,We=!!b.specularColorMap,at=!!b.specularIntensityMap,vt=ce&&!!b.transmissionMap,j=ce&&!!b.thicknessMap,ze=!!b.gradientMap,me=!!b.alphaMap,Oe=b.alphaTest>0,$e=!!b.alphaHash,_e=!!b.extensions;let lt=Oi;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(lt=n.toneMapping);const nt={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:Ce,defines:b.defines,customVertexShaderID:Xe,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&I._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&I.instanceColor!==null,instancingMorph:Qe&&I.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:Vt,envMap:gt,envMapMode:gt&&U.mapping,envMapCubeUVHeight:N,aoMap:At,lightMap:Mt,bumpMap:bt,normalMap:Bt,displacementMap:en,emissiveMap:fn,normalMapObjectSpace:Bt&&b.normalMapType===G0,normalMapTangentSpace:Bt&&b.normalMapType===qc,packedNormalMap:Bt&&b.normalMapType===qc&&Rx(b.normalMap.format),metalnessMap:Ct,roughnessMap:Xt,anisotropy:J,anisotropyMap:fe,clearcoat:un,clearcoatMap:Ee,clearcoatNormalMap:Be,clearcoatRoughnessMap:he,dispersion:Pt,retroreflection:H,iridescence:w,iridescenceMap:pe,iridescenceThicknessMap:Ne,sheen:se,sheenColorMap:He,sheenRoughnessMap:Fe,specularMap:ke,specularColorMap:We,specularIntensityMap:at,transmission:ce,transmissionMap:vt,thicknessMap:j,gradientMap:ze,opaque:b.transparent===!1&&b.blending===$o&&b.alphaToCoverage===!1,alphaMap:me,alphaTest:Oe,alphaHash:$e,combine:b.combine,mapUv:yt&&g(b.map.channel),aoMapUv:At&&g(b.aoMap.channel),lightMapUv:Mt&&g(b.lightMap.channel),bumpMapUv:bt&&g(b.bumpMap.channel),normalMapUv:Bt&&g(b.normalMap.channel),displacementMapUv:en&&g(b.displacementMap.channel),emissiveMapUv:fn&&g(b.emissiveMap.channel),metalnessMapUv:Ct&&g(b.metalnessMap.channel),roughnessMapUv:Xt&&g(b.roughnessMap.channel),anisotropyMapUv:fe&&g(b.anisotropyMap.channel),clearcoatMapUv:Ee&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Be&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&g(b.sheenRoughnessMap.channel),specularMapUv:ke&&g(b.specularMap.channel),specularColorMapUv:We&&g(b.specularColorMap.channel),specularIntensityMapUv:at&&g(b.specularIntensityMap.channel),transmissionMapUv:vt&&g(b.transmissionMap.channel),thicknessMapUv:j&&g(b.thicknessMap.channel),alphaMapUv:me&&g(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Bt||J),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(yt||me),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&Nt.getTransfer(b.map.colorSpace)===Yt,decodeVideoTextureEmissive:fn&&b.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(b.emissiveMap.colorSpace)===Yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ui,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_e&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&b.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const S in b.defines)x.push(S),x.push(b.defines[S]);return b.isRawShaderMaterial===!1&&(m(x,b),y(x,b),x.push(n.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function m(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numSunLights),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numSunLightShadows),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function y(b,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function R(b){const x=h[b.type];let S;if(x){const T=jn[x];S=Ps.clone(T.uniforms)}else S=b.uniforms;return S}function M(b,x){let S=c.get(x);return S!==void 0?++S.usedTimes:(S=new Ex(n,x,b,s),u.push(S),c.set(x,S)),S}function A(b){if(--b.usedTimes===0){const x=u.indexOf(b);u[x]=u[u.length-1],u.pop(),c.delete(b.cacheKey),b.destroy()}}function P(b){a.remove(b)}function B(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:R,acquireProgram:M,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:B}}function Lx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Dx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function oh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rh(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:g,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=g,y.materialVariant=r(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,h,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const R=a(d,h,g,v,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function u(d,h,g,v,p,m){const y=a(d,h,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function c(d,h){t.length>1&&t.sort(d||Dx),i.length>1&&i.sort(h||oh),s.length>1&&s.sort(h||oh)}function f(){for(let d=e,h=n.length;d<h;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:f,sort:c}}function Ix(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new rh,n.set(i,[r])):s>=o.length?(r=new rh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ux(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new et};break;case"SpotLight":t={position:new X,direction:new X,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Nx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fx=0;function Ox(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kx(n){const e=new Ux,t=Nx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,o=new Qt,r=new Qt;function a(u){let c=0,f=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,y=0,R=0,M=0,A=0,P=0,B=0,b=0,x=0,S=0;u.sort(Ox);for(let I=0,F=u.length;I<F;I++){const O=u[I],L=O.color,k=O.intensity,E=O.distance;let U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Rs?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=L.r*k,f+=L.g*k,d+=L.b*k;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],k);S++}else if(O.isSunLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=U;const oe=$.getViewportCount();for(let ae=0;ae<oe;ae++)i.sunShadowMatrix[v+ae]=$.getMatrix(ae),i.sunShadowCascade[v+ae]=$._cascadeData[ae];v+=oe,g++}i.sun[h]=N,h++}else if(O.isDirectionalLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=N,p++}else if(O.isSpotLight){const N=e.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(L).multiplyScalar(k),N.distance=E,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[y]=N;const $=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,$.updateMatrices(O),O.castShadow&&x++),i.spotLightMatrix[y]=$.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=U,B++}y++}else if(O.isRectAreaLight){const N=e.get(O);N.color.copy(L).multiplyScalar(k),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[R]=N,R++}else if(O.isPointLight){const N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){const $=O.shadow,z=t.get(O);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=O.shadow.matrix,P++}i.point[m]=N,m++}else if(O.isHemisphereLight){const N=e.get(O);N.skyColor.copy(O.color).multiplyScalar(k),N.groundColor.copy(O.groundColor).multiplyScalar(k),i.hemi[M]=N,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const T=i.hash;(T.sunLength!==h||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==R||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==P||T.numSpotShadows!==B||T.numSpotMaps!==b||T.numLightProbes!==S)&&(i.sun.length=h,i.directional.length=p,i.spot.length=y,i.rectArea.length=R,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+b-x,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,T.sunLength=h,T.directionalLength=p,T.pointLength=m,T.spotLength=y,T.rectAreaLength=R,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=P,T.numSpotShadows=B,T.numSpotMaps=b,T.numLightProbes=S,i.version=Fx++)}function l(u,c){let f=0,d=0,h=0,g=0,v=0,p=0;const m=c.matrixWorldInverse;for(let y=0,R=u.length;y<R;y++){const M=u[y];if(M.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function ah(n){const e=new kx(n),t=[],i=[],s=[];function o(d){f.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Bx(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new ah(n),e.set(s,[a])):o>=r.length?(a=new ah(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Vx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],lh=new Qt,Do=new X,Ll=new X;function Wx(n,e,t){let i=new Du;const s=new rt,o=new rt,r=new jt,a=new $m,l=new Xm,u={},c=t.maxTextureSize,f={[As]:ei,[ei]:As,[ui]:ui},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let m=this.type;this.render=function(P,B,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===x0&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wo);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Fi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==this.type;F&&B.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=P.length;O<L;O++){const k=P[O],E=k.shadow;if(E===void 0){xt("WebGLShadowMap:",k,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const U=E.getFrameExtents();s.multiply(U),o.copy(E.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/U.x),s.x=o.x*U.x,E.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/U.y),s.y=o.y*U.y,E.mapSize.y=o.y));const N=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=N,E.map===null||F===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===zo){if(k.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Ln(s.x,s.y,{format:Rs,type:kn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),E.map.texture.name=k.name+".shadowMap",E.map.depthTexture=new sr(s.x,s.y,Ii),E.map.depthTexture.name=k.name+".shadowMapDepth",E.map.depthTexture.format=es,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Rn,E.map.depthTexture.magFilter=Rn}else k.isPointLight?(E.map=new qf(s.x),E.map.depthTexture=new zm(s.x,ki)):(E.map=new Ln(s.x,s.y),E.map.depthTexture=new sr(s.x,s.y,ki)),E.map.depthTexture.name=k.name+".shadowMap",E.map.depthTexture.format=es,this.type===Wo?(E.map.depthTexture.compareFunction=N?Cu:Au,E.map.depthTexture.minFilter=vn,E.map.depthTexture.magFilter=vn):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Rn,E.map.depthTexture.magFilter=Rn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);const $=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();k.isPointLight!==!0&&E.updateMatrices(k,b);for(let z=0;z<$;z++){const oe=E.getCamera(z);if(k.isPointLight){const ae=E.camera,Te=E.matrix,Ce=k.distance||ae.far;Ce!==ae.far&&(ae.far=Ce,ae.updateProjectionMatrix()),Do.setFromMatrixPosition(k.matrixWorld),ae.position.copy(Do),Ll.copy(ae.position),Ll.add(Gx[z]),ae.up.copy(Vx[z]),ae.lookAt(Ll),ae.updateMatrixWorld(),Te.makeTranslation(-Do.x,-Do.y,-Do.z),lh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),E._frustum.setFromProjectionMatrix(lh,ae.coordinateSystem,ae.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,z),n.clear();else{z===0&&(n.setRenderTarget(E.map),n.clear());const ae=E.getViewport(z);r.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),I.viewport(r)}i=E.getFrustum(z),M(B,b,oe,k,this.type)}E.isPointLightShadow!==!0&&this.type===zo&&y(E,b),E.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,S,T)};function y(P,B){const b=e.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,h.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),P.mapPass===null?P.mapPass=new Ln(s.x,s.y,{format:Rs,type:kn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(B,null,b,d,v,null),h.uniforms.shadow_pass.value=P.mapPass.texture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(B,null,b,h,v,null)}function R(P,B,b,x){let S=null;const T=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)S=T;else if(S=b.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const I=S.uuid,F=B.uuid;let O=u[I];O===void 0&&(O={},u[I]=O);let L=O[F];L===void 0&&(L=S.clone(),O[F]=L,B.addEventListener("dispose",A)),S=L}if(S.visible=B.visible,S.wireframe=B.wireframe,x===zo?S.side=B.shadowSide!==null?B.shadowSide:B.side:S.side=B.shadowSide!==null?B.shadowSide:f[B.side],S.alphaMap=B.alphaMap,S.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,S.map=B.map,S.clipShadows=B.clipShadows,S.clippingPlanes=B.clippingPlanes,S.clipIntersection=B.clipIntersection,S.displacementMap=B.displacementMap,S.displacementScale=B.displacementScale,S.displacementBias=B.displacementBias,S.wireframeLinewidth=B.wireframeLinewidth,S.linewidth=B.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=b}return S}function M(P,B,b,x,S){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===zo)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);const F=e.update(P),O=P.material;if(Array.isArray(O)){const L=F.groups;for(let k=0,E=L.length;k<E;k++){const U=L[k],N=O[U.materialIndex];if(N&&N.visible){const $=R(P,N,x,S);P.onBeforeShadow(n,P,B,b,F,$,U),n.renderBufferDirect(b,null,F,$,P,U),P.onAfterShadow(n,P,B,b,F,$,U)}}}else if(O.visible){const L=R(P,O,x,S);P.onBeforeShadow(n,P,B,b,F,L,null),n.renderBufferDirect(b,null,F,L,P,null),P.onAfterShadow(n,P,B,b,F,L,null)}}const I=P.children;for(let F=0,O=I.length;F<O;F++)M(I[F],B,b,x,S)}function A(P){P.target.removeEventListener("dispose",A);for(const b in u){const x=u[b],S=P.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function $x(n,e){function t(){let j=!1;const ze=new jt;let me=null;const Oe=new jt(0,0,0,0);return{setMask:function($e){me!==$e&&!j&&(n.colorMask($e,$e,$e,$e),me=$e)},setLocked:function($e){j=$e},setClear:function($e,_e,lt,nt,qt){qt===!0&&($e*=nt,_e*=nt,lt*=nt),ze.set($e,_e,lt,nt),Oe.equals(ze)===!1&&(n.clearColor($e,_e,lt,nt),Oe.copy(ze))},reset:function(){j=!1,me=null,Oe.set(-1,0,0,0)}}}function i(){let j=!1,ze=!1,me=null,Oe=null,$e=null;return{setReversed:function(_e){if(ze!==_e){const lt=e.get("EXT_clip_control");_e?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ze=_e;const nt=$e;$e=null,this.setClear(nt)}},getReversed:function(){return ze},setTest:function(_e){_e?Z(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(_e){me!==_e&&!j&&(n.depthMask(_e),me=_e)},setFunc:function(_e){if(ze&&(_e=Q0[_e]),Oe!==_e){switch(_e){case cc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case Qo:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=_e}},setLocked:function(_e){j=_e},setClear:function(_e){$e!==_e&&($e=_e,ze&&(_e=1-_e),n.clearDepth(_e))},reset:function(){j=!1,me=null,Oe=null,$e=null,ze=!1}}}function s(){let j=!1,ze=null,me=null,Oe=null,$e=null,_e=null,lt=null,nt=null,qt=null;return{setTest:function(Ft){j||(Ft?Z(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Ft){ze!==Ft&&!j&&(n.stencilMask(Ft),ze=Ft)},setFunc:function(Ft,Bn,cn){(me!==Ft||Oe!==Bn||$e!==cn)&&(n.stencilFunc(Ft,Bn,cn),me=Ft,Oe=Bn,$e=cn)},setOp:function(Ft,Bn,cn){(_e!==Ft||lt!==Bn||nt!==cn)&&(n.stencilOp(Ft,Bn,cn),_e=Ft,lt=Bn,nt=cn)},setLocked:function(Ft){j=Ft},setClear:function(Ft){qt!==Ft&&(n.clearStencil(Ft),qt=Ft)},reset:function(){j=!1,ze=null,me=null,Oe=null,$e=null,_e=null,lt=null,nt=null,qt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},f={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,b=new et(0,0,0),x=0,S=!1,T=null,I=null,F=null,O=null,L=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=U>=2);let $=null,z={};const oe=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Te=new jt().fromArray(oe),Ce=new jt().fromArray(ae);function Xe(j,ze,me,Oe){const $e=new Uint8Array(4),_e=n.createTexture();n.bindTexture(j,_e),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<me;lt++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(ze,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,$e):n.texImage2D(ze+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$e);return _e}const Y={};Y[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),r.setFunc(Qo),bt(!1),Bt(ad),Z(n.CULL_FACE),At(Fi);function Z(j){c[j]!==!0&&(n.enable(j),c[j]=!0)}function ye(j){c[j]!==!1&&(n.disable(j),c[j]=!1)}function Qe(j,ze){return d[j]!==ze?(n.bindFramebuffer(j,ze),d[j]=ze,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ze),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ze),!0):!1}function Ue(j,ze){let me=g,Oe=!1;if(j){me=h.get(ze),me===void 0&&(me=[],h.set(ze,me));const $e=j.textures;if(me.length!==$e.length||me[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,lt=$e.length;_e<lt;_e++)me[_e]=n.COLOR_ATTACHMENT0+_e;me.length=$e.length,Oe=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(me)}function yt(j){return v!==j?(n.useProgram(j),v=j,!0):!1}const Vt={[oo]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};Vt[S0]=n.MIN,Vt[w0]=n.MAX;const gt={[E0]:n.ZERO,[T0]:n.ONE,[A0]:n.SRC_COLOR,[_f]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[R0]:n.DST_ALPHA,[C0]:n.ONE_MINUS_SRC_COLOR,[xf]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function At(j,ze,me,Oe,$e,_e,lt,nt,qt,Ft){if(j===Fi){p===!0&&(ye(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),j!==y0){if(j!==m||Ft!==S){if((y!==oo||A!==oo)&&(n.blendEquation(n.FUNC_ADD),y=oo,A=oo),Ft)switch(j){case $o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFunc(n.ONE,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",j);break}else switch(j){case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ld:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",j);break}R=null,M=null,P=null,B=null,b.set(0,0,0),x=0,m=j,S=Ft}return}$e=$e||ze,_e=_e||me,lt=lt||Oe,(ze!==y||$e!==A)&&(n.blendEquationSeparate(Vt[ze],Vt[$e]),y=ze,A=$e),(me!==R||Oe!==M||_e!==P||lt!==B)&&(n.blendFuncSeparate(gt[me],gt[Oe],gt[_e],gt[lt]),R=me,M=Oe,P=_e,B=lt),(nt.equals(b)===!1||qt!==x)&&(n.blendColor(nt.r,nt.g,nt.b,qt),b.copy(nt),x=qt),m=j,S=!1}function Mt(j,ze){j.side===ui?ye(n.CULL_FACE):Z(n.CULL_FACE);let me=j.side===ei;ze&&(me=!me),bt(me),j.blending===$o&&j.transparent===!1?At(Fi):At(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),o.setMask(j.colorWrite);const Oe=j.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),fn(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(j){T!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),T=j)}function Bt(j){j!==v0?(Z(n.CULL_FACE),j!==I&&(j===ad?n.cullFace(n.BACK):j===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),I=j}function en(j){j!==F&&(E&&n.lineWidth(j),F=j)}function fn(j,ze,me){j?(Z(n.POLYGON_OFFSET_FILL),(O!==ze||L!==me)&&(O=ze,L=me,r.getReversed()&&(ze=-ze),n.polygonOffset(ze,me))):ye(n.POLYGON_OFFSET_FILL)}function Ct(j){j?Z(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Xt(j){j===void 0&&(j=n.TEXTURE0+k-1),$!==j&&(n.activeTexture(j),$=j)}function J(j,ze,me){me===void 0&&($===null?me=n.TEXTURE0+k-1:me=$);let Oe=z[me];Oe===void 0&&(Oe={type:void 0,texture:void 0},z[me]=Oe),(Oe.type!==j||Oe.texture!==ze)&&($!==me&&(n.activeTexture(me),$=me),n.bindTexture(j,ze||Y[j]),Oe.type=j,Oe.texture=ze)}function un(){const j=z[$];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(j){Ht("WebGLState:",j)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(j){Ht("WebGLState:",j)}}function w(){try{n.texSubImage2D(...arguments)}catch(j){Ht("WebGLState:",j)}}function se(){try{n.texSubImage3D(...arguments)}catch(j){Ht("WebGLState:",j)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(j){Ht("WebGLState:",j)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){Ht("WebGLState:",j)}}function Ee(){try{n.texStorage2D(...arguments)}catch(j){Ht("WebGLState:",j)}}function Be(){try{n.texStorage3D(...arguments)}catch(j){Ht("WebGLState:",j)}}function he(){try{n.texImage2D(...arguments)}catch(j){Ht("WebGLState:",j)}}function pe(){try{n.texImage3D(...arguments)}catch(j){Ht("WebGLState:",j)}}function Ne(j){return f[j]!==void 0?f[j]:n.getParameter(j)}function He(j,ze){f[j]!==ze&&(n.pixelStorei(j,ze),f[j]=ze)}function Fe(j){Te.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Te.copy(j))}function ke(j){Ce.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Ce.copy(j))}function We(j,ze){let me=u.get(ze);me===void 0&&(me=new WeakMap,u.set(ze,me));let Oe=me.get(j);Oe===void 0&&(Oe=n.getUniformBlockIndex(ze,j.name),me.set(j,Oe))}function at(j,ze){const Oe=u.get(ze).get(j);l.get(ze)!==Oe&&(n.uniformBlockBinding(ze,Oe,j.__bindingPointIndex),l.set(ze,Oe))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,z={},d={},h=new WeakMap,g=[],v=null,p=!1,m=null,y=null,R=null,M=null,A=null,P=null,B=null,b=new et(0,0,0),x=0,S=!1,T=null,I=null,F=null,O=null,L=null,Te.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Z,disable:ye,bindFramebuffer:Qe,drawBuffers:Ue,useProgram:yt,setBlending:At,setMaterial:Mt,setFlipSided:bt,setCullFace:Bt,setLineWidth:en,setPolygonOffset:fn,setScissorTest:Ct,activeTexture:Xt,bindTexture:J,unbindTexture:un,compressedTexImage2D:Pt,compressedTexImage3D:H,texImage2D:he,texImage3D:pe,pixelStorei:He,getParameter:Ne,updateUBOMapping:We,uniformBlockBinding:at,texStorage2D:Ee,texStorage3D:Be,texSubImage2D:w,texSubImage3D:se,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:Fe,viewport:ke,reset:vt}}function Xx(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rt,c=new WeakMap,f=new Set;let d;const h=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,w){return g?new OffscreenCanvas(H,w):wa("canvas")}function p(H,w,se){let ce=1;const fe=Pt(H);if((fe.width>se||fe.height>se)&&(ce=se/Math.max(fe.width,fe.height)),ce<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const Ee=Math.floor(ce*fe.width),Be=Math.floor(ce*fe.height);d===void 0&&(d=v(Ee,Be));const he=w?v(Ee,Be):d;return he.width=Ee,he.height=Be,he.getContext("2d").drawImage(H,0,0,Ee,Be),xt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Be+")."),he}else return"data"in H&&xt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),H;return H}function m(H){return H.generateMipmaps}function y(H){n.generateMipmap(H)}function R(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(H,w,se,ce,fe,Ee=!1){if(H!==null){if(n[H]!==void 0)return n[H];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Be;ce&&(Be=e.get("EXT_texture_norm16"),Be||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=w;if(w===n.RED&&(se===n.FLOAT&&(he=n.R32F),se===n.HALF_FLOAT&&(he=n.R16F),se===n.UNSIGNED_BYTE&&(he=n.R8),se===n.UNSIGNED_SHORT&&Be&&(he=Be.R16_EXT),se===n.SHORT&&Be&&(he=Be.R16_SNORM_EXT)),w===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.R8UI),se===n.UNSIGNED_SHORT&&(he=n.R16UI),se===n.UNSIGNED_INT&&(he=n.R32UI),se===n.BYTE&&(he=n.R8I),se===n.SHORT&&(he=n.R16I),se===n.INT&&(he=n.R32I)),w===n.RG&&(se===n.FLOAT&&(he=n.RG32F),se===n.HALF_FLOAT&&(he=n.RG16F),se===n.UNSIGNED_BYTE&&(he=n.RG8),se===n.UNSIGNED_SHORT&&Be&&(he=Be.RG16_EXT),se===n.SHORT&&Be&&(he=Be.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RG8UI),se===n.UNSIGNED_SHORT&&(he=n.RG16UI),se===n.UNSIGNED_INT&&(he=n.RG32UI),se===n.BYTE&&(he=n.RG8I),se===n.SHORT&&(he=n.RG16I),se===n.INT&&(he=n.RG32I)),w===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RGB8UI),se===n.UNSIGNED_SHORT&&(he=n.RGB16UI),se===n.UNSIGNED_INT&&(he=n.RGB32UI),se===n.BYTE&&(he=n.RGB8I),se===n.SHORT&&(he=n.RGB16I),se===n.INT&&(he=n.RGB32I)),w===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),se===n.UNSIGNED_INT&&(he=n.RGBA32UI),se===n.BYTE&&(he=n.RGBA8I),se===n.SHORT&&(he=n.RGBA16I),se===n.INT&&(he=n.RGBA32I)),w===n.RGB&&(se===n.UNSIGNED_SHORT&&Be&&(he=Be.RGB16_EXT),se===n.SHORT&&Be&&(he=Be.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),w===n.RGBA){const pe=Ee?Sa:Nt.getTransfer(fe);se===n.FLOAT&&(he=n.RGBA32F),se===n.HALF_FLOAT&&(he=n.RGBA16F),se===n.UNSIGNED_BYTE&&(he=pe===Yt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&Be&&(he=Be.RGBA16_EXT),se===n.SHORT&&Be&&(he=Be.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function A(H,w){let se;return H?w===null||w===ki||w===tr?se=n.DEPTH24_STENCIL8:w===Ii?se=n.DEPTH32F_STENCIL8:w===er&&(se=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===tr?se=n.DEPTH_COMPONENT24:w===Ii?se=n.DEPTH_COMPONENT32F:w===er&&(se=n.DEPTH_COMPONENT16),se}function P(H,w){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==Rn&&H.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?w.mipmaps.length:1}function B(H){const w=H.target;w.removeEventListener("dispose",B),x(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&f.delete(w)}function b(H){const w=H.target;w.removeEventListener("dispose",b),T(w)}function x(H){const w=i.get(H);if(w.__webglInit===void 0)return;const se=H.source,ce=h.get(se);if(ce){const fe=ce[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(H),Object.keys(ce).length===0&&h.delete(se)}i.remove(H)}function S(H){const w=i.get(H);n.deleteTexture(w.__webglTexture);const se=H.source,ce=h.get(se);delete ce[w.__cacheKey],r.memory.textures--}function T(H){const w=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let fe=0;fe<w.__webglFramebuffer[ce].length;fe++)n.deleteFramebuffer(w.__webglFramebuffer[ce][fe]);else n.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[ce]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=H.textures;for(let ce=0,fe=se.length;ce<fe;ce++){const Ee=i.get(se[ce]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),r.memory.textures--),i.remove(se[ce])}i.remove(H)}let I=0;function F(){I=0}function O(){return I}function L(H){I=H}function k(){const H=I;return H>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,H}function E(H){const w=[];return w.push(H.wrapS),w.push(H.wrapT),w.push(H.wrapR||0),w.push(H.magFilter),w.push(H.minFilter),w.push(H.anisotropy),w.push(H.internalFormat),w.push(H.format),w.push(H.type),w.push(H.generateMipmaps),w.push(H.premultiplyAlpha),w.push(H.flipY),w.push(H.unpackAlignment),w.push(H.colorSpace),w.join()}function U(H,w){const se=i.get(H);if(H.isVideoTexture&&J(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&se.__version!==H.version){const ce=H.image;if(ce===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(se,H,w);return}}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+w)}function N(H,w){const se=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){ye(se,H,w);return}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+w)}function $(H,w){const se=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){ye(se,H,w);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+w)}function z(H,w){const se=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&se.__version!==H.version){Qe(se,H,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+w)}const oe={[xa]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},ae={[Rn]:n.NEAREST,[z0]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Te={[W0]:n.NEVER,[K0]:n.ALWAYS,[$0]:n.LESS,[Au]:n.LEQUAL,[X0]:n.EQUAL,[Cu]:n.GEQUAL,[q0]:n.GREATER,[Y0]:n.NOTEQUAL};function Ce(H,w){if(w.type===Ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===tl||w.magFilter===xr||w.magFilter===Ss||w.minFilter===vn||w.minFilter===tl||w.minFilter===xr||w.minFilter===Ss)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,oe[w.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,oe[w.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,oe[w.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,ae[w.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,ae[w.minFilter]),w.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rn||w.minFilter!==xr&&w.minFilter!==Ss||w.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Xe(H,w){let se=!1;H.__webglInit===void 0&&(H.__webglInit=!0,w.addEventListener("dispose",B));const ce=w.source;let fe=h.get(ce);fe===void 0&&(fe={},h.set(ce,fe));const Ee=E(w);if(Ee!==H.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,se=!0),fe[Ee].usedTimes++;const Be=fe[H.__cacheKey];Be!==void 0&&(fe[H.__cacheKey].usedTimes--,Be.usedTimes===0&&S(w)),H.__cacheKey=Ee,H.__webglTexture=fe[Ee].texture}return se}function Y(H,w,se){return Math.floor(Math.floor(H/se)/w)}function Z(H,w,se,ce){const Ee=H.updateRanges;if(Ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,se,ce,w.data);else{Ee.sort((He,Fe)=>He.start-Fe.start);let Be=0;for(let He=1;He<Ee.length;He++){const Fe=Ee[Be],ke=Ee[He],We=Fe.start+Fe.count,at=Y(ke.start,w.width,4),vt=Y(Fe.start,w.width,4);ke.start<=We+1&&at===vt&&Y(ke.start+ke.count-1,w.width,4)===at?Fe.count=Math.max(Fe.count,ke.start+ke.count-Fe.start):(++Be,Ee[Be]=ke)}Ee.length=Be+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let He=0,Fe=Ee.length;He<Fe;He++){const ke=Ee[He],We=Math.floor(ke.start/4),at=Math.ceil(ke.count/4),vt=We%w.width,j=Math.floor(We/w.width),ze=at,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,vt,j,ze,me,se,ce,w.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function ye(H,w,se){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);const fe=Xe(H,w),Ee=w.source;t.bindTexture(ce,H.__webglTexture,n.TEXTURE0+se);const Be=i.get(Ee);if(Ee.version!==Be.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const me=Nt.getPrimaries(Nt.workingColorSpace),Oe=w.colorSpace===ds?null:Nt.getPrimaries(w.colorSpace),$e=w.colorSpace===ds||me===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=p(w.image,!1,s.maxTextureSize);pe=un(w,pe);const Ne=o.convert(w.format,w.colorSpace),He=o.convert(w.type);let Fe=M(w.internalFormat,Ne,He,w.normalized,w.colorSpace,w.isVideoTexture);Ce(ce,w);let ke;const We=w.mipmaps,at=w.isVideoTexture!==!0,vt=Be.__version===void 0||fe===!0,j=Ee.dataReady,ze=P(w,pe);if(w.isDepthTexture)Fe=A(w.format===ws,w.type),vt&&(at?t.texStorage2D(n.TEXTURE_2D,1,Fe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Ne,He,null));else if(w.isDataTexture)if(We.length>0){at&&vt&&t.texStorage2D(n.TEXTURE_2D,ze,Fe,We[0].width,We[0].height);for(let me=0,Oe=We.length;me<Oe;me++)ke=We[me],at?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ke.width,ke.height,Ne,He,ke.data):t.texImage2D(n.TEXTURE_2D,me,Fe,ke.width,ke.height,0,Ne,He,ke.data);w.generateMipmaps=!1}else at?(vt&&t.texStorage2D(n.TEXTURE_2D,ze,Fe,pe.width,pe.height),j&&Z(w,pe,Ne,He)):t.texImage2D(n.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Ne,He,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Fe,We[0].width,We[0].height,pe.depth);for(let me=0,Oe=We.length;me<Oe;me++)if(ke=We[me],w.format!==yi)if(Ne!==null)if(at){if(j)if(w.layerUpdates.size>0){const $e=zd(ke.width,ke.height,w.format,w.type);for(const _e of w.layerUpdates){const lt=ke.data.subarray(_e*$e/ke.data.BYTES_PER_ELEMENT,(_e+1)*$e/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,_e,ke.width,ke.height,1,Ne,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ke.width,ke.height,pe.depth,Ne,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Fe,ke.width,ke.height,pe.depth,0,ke.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ke.width,ke.height,pe.depth,Ne,He,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Fe,ke.width,ke.height,pe.depth,0,Ne,He,ke.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&vt&&t.texStorage2D(n.TEXTURE_2D,ze,Fe,We[0].width,We[0].height);for(let me=0,Oe=We.length;me<Oe;me++)ke=We[me],w.format!==yi?Ne!==null?at?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ke.width,ke.height,Ne,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Fe,ke.width,ke.height,0,ke.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ke.width,ke.height,Ne,He,ke.data):t.texImage2D(n.TEXTURE_2D,me,Fe,ke.width,ke.height,0,Ne,He,ke.data)}else if(w.isDataArrayTexture)if(at){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Fe,pe.width,pe.height,pe.depth),j)if(w.layerUpdates.size>0){const me=zd(pe.width,pe.height,w.format,w.type);for(const Oe of w.layerUpdates){const $e=pe.data.subarray(Oe*me/pe.data.BYTES_PER_ELEMENT,(Oe+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Oe,pe.width,pe.height,1,Ne,He,$e)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ne,He,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,pe.width,pe.height,pe.depth,0,Ne,He,pe.data);else if(w.isData3DTexture)at?(vt&&t.texStorage3D(n.TEXTURE_3D,ze,Fe,pe.width,pe.height,pe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ne,He,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,pe.width,pe.height,pe.depth,0,Ne,He,pe.data);else if(w.isFramebufferTexture){if(vt)if(at)t.texStorage2D(n.TEXTURE_2D,ze,Fe,pe.width,pe.height);else{let me=pe.width,Oe=pe.height;for(let $e=0;$e<ze;$e++)t.texImage2D(n.TEXTURE_2D,$e,Fe,me,Oe,0,Ne,He,null),me>>=1,Oe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),pe.parentNode!==me){me.appendChild(pe),f.add(w),me.onpaint=Oe=>{const $e=Oe.changedElements;for(const _e of f)$e.includes(_e.image)&&(_e.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{const $e=n.RGBA,_e=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,_e,lt,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(We.length>0){if(at&&vt){const me=Pt(We[0]);t.texStorage2D(n.TEXTURE_2D,ze,Fe,me.width,me.height)}for(let me=0,Oe=We.length;me<Oe;me++)ke=We[me],at?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ne,He,ke):t.texImage2D(n.TEXTURE_2D,me,Fe,Ne,He,ke);w.generateMipmaps=!1}else if(at){if(vt){const me=Pt(pe);t.texStorage2D(n.TEXTURE_2D,ze,Fe,me.width,me.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,He,pe)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Ne,He,pe);m(w)&&y(ce),Be.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function Qe(H,w,se){if(w.image.length!==6)return;const ce=Xe(H,w),fe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+se);const Ee=i.get(fe);if(fe.version!==Ee.__version||ce===!0){t.activeTexture(n.TEXTURE0+se);const Be=Nt.getPrimaries(Nt.workingColorSpace),he=w.colorSpace===ds?null:Nt.getPrimaries(w.colorSpace),pe=w.colorSpace===ds||Be===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,He=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let _e=0;_e<6;_e++)!Ne&&!He?Fe[_e]=p(w.image[_e],!0,s.maxCubemapSize):Fe[_e]=He?w.image[_e].image:w.image[_e],Fe[_e]=un(w,Fe[_e]);const ke=Fe[0],We=o.convert(w.format,w.colorSpace),at=o.convert(w.type),vt=M(w.internalFormat,We,at,w.normalized,w.colorSpace),j=w.isVideoTexture!==!0,ze=Ee.__version===void 0||ce===!0,me=fe.dataReady;let Oe=P(w,ke);Ce(n.TEXTURE_CUBE_MAP,w);let $e;if(Ne){j&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,vt,ke.width,ke.height);for(let _e=0;_e<6;_e++){$e=Fe[_e].mipmaps;for(let lt=0;lt<$e.length;lt++){const nt=$e[lt];w.format!==yi?We!==null?j?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,nt.width,nt.height,We,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,vt,nt.width,nt.height,0,nt.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,nt.width,nt.height,We,at,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,vt,nt.width,nt.height,0,We,at,nt.data)}}}else{if($e=w.mipmaps,j&&ze){$e.length>0&&Oe++;const _e=Pt(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,vt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(He){j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Fe[_e].width,Fe[_e].height,We,at,Fe[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,vt,Fe[_e].width,Fe[_e].height,0,We,at,Fe[_e].data);for(let lt=0;lt<$e.length;lt++){const qt=$e[lt].image[_e].image;j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,qt.width,qt.height,We,at,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,vt,qt.width,qt.height,0,We,at,qt.data)}}else{j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,We,at,Fe[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,vt,We,at,Fe[_e]);for(let lt=0;lt<$e.length;lt++){const nt=$e[lt];j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,We,at,nt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,vt,We,at,nt.image[_e])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),Ee.__version=fe.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function Ue(H,w,se,ce,fe,Ee){const Be=o.convert(se.format,se.colorSpace),he=o.convert(se.type),pe=M(se.internalFormat,Be,he,se.normalized,se.colorSpace),Ne=i.get(w),He=i.get(se);if(He.__renderTarget=w,!Ne.__hasExternalTextures){const Fe=Math.max(1,w.width>>Ee),ke=Math.max(1,w.height>>Ee);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,pe,Fe,ke,w.depth,0,Be,he,null):t.texImage2D(fe,Ee,pe,Fe,ke,0,Be,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),Xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,fe,He.__webglTexture,0,Ct(w)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,fe,He.__webglTexture,Ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(H,w,se){if(n.bindRenderbuffer(n.RENDERBUFFER,H),w.depthBuffer){const ce=w.depthTexture,fe=ce&&ce.isDepthTexture?ce.type:null,Ee=A(w.stencilBuffer,fe),Be=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Xt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(w),Ee,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(w),Ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,H)}else{const ce=w.textures;for(let fe=0;fe<ce.length;fe++){const Ee=ce[fe],Be=o.convert(Ee.format,Ee.colorSpace),he=o.convert(Ee.type),pe=M(Ee.internalFormat,Be,he,Ee.normalized,Ee.colorSpace);Xt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(w),pe,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(H,w,se){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(w.depthTexture);if(fe.__renderTarget=w,(!fe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,w.depthTexture.addEventListener("dispose",B)),fe.__webglTexture===void 0){fe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,w.depthTexture);const Ne=o.convert(w.depthTexture.format),He=o.convert(w.depthTexture.type);let Fe;w.depthTexture.format===es?Fe=n.DEPTH_COMPONENT24:w.depthTexture.format===ws&&(Fe=n.DEPTH24_STENCIL8);for(let ke=0;ke<6;ke++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,w.width,w.height,0,Ne,He,null)}}else U(w.depthTexture,0);const Ee=fe.__webglTexture,Be=Ct(w),he=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,pe=w.depthTexture.format===ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===es)Xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,he,Ee,0,Be):n.framebufferTexture2D(n.FRAMEBUFFER,pe,he,Ee,0);else if(w.depthTexture.format===ws)Xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,he,Ee,0,Be):n.framebufferTexture2D(n.FRAMEBUFFER,pe,he,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(H){const w=i.get(H),se=H.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==H.depthTexture){const ce=H.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",fe)};ce.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=ce}if(H.depthTexture&&!w.__autoAllocateDepthBuffer)if(se)for(let ce=0;ce<6;ce++)Vt(w.__webglFramebuffer[ce],H,ce);else{const ce=H.texture.mipmaps;ce&&ce.length>0?Vt(w.__webglFramebuffer[0],H,0):Vt(w.__webglFramebuffer,H,0)}else if(se){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),yt(w.__webglDepthbuffer[ce],H,!1);else{const fe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Ee)}}else{const ce=H.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),yt(w.__webglDepthbuffer,H,!1);else{const fe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(H,w,se){const ce=i.get(H);w!==void 0&&Ue(ce.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&gt(H)}function Mt(H){const w=H.texture,se=i.get(H),ce=i.get(w);H.addEventListener("dispose",b);const fe=H.textures,Ee=H.isWebGLCubeRenderTarget===!0,Be=fe.length>1;if(Be||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,r.memory.textures++),Ee){se.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer[he]=[];for(let pe=0;pe<w.mipmaps.length;pe++)se.__webglFramebuffer[he][pe]=n.createFramebuffer()}else se.__webglFramebuffer[he]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)se.__webglFramebuffer[he]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(Be)for(let he=0,pe=fe.length;he<pe;he++){const Ne=i.get(fe[he]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),r.memory.textures++)}if(H.samples>0&&Xt(H)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let he=0;he<fe.length;he++){const pe=fe[he];se.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[he]);const Ne=o.convert(pe.format,pe.colorSpace),He=o.convert(pe.type),Fe=M(pe.internalFormat,Ne,He,pe.normalized,pe.colorSpace,H.isXRRenderTarget===!0),ke=Ct(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Fe,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,se.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(se.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Ue(se.__webglFramebuffer[he][pe],H,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else Ue(se.__webglFramebuffer[he],H,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let he=0,pe=fe.length;he<pe;he++){const Ne=fe[he],He=i.get(Ne);let Fe=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Fe=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,He.__webglTexture),Ce(Fe,Ne),Ue(se.__webglFramebuffer,H,Ne,n.COLOR_ATTACHMENT0+he,Fe,0),m(Ne)&&y(Fe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(he=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ce.__webglTexture),Ce(he,w),w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Ue(se.__webglFramebuffer[pe],H,w,n.COLOR_ATTACHMENT0,he,pe);else Ue(se.__webglFramebuffer,H,w,n.COLOR_ATTACHMENT0,he,0);m(w)&&y(he),t.unbindTexture()}H.depthBuffer&&gt(H)}function bt(H){const w=H.textures;for(let se=0,ce=w.length;se<ce;se++){const fe=w[se];if(m(fe)){const Ee=R(H),Be=i.get(fe).__webglTexture;t.bindTexture(Ee,Be),y(Ee),t.unbindTexture()}}}const Bt=[],en=[];function fn(H){if(H.samples>0){if(Xt(H)===!1){const w=H.textures,se=H.width,ce=H.height;let fe=n.COLOR_BUFFER_BIT;const Ee=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(H),he=w.length>1;if(he)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);const pe=H.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);const He=i.get(w[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,se,ce,0,0,se,ce,fe,n.NEAREST),l===!0&&(Bt.length=0,en.length=0,Bt.push(n.COLOR_ATTACHMENT0+Ne),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Bt.push(Ee),en.push(Ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,en)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);const He=i.get(w[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){const w=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ct(H){return Math.min(s.maxSamples,H.samples)}function Xt(H){const w=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function J(H){const w=r.render.frame;c.get(H)!==w&&(c.set(H,w),H.update())}function un(H,w){const se=H.colorSpace,ce=H.format,fe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||se!==ba&&se!==ds&&(Nt.getTransfer(se)===Yt?(ce!==yi||fe!==oi)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",se)),w}function Pt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(u.width=H.naturalWidth||H.width,u.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(u.width=H.displayWidth,u.height=H.displayHeight):(u.width=H.width,u.height=H.height),u}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=At,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qx(n,e){function t(i,s=ds){let o;const r=Nt.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bf)return n.BYTE;if(i===Sf)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===Mu)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===Af)return n.RGB;if(i===yi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Cf)return n.RED;if(i===wu)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Eu)return n.RG_INTEGER;if(i===Tu)return n.RGBA_INTEGER;if(i===la||i===ca||i===ua||i===da)if(r===Yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===la)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===la)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===_c||i===xc||i===yc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===ya||i===Tc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Mc||i===bc)return r===Yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Sc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===wc)return o.COMPRESSED_R11_EAC;if(i===Ec)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return o.COMPRESSED_RG11_EAC;if(i===Tc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ac)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Gc||i===Vc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Hc)return r===Yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===$c||i===Ma||i===Xc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Wc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _n({vertexShader:Yx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends Ds{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Zx,m={},y=t.getContextAttributes();let R=null,M=null;const A=[],P=[],B=new rt;let b=null,x=null;const S=new Jn;S.viewport=new jt;const T=new Jn;T.viewport=new jt;const I=[S,T],F=new Qm;let O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=A[Y];return Z===void 0&&(Z=new ll,A[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=A[Y];return Z===void 0&&(Z=new ll,A[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=A[Y];return Z===void 0&&(Z=new ll,A[Y]=Z),Z.getHandSpace()};function k(Y){const Z=P.indexOf(Y.inputSource);if(Z===-1)return;const ye=A[Z];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,u||r),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<A.length;Y++){const Z=P[Y];Z!==null&&(P[Y]=null,A[Y].disconnect(Z))}O=null,L=null,p.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(R),h=null,d=null,f=null,s=null,M=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(B.width,B.height,!1),x!==null){const Y=x.camera;Y.fov=x.fov,Y.zoom=x.zoom,Y.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",E),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(B),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Qe=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?ws:es,Qe=y.stencil?tr:ki);const yt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:yi,type:oi,depthTexture:new sr(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ln(h.framebufferWidth,h.framebufferHeight,{format:yi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(Y){for(let Z=0;Z<Y.removed.length;Z++){const ye=Y.removed[Z],Qe=P.indexOf(ye);Qe>=0&&(P[Qe]=null,A[Qe].disconnect(ye))}for(let Z=0;Z<Y.added.length;Z++){const ye=Y.added[Z];let Qe=P.indexOf(ye);if(Qe===-1){for(let yt=0;yt<A.length;yt++)if(yt>=P.length){P.push(ye),Qe=yt;break}else if(P[yt]===null){P[yt]=ye,Qe=yt;break}if(Qe===-1)break}const Ue=A[Qe];Ue&&Ue.connect(ye)}}const N=new X,$=new X;function z(Y,Z,ye){N.setFromMatrixPosition(Z.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);const Qe=N.distanceTo($),Ue=Z.projectionMatrix.elements,yt=ye.projectionMatrix.elements,Vt=Ue[14]/(Ue[10]-1),gt=Ue[14]/(Ue[10]+1),At=(Ue[9]+1)/Ue[5],Mt=(Ue[9]-1)/Ue[5],bt=(Ue[8]-1)/Ue[0],Bt=(yt[8]+1)/yt[0],en=Vt*bt,fn=Vt*Bt,Ct=Qe/(-bt+Bt),Xt=Ct*-bt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xt),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const J=Vt+Ct,un=gt+Ct,Pt=en-Xt,H=fn+(Qe-Xt),w=At*gt/un*J,se=Mt*gt/un*J;Y.projectionMatrix.makePerspective(Pt,H,w,se,J,un),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function oe(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),F.near=T.near=S.near=Z,F.far=T.far=S.far=ye,(O!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,L=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;const Qe=Y.parent,Ue=F.cameras;oe(F,Qe);for(let yt=0;yt<Ue.length;yt++)oe(Ue[yt],Qe);Ue.length===2?z(F,S,T):F.projectionMatrix.copy(S.projectionMatrix),x===null&&Y.isPerspectiveCamera&&(x={camera:Y,fov:Y.fov,zoom:Y.zoom}),ae(Y,F,Qe)};function ae(Y,Z,ye){ye===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Te=null;function Ce(Y,Z){if(c=Z.getViewerPose(u||r),g=Z,c!==null){const ye=c.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Qe=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Qe=!0);for(let gt=0;gt<ye.length;gt++){const At=ye[gt];let Mt=null;if(h!==null)Mt=h.getViewport(At);else{const Bt=f.getViewSubImage(d,At);Mt=Bt.viewport,gt===0&&(e.setRenderTargetTextures(M,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(M))}let bt=I[gt];bt===void 0&&(bt=new Jn,bt.layers.enable(gt),bt.viewport=new jt,I[gt]=bt),bt.matrix.fromArray(At.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(At.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),gt===0&&(F.matrix.copy(bt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Qe===!0&&F.cameras.push(bt)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const gt=f.getDepthInformation(ye[0]);gt&&gt.isValid&&gt.texture&&p.init(gt,s.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let gt=0;gt<ye.length;gt++){const At=ye[gt].camera;if(At){let Mt=m[At];Mt||(Mt=new Bf,m[At]=Mt);const bt=f.getCameraImage(At);Mt.sourceTexture=bt}}}}for(let ye=0;ye<A.length;ye++){const Qe=P[ye],Ue=A[ye];Qe!==null&&Ue!==void 0&&Ue.update(Qe,Z,u||r)}Te&&Te(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Xe=new $f;Xe.setAnimationLoop(Ce),this.setAnimationLoop=function(Y){Te=Y},this.dispose=function(){}}}const jx=new Qt,jf=new wt;jf.set(-1,0,0,0,1,0,0,0,1);function Qx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,zf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,R):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),R=y.envMap,M=y.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ey(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const P=A.program;i.uniformBlockBinding(M,P)}function u(M,A){let P=s[M.id];P===void 0&&(p(M),P=c(M),s[M.id]=P,M.addEventListener("dispose",y));const B=A.program;i.updateUBOMapping(M,B);const b=e.render.frame;o[M.id]!==b&&(d(M),o[M.id]=b)}function c(M){const A=f();M.__bindingPointIndex=A;const P=n.createBuffer(),B=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,B,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,P),P}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return Ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const A=s[M.id],P=M.uniforms,B=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,x=P.length;b<x;b++){const S=P[b];if(Array.isArray(S))for(let T=0,I=S.length;T<I;T++)h(S[T],b,T,B);else h(S,b,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,P,B){if(v(M,A,P,B)===!0){const b=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let T=0;T<x.length;T++){const I=x[T],F=m(I);g(I,M.__data,S),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(S+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function g(M,A,P){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,P)}function v(M,A,P,B){const b=M.value,x=A+"_"+P;if(B[x]===void 0)return typeof b=="number"||typeof b=="boolean"?B[x]=b:ArrayBuffer.isView(b)?B[x]=b.slice():B[x]=b.clone(),!0;{const S=B[x];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return B[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(M){const A=M.uniforms;let P=0;const B=16;for(let x=0,S=A.length;x<S;x++){const T=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,F=T.length;I<F;I++){const O=T[I],L=Array.isArray(O.value)?O.value:[O.value];for(let k=0,E=L.length;k<E;k++){const U=L[k],N=m(U),$=P%B,z=$%N.boundary,oe=$+z;P+=z,oe!==0&&B-oe<N.storage&&(P+=B-oe),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=P,P+=N.storage}}}const b=P%B;return b>0&&(P+=B-b),M.__size=P,M.__cache={},this}function m(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",M),A}function y(M){const A=M.target;A.removeEventListener("dispose",y);const P=r.indexOf(A.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function R(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ti=null;function ny(){return Ti===null&&(Ti=new Om(ty,16,16,Rs,kn),Ti.name="DFG_LUT",Ti.minFilter=vn,Ti.magFilter=vn,Ti.wrapS=Zi,Ti.wrapT=Zi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}class iy{constructor(e={}){const{canvas:t=J0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=oi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=h,p=new Set([Tu,Eu,wu]),m=new Set([oi,ki,er,tr,bu,Su]),y=new Uint32Array(4),R=new Int32Array(4),M=new X;let A=null,P=null;const B=[],b=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let T=!1,I=null,F=null,O=null,L=null;this._outputColorSpace=gn;let k=0,E=0,U=null,N=-1,$=null;const z=new jt,oe=new jt;let ae=null;const Te=new et(0);let Ce=0,Xe=t.width,Y=t.height,Z=1,ye=null,Qe=null;const Ue=new jt(0,0,Xe,Y),yt=new jt(0,0,Xe,Y);let Vt=!1;const gt=new Du;let At=!1,Mt=!1;const bt=new Qt,Bt=new X,en=new jt,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Xt(){return U===null?Z:1}let J=i;function un(C,W){return t.getContext(C,W)}let Pt,H,w,se,ce,fe,Ee,Be,he,pe,Ne,He,Fe,ke,We,at,vt,j,ze,me,Oe,$e,_e;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pu}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",Ft,!1),t.addEventListener("webglcontextcreationerror",Bn,!1),J===null){const W="webgl2";if(J=un(W,C),J===null)throw un(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(C){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),Ht("WebGLRenderer: "+C.message),C}function lt(){Pt=new n1(J),Pt.init(),Oe=new qx(J,Pt),H=new X_(J,Pt,e,Oe),w=new $x(J,Pt),H.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),F=J.createFramebuffer(),O=J.createFramebuffer(),L=J.createFramebuffer(),se=new o1(J),ce=new Lx,fe=new Xx(J,Pt,w,ce,H,Oe,se),Ee=new t1(S),Be=new ag(J),$e=new W_(J,Be),he=new i1(J,Be,se,$e),pe=new a1(J,he,Be,$e,se),j=new r1(J,H,fe),We=new q_(ce),Ne=new Px(S,Ee,Pt,H,$e,We),He=new Qx(S,ce),Fe=new Ix,ke=new Bx(Pt),vt=new V_(S,Ee,w,pe,g,l),at=new Wx(S,pe,H),_e=new ey(J,se,H,w),ze=new $_(J,Pt,se),me=new s1(J,Pt,se),se.programs=Ne.programs,S.capabilities=H,S.extensions=Pt,S.properties=ce,S.renderLists=Fe,S.shadowMap=at,S.state=w,S.info=se}v!==oi&&(x=new c1(v,t.width,t.height,a,s,o));const nt=new Jx(S,J);this.xr=nt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(Xe,Y,!1))},this.getSize=function(C){return C.set(Xe,Y)},this.setSize=function(C,W,re=!0){if(nt.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=C,Y=W,t.width=Math.floor(C*Z),t.height=Math.floor(W*Z),re===!0&&(t.style.width=C+"px",t.style.height=W+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Xe*Z,Y*Z).floor()},this.setDrawingBufferSize=function(C,W,re){Xe=C,Y=W,Z=re,t.width=Math.floor(C*re),t.height=Math.floor(W*re),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v===oi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,W,re,ne){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,W,re,ne),w.viewport(z.copy(Ue).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,W,re,ne){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,W,re,ne),w.scissor(oe.copy(yt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){w.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){Qe=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,re=!0){let ne=0;if(C){let ee=!1;if(U!==null){const ve=U.texture.format;ee=p.has(ve)}if(ee){const ve=U.texture.type,Me=m.has(ve),ue=vt.getClearColor(),we=vt.getClearAlpha(),xe=ue.r,Ke=ue.g,ht=ue.b;Me?(y[0]=xe,y[1]=Ke,y[2]=ht,y[3]=we,J.clearBufferuiv(J.COLOR,0,y)):(R[0]=xe,R[1]=Ke,R[2]=ht,R[3]=we,J.clearBufferiv(J.COLOR,0,R))}else ne|=J.COLOR_BUFFER_BIT}W&&(ne|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&J.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),vt.dispose(),Fe.dispose(),ke.dispose(),ce.dispose(),Ee.dispose(),pe.dispose(),$e.dispose(),_e.dispose(),Ne.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",le),nt.removeEventListener("sessionend",ge),Le.stop()};function qt(C){C.preventDefault(),Ea("WebGLRenderer: Context Lost."),T=!0}function Ft(){Ea("WebGLRenderer: Context Restored."),T=!1;const C=se.autoReset,W=at.enabled,re=at.autoUpdate,ne=at.needsUpdate,ee=at.type;lt(),se.autoReset=C,at.enabled=W,at.autoUpdate=re,at.needsUpdate=ne,at.type=ee}function Bn(C){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function cn(C){const W=C.target;W.removeEventListener("dispose",cn),zi(W)}function zi(C){ns(C),ce.remove(C)}function ns(C){const W=ce.get(C).programs;W!==void 0&&(W.forEach(function(re){Ne.releaseProgram(re)}),C.isShaderMaterial&&Ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,re,ne,ee,ve){W===null&&(W=fn);const Me=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ue=Lt(C,W,re,ne,ee);w.setMaterial(ne,Me);let we=re.index,xe=1;if(ne.wireframe===!0){if(we=he.getWireframeAttribute(re),we===void 0)return;xe=2}const Ke=re.drawRange,ht=re.attributes.position;let Ze=Ke.start*xe,tt=(Ke.start+Ke.count)*xe;ve!==null&&(Ze=Math.max(Ze,ve.start*xe),tt=Math.min(tt,(ve.start+ve.count)*xe)),we!==null?(Ze=Math.max(Ze,0),tt=Math.min(tt,we.count)):ht!=null&&(Ze=Math.max(Ze,0),tt=Math.min(tt,ht.count));const pt=tt-Ze;if(pt<0||pt===1/0)return;$e.setup(ee,ne,ue,re,we);let ut,st=ze;if(we!==null&&(ut=Be.get(we),st=me,st.setIndex(ut)),ee.isMesh)ne.wireframe===!0?(w.setLineWidth(ne.wireframeLinewidth*Xt()),st.setMode(J.LINES)):st.setMode(J.TRIANGLES);else if(ee.isLine){let $t=ne.linewidth;$t===void 0&&($t=1),w.setLineWidth($t*Xt()),ee.isLineSegments?st.setMode(J.LINES):ee.isLineLoop?st.setMode(J.LINE_LOOP):st.setMode(J.LINE_STRIP)}else ee.isPoints?st.setMode(J.POINTS):ee.isSprite&&st.setMode(J.TRIANGLES);if(ee.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))st.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const $t=ee._multiDrawStarts,Ge=ee._multiDrawCounts,nn=ee._multiDrawCount,St=we?Be.get(we).bytesPerElement:1,on=ce.get(ne).currentProgram.getUniforms();for(let yn=0;yn<nn;yn++)on.setValue(J,"_gl_DrawID",yn),st.render($t[yn]/St,Ge[yn])}else if(ee.isInstancedMesh)st.renderInstances(Ze,pt,ee.count);else if(re.isInstancedBufferGeometry){const $t=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ge=Math.min(re.instanceCount,$t);st.renderInstances(Ze,pt,Ge)}else st.render(Ze,pt)};function wi(C,W,re,ne){I!==null&&C.isNodeMaterial&&I.setObject(ne,C),At===!0&&We.setState(C,re,!1),C.transparent===!0&&C.side===ui&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,ct(C,W,ne),C.side=As,C.needsUpdate=!0,ct(C,W,ne),C.side=ui):ct(C,W,ne)}this.compile=function(C,W,re=null){re===null&&(re=C),I!==null&&I.renderStart(C,W,re),P=ke.get(re),P.init(W),b.push(P),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(P.pushLight(ee),ee.castShadow&&P.pushShadow(ee))}),C!==re&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(P.pushLight(ee),ee.castShadow&&P.pushShadow(ee))}),P.setupLights(),I!==null&&I.updateLights(P.state.lightsArray),Mt=this.localClippingEnabled,At=We.init(this.clippingPlanes,Mt),At===!0&&We.setGlobalState(this.clippingPlanes,W),I!==null&&at.render(P.state.shadowsArray,re,W);const ne=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const ve=ee.material;if(ve)if(Array.isArray(ve))for(let Me=0;Me<ve.length;Me++){const ue=ve[Me];wi(ue,re,W,ee),ne.add(ue)}else wi(ve,re,W,ee),ne.add(ve)}),P=b.pop(),I!==null&&I.renderEnd(),ne},this.compileAsync=function(C,W,re=null){const ne=this.compile(C,W,re);return new Promise(ee=>{function ve(){if(ne.forEach(function(Me){const we=ce.get(Me).currentProgram;(we===void 0||we.isReady())&&ne.delete(Me)}),ne.size===0){ee(C);return}setTimeout(ve,10)}Pt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Yn=null;function V(C){Yn&&Yn(C)}function le(){Le.stop()}function ge(){Le.start()}const Le=new $f;Le.setAnimationLoop(V),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(C){Yn=C,nt.setAnimationLoop(C),C===null?Le.stop():Le.start()},nt.addEventListener("sessionstart",le),nt.addEventListener("sessionend",ge),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(C,W);const re=nt.enabled===!0&&nt.isPresenting===!0,ne=x!==null&&(U===null||re)&&x.begin(S,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(W),W=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,W,U),P=ke.get(C,b.length),P.init(W),P.state.textureUnits=fe.getTextureUnits(),b.push(P),bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),gt.setFromProjectionMatrix(bt,Ui,W.reversedDepth),Mt=this.localClippingEnabled,At=We.init(this.clippingPlanes,Mt),A=Fe.get(C,B.length),A.init(),B.push(A),nt.enabled===!0&&nt.isPresenting===!0){const Me=S.xr.getDepthSensingMesh();Me!==null&&De(Me,W,-1/0,S.sortObjects)}De(C,W,0,S.sortObjects),A.finish(),I!==null&&I.updateLights(P.state.lightsArray),S.sortObjects===!0&&A.sort(ye,Qe),Ct=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ct&&vt.addToRenderList(A,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),At===!0&&We.beginShadows();const ee=P.state.shadowsArray;if(at.render(ee,C,W),At===!0&&We.endShadows(),(ne&&x.hasRenderPass())===!1){const Me=A.opaque,ue=A.transmissive;if(P.setupLights(),W.isArrayCamera){const we=W.cameras;if(ue.length>0)for(let xe=0,Ke=we.length;xe<Ke;xe++){const ht=we[xe];Ae(Me,ue,C,ht)}Ct&&vt.render(C);for(let xe=0,Ke=we.length;xe<Ke;xe++){const ht=we[xe];Ie(A,C,ht,ht.viewport)}}else ue.length>0&&Ae(Me,ue,C,W),Ct&&vt.render(C),Ie(A,C,W)}U!==null&&E===0&&(fe.updateMultisampleRenderTarget(U),fe.updateRenderTargetMipmap(U)),ne&&x.end(S),C.isScene===!0&&C.onAfterRender(S,C,W),$e.resetDefaultState(),N=-1,$=null,b.pop(),b.length>0?(P=b[b.length-1],fe.setTextureUnits(P.state.textureUnits),At===!0&&We.setGlobalState(S.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?A=B[B.length-1]:A=null,I!==null&&I.renderEnd()};function De(C,W,re,ne){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLightProbeGrid)P.pushLightProbeGrid(C);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(gt)){ne&&en.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const Me=pe.update(C),ue=C.material;ue.visible&&A.push(C,Me,ue,re,en.z,null,W)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(gt))){const Me=pe.update(C),ue=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),en.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),en.copy(Me.boundingSphere.center)),en.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(ue)){const we=Me.groups;for(let xe=0,Ke=we.length;xe<Ke;xe++){const ht=we[xe],Ze=ue[ht.materialIndex];Ze&&Ze.visible&&A.push(C,Me,Ze,re,en.z,ht,W)}}else ue.visible&&A.push(C,Me,ue,re,en.z,null,W)}}const ve=C.children;for(let Me=0,ue=ve.length;Me<ue;Me++)De(ve[Me],W,re,ne)}function Ie(C,W,re,ne){const{opaque:ee,transmissive:ve,transparent:Me}=C;P.setupLightsView(re),At===!0&&We.setGlobalState(S.clippingPlanes,re),ne&&w.viewport(z.copy(ne)),ee.length>0&&Q(ee,W,re),ve.length>0&&Q(ve,W,re),Me.length>0&&Q(Me,W,re),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ae(C,W,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ne.id]===void 0){const Ze=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ne.id]=new Ln(1,1,{generateMipmaps:!0,type:Ze?kn:oi,minFilter:Ss,samples:Math.max(4,H.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const ve=P.state.transmissionRenderTarget[ne.id],Me=ne.viewport||z;ve.setSize(Me.z*S.transmissionResolutionScale,Me.w*S.transmissionResolutionScale);const ue=S.getRenderTarget(),we=S.getActiveCubeFace(),xe=S.getActiveMipmapLevel();S.setRenderTarget(ve),S.getClearColor(Te),Ce=S.getClearAlpha(),Ce<1&&S.setClearColor(16777215,.5),S.clear(),Ct&&vt.render(re);const Ke=S.toneMapping;S.toneMapping=Oi;const ht=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),P.setupLightsView(ne),At===!0&&We.setGlobalState(S.clippingPlanes,ne),Q(C,re,ne),fe.updateMultisampleRenderTarget(ve),fe.updateRenderTargetMipmap(ve),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let tt=0,pt=W.length;tt<pt;tt++){const ut=W[tt],{object:st,geometry:$t,material:Ge,group:nn}=ut;if(Ge.side===ui&&st.layers.test(ne.layers)){const St=Ge.side;Ge.side=ei,Ge.needsUpdate=!0,Se(st,re,ne,$t,Ge,nn),Ge.side=St,Ge.needsUpdate=!0,Ze=!0}}Ze===!0&&(fe.updateMultisampleRenderTarget(ve),fe.updateRenderTargetMipmap(ve))}S.setRenderTarget(ue,we,xe),S.setClearColor(Te,Ce),ht!==void 0&&(ne.viewport=ht),S.toneMapping=Ke}function Q(C,W,re){const ne=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ve=C.length;ee<ve;ee++){const Me=C[ee],{object:ue,geometry:we,group:xe}=Me;let Ke=Me.material;Ke.allowOverride===!0&&ne!==null&&(Ke=ne),ue.layers.test(re.layers)&&Se(ue,W,re,we,Ke,xe)}}function Se(C,W,re,ne,ee,ve){I!==null&&ee.isNodeMaterial&&I.setObject(C,ee),C.onBeforeRender(S,W,re,ne,ee,ve),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(S,W,re,ne,C,ve),ee.transparent===!0&&ee.side===ui&&ee.forceSinglePass===!1?(ee.side=ei,ee.needsUpdate=!0,S.renderBufferDirect(re,W,ne,ee,C,ve),ee.side=As,ee.needsUpdate=!0,S.renderBufferDirect(re,W,ne,ee,C,ve),ee.side=ui):S.renderBufferDirect(re,W,ne,ee,C,ve),C.onAfterRender(S,W,re,ne,ee,ve)}function ct(C,W,re){W.isScene!==!0&&(W=fn);const ne=ce.get(C),ee=P.state.lights,ve=P.state.shadowsArray,Me=ee.state.version,ue=Ne.getParameters(C,ee.state,ve,W,re,P.state.lightProbeGridArray),we=Ne.getProgramCacheKey(ue);let xe=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;const Ke=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=Ee.get(C.envMap||ne.environment,Ke),ne.envMapRotation=ne.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,xe===void 0&&(C.addEventListener("dispose",cn),xe=new Map,ne.programs=xe);let ht=xe.get(we);if(ht!==void 0){if(ne.currentProgram===ht&&ne.lightsStateVersion===Me)return Ye(C,ue),ht}else ue.uniforms=Ne.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,re,ue),C.onBeforeCompile(ue,S),ht=Ne.acquireProgram(ue,we),xe.set(we,ht),ne.uniforms=ue.uniforms;const Ze=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=We.uniform),Ye(C,ue),ne.needsLights=zt(C),ne.lightsStateVersion=Me,ne.needsLights&&(Ze.ambientLightColor.value=ee.state.ambient,Ze.lightProbe.value=ee.state.probe,Ze.sunLights.value=ee.state.sun,Ze.sunLightShadows.value=ee.state.sunShadow,Ze.directionalLights.value=ee.state.directional,Ze.directionalLightShadows.value=ee.state.directionalShadow,Ze.spotLights.value=ee.state.spot,Ze.spotLightShadows.value=ee.state.spotShadow,Ze.rectAreaLights.value=ee.state.rectArea,Ze.ltc_1.value=ee.state.rectAreaLTC1,Ze.ltc_2.value=ee.state.rectAreaLTC2,Ze.pointLights.value=ee.state.point,Ze.pointLightShadows.value=ee.state.pointShadow,Ze.hemisphereLights.value=ee.state.hemi,Ze.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ze.sunShadowCascade.value=ee.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ee.state.spotLightMatrix,Ze.spotLightMap.value=ee.state.spotLightMap,Ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),ne.lightProbeGrid=P.state.lightProbeGridArray.length>0,ne.currentProgram=ht,ne.uniformsList=null,ht}function qe(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=ha.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Ye(C,W){const re=ce.get(C);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function Rt(C,W){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;M.setFromMatrixPosition(W.matrixWorld);for(let re=0,ne=C.length;re<ne;re++){const ee=C[re];if(ee.texture!==null&&ee.boundingBox.containsPoint(M))return ee}return null}function Lt(C,W,re,ne,ee){W.isScene!==!0&&(W=fn),fe.resetTextureUnits();const ve=W.fog,Me=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,ue=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Nt.workingColorSpace,we=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,xe=Ee.get(ne.envMap||Me,we),Ke=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ht=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!re.morphAttributes.position,tt=!!re.morphAttributes.normal,pt=!!re.morphAttributes.color;let ut=Oi;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ut=S.toneMapping);const st=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,$t=st!==void 0?st.length:0,Ge=ce.get(ne),nn=P.state.lights;if(At===!0&&(Mt===!0||C!==$)){const Gt=C===$&&ne.id===N;We.setState(ne,C,Gt)}let St=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==nn.state.version||Ge.outputColorSpace!==ue||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==xe||ne.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==We.numPlanes||Ge.numIntersection!==We.numIntersection)||Ge.vertexAlphas!==Ke||Ge.vertexTangents!==ht||Ge.morphTargets!==Ze||Ge.morphNormals!==tt||Ge.morphColors!==pt||Ge.toneMapping!==ut||Ge.morphTargetsCount!==$t||!!Ge.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(St=!0):(St=!0,Ge.__version=ne.version);let on=Ge.currentProgram;St===!0&&(on=ct(ne,W,ee),I&&ne.isNodeMaterial&&I.onUpdateProgram(ne,on,Ge));let yn=!1,zn=!1,mt=!1;const dt=on.getUniforms(),Dt=Ge.uniforms;if(w.useProgram(on.program)&&(yn=!0,zn=!0,mt=!0),ne.id!==N&&(N=ne.id,zn=!0),Ge.needsLights){const Gt=Rt(P.state.lightProbeGridArray,ee);Ge.lightProbeGrid!==Gt&&(Ge.lightProbeGrid=Gt,zn=!0)}if(yn||$!==C){w.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(J,"projectionMatrix",C.projectionMatrix),dt.setValue(J,"viewMatrix",C.matrixWorldInverse);const Dn=dt.map.cameraPosition;Dn!==void 0&&Dn.setValue(J,Bt.setFromMatrixPosition(C.matrixWorld)),H.logarithmicDepthBuffer&&dt.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&dt.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,zn=!0,mt=!0)}if(Ge.needsLights&&(nn.state.sunShadowMap.length>0&&dt.setValue(J,"sunShadowMap",nn.state.sunShadowMap,fe),nn.state.directionalShadowMap.length>0&&dt.setValue(J,"directionalShadowMap",nn.state.directionalShadowMap,fe),nn.state.spotShadowMap.length>0&&dt.setValue(J,"spotShadowMap",nn.state.spotShadowMap,fe),nn.state.pointShadowMap.length>0&&dt.setValue(J,"pointShadowMap",nn.state.pointShadowMap,fe)),ee.isSkinnedMesh){dt.setOptional(J,ee,"bindMatrix"),dt.setOptional(J,ee,"bindMatrixInverse");const Gt=ee.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),dt.setValue(J,"boneTexture",Gt.boneTexture,fe))}ee.isBatchedMesh&&(dt.setOptional(J,ee,"batchingTexture"),dt.setValue(J,"batchingTexture",ee._matricesTexture,fe),dt.setOptional(J,ee,"batchingIdTexture"),dt.setValue(J,"batchingIdTexture",ee._indirectTexture,fe),dt.setOptional(J,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(J,"batchingColorTexture",ee._colorsTexture,fe));const Hn=re.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&j.update(ee,re,on),(zn||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,dt.setValue(J,"receiveShadow",ee.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null&&(Dt.envMapIntensity.value=W.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=ny()),zn){if(dt.setValue(J,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&Wt(Dt,mt),ve&&ne.fog===!0&&He.refreshFogUniforms(Dt,ve),He.refreshMaterialUniforms(Dt,ne,Z,Y,P.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.lightProbeGrid){const Gt=Ge.lightProbeGrid;Dt.probesSH.value=Gt.texture,Dt.probesMin.value.copy(Gt.boundingBox.min),Dt.probesMax.value.copy(Gt.boundingBox.max),Dt.probesResolution.value.copy(Gt.resolution)}ha.upload(J,qe(Ge),Dt,fe)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ha.upload(J,qe(Ge),Dt,fe),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&dt.setValue(J,"center",ee.center),dt.setValue(J,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(J,"normalMatrix",ee.normalMatrix),dt.setValue(J,"modelMatrix",ee.matrixWorld),ne.uniformsGroups!==void 0){const Gt=ne.uniformsGroups;for(let Dn=0,ti=Gt.length;Dn<ti;Dn++){const Mo=Gt[Dn];_e.update(Mo,on),_e.bind(Mo,on)}}return on}function Wt(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function zt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,W,re){const ne=ce.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=W,ce.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const re=ce.get(C);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,re=0){U=C,k=W,E=re;let ne=null,ee=!1,ve=!1;if(C){const ue=ce.get(C);if(ue.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(J.FRAMEBUFFER,ue.__webglFramebuffer),z.copy(C.viewport),oe.copy(C.scissor),ae=C.scissorTest,w.viewport(z),w.scissor(oe),w.setScissorTest(ae),N=-1;return}else if(ue.__webglFramebuffer===void 0)fe.setupRenderTarget(C);else if(ue.__hasExternalTextures)fe.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ke=C.depthTexture;if(ue.__boundDepthTexture!==Ke){if(Ke!==null&&ce.has(Ke)&&(C.width!==Ke.image.width||C.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(C)}}const we=C.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);const xe=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(xe[W])?ne=xe[W][re]:ne=xe[W],ee=!0):C.samples>0&&fe.useMultisampledRTT(C)===!1?ne=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(xe)?ne=xe[re]:ne=xe,z.copy(C.viewport),oe.copy(C.scissor),ae=C.scissorTest}else z.copy(Ue).multiplyScalar(Z).floor(),oe.copy(yt).multiplyScalar(Z).floor(),ae=Vt;if(re!==0&&(ne=F),w.bindFramebuffer(J.FRAMEBUFFER,ne)&&w.drawBuffers(C,ne),w.viewport(z),w.scissor(oe),w.setScissorTest(ae),ee){const ue=ce.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue.__webglTexture,re)}else if(ve){const ue=W;for(let we=0;we<C.textures.length;we++){const xe=ce.get(C.textures[we]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+we,xe.__webglTexture,re,ue)}}else if(C!==null&&re!==0){const ue=ce.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ue.__webglTexture,re)}N=-1};function tn(C){const W=ce.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=H.textureFormatReadable(C.format),W.__typeReadable=H.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,re,ne,ee,ve,Me,ue=0){if(!(C&&C.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){w.bindFramebuffer(J.FRAMEBUFFER,we);try{const xe=C.textures[ue],Ke=xe.format,ht=xe.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ue);const Ze=tn(xe);if(Ze.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-ne&&re>=0&&re<=C.height-ee&&J.readPixels(W,re,ne,ee,Oe.convert(Ke),Oe.convert(ht),ve)}finally{const xe=U!==null?ce.get(U).__webglFramebuffer:null;w.bindFramebuffer(J.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(C,W,re,ne,ee,ve,Me,ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we)if(W>=0&&W<=C.width-ne&&re>=0&&re<=C.height-ee){w.bindFramebuffer(J.FRAMEBUFFER,we);const xe=C.textures[ue],Ke=xe.format,ht=xe.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ue);const Ze=tn(xe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,tt),J.bufferData(J.PIXEL_PACK_BUFFER,ve.byteLength,J.STREAM_READ),J.readPixels(W,re,ne,ee,Oe.convert(Ke),Oe.convert(ht),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);const pt=U!==null?ce.get(U).__webglFramebuffer:null;w.bindFramebuffer(J.FRAMEBUFFER,pt);const ut=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await j0(J,ut,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,tt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ve),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(tt),J.deleteSync(ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,re=0){const ne=Math.pow(2,-re),ee=Math.floor(C.image.width*ne),ve=Math.floor(C.image.height*ne),Me=W!==null?W.x:0,ue=W!==null?W.y:0;fe.setTexture2D(C,0),J.copyTexSubImage2D(J.TEXTURE_2D,re,0,0,Me,ue,ee,ve),w.unbindTexture()},this.copyTextureToTexture=function(C,W,re=null,ne=null,ee=0,ve=0){let Me,ue,we,xe,Ke,ht,Ze,tt,pt;const ut=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(re!==null)Me=re.max.x-re.min.x,ue=re.max.y-re.min.y,we=re.isBox3?re.max.z-re.min.z:1,xe=re.min.x,Ke=re.min.y,ht=re.isBox3?re.min.z:0;else{const Dt=Math.pow(2,-ee);Me=Math.floor(ut.width*Dt),ue=Math.floor(ut.height*Dt),C.isDataArrayTexture?we=ut.depth:C.isData3DTexture?we=Math.floor(ut.depth*Dt):we=1,xe=0,Ke=0,ht=0}ne!==null?(Ze=ne.x,tt=ne.y,pt=ne.z):(Ze=0,tt=0,pt=0);const st=Oe.convert(W.format),$t=Oe.convert(W.type);let Ge;W.isData3DTexture?(fe.setTexture3D(W,0),Ge=J.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(fe.setTexture2DArray(W,0),Ge=J.TEXTURE_2D_ARRAY):(fe.setTexture2D(W,0),Ge=J.TEXTURE_2D),w.activeTexture(J.TEXTURE0),w.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,W.flipY),w.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),w.pixelStorei(J.UNPACK_ALIGNMENT,W.unpackAlignment);const nn=w.getParameter(J.UNPACK_ROW_LENGTH),St=w.getParameter(J.UNPACK_IMAGE_HEIGHT),on=w.getParameter(J.UNPACK_SKIP_PIXELS),yn=w.getParameter(J.UNPACK_SKIP_ROWS),zn=w.getParameter(J.UNPACK_SKIP_IMAGES);w.pixelStorei(J.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(J.UNPACK_SKIP_PIXELS,xe),w.pixelStorei(J.UNPACK_SKIP_ROWS,Ke),w.pixelStorei(J.UNPACK_SKIP_IMAGES,ht);const mt=C.isDataArrayTexture||C.isData3DTexture,dt=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Dt=ce.get(C),Hn=ce.get(W),Gt=ce.get(Dt.__renderTarget),Dn=ce.get(Hn.__renderTarget);w.bindFramebuffer(J.READ_FRAMEBUFFER,Gt.__webglFramebuffer),w.bindFramebuffer(J.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let ti=0;ti<we;ti++)mt&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,ee,ht+ti),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ce.get(W).__webglTexture,ve,pt+ti)),J.blitFramebuffer(xe,Ke,Me,ue,Ze,tt,Me,ue,J.DEPTH_BUFFER_BIT,J.NEAREST);w.bindFramebuffer(J.READ_FRAMEBUFFER,null),w.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||ce.has(C)){const Dt=ce.get(C),Hn=ce.get(W);w.bindFramebuffer(J.READ_FRAMEBUFFER,O),w.bindFramebuffer(J.DRAW_FRAMEBUFFER,L);for(let Gt=0;Gt<we;Gt++)mt?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Dt.__webglTexture,ee,ht+Gt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Dt.__webglTexture,ee),dt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Hn.__webglTexture,ve,pt+Gt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Hn.__webglTexture,ve),ee!==0?J.blitFramebuffer(xe,Ke,Me,ue,Ze,tt,Me,ue,J.COLOR_BUFFER_BIT,J.NEAREST):dt?J.copyTexSubImage3D(Ge,ve,Ze,tt,pt+Gt,xe,Ke,Me,ue):J.copyTexSubImage2D(Ge,ve,Ze,tt,xe,Ke,Me,ue);w.bindFramebuffer(J.READ_FRAMEBUFFER,null),w.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else dt?C.isDataTexture||C.isData3DTexture?J.texSubImage3D(Ge,ve,Ze,tt,pt,Me,ue,we,st,$t,ut.data):W.isCompressedArrayTexture?J.compressedTexSubImage3D(Ge,ve,Ze,tt,pt,Me,ue,we,st,ut.data):J.texSubImage3D(Ge,ve,Ze,tt,pt,Me,ue,we,st,$t,ut):C.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ve,Ze,tt,Me,ue,st,$t,ut.data):C.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ve,Ze,tt,ut.width,ut.height,st,ut.data):J.texSubImage2D(J.TEXTURE_2D,ve,Ze,tt,Me,ue,st,$t,ut);w.pixelStorei(J.UNPACK_ROW_LENGTH,nn),w.pixelStorei(J.UNPACK_IMAGE_HEIGHT,St),w.pixelStorei(J.UNPACK_SKIP_PIXELS,on),w.pixelStorei(J.UNPACK_SKIP_ROWS,yn),w.pixelStorei(J.UNPACK_SKIP_IMAGES,zn),ve===0&&W.generateMipmaps&&J.generateMipmap(Ge),w.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?fe.setTextureCube(C,0):C.isData3DTexture?fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?fe.setTexture2DArray(C,0):fe.setTexture2D(C,0),w.unbindTexture()},this.resetState=function(){k=0,E=0,U=null,w.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}const fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sy=new za(-1,1,1,-1,0,1);class oy extends hn{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const ry=new oy;class Va{constructor(e){this._mesh=new ft(ry,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ay extends xo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ps.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Va(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ch extends xo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class ly extends xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new rt);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ay(fa),this.copyPass.material.blending=Fi,this.timer=new eg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(r instanceof ch?i=!0:r instanceof ly&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class uy extends xo{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const dy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class mo extends xo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(o,r,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Ln(o,r,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ln(o,r,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=dy;this.highPassUniforms=Ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ps.clone(fa.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:_a,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new Va(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new _n({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}}mo.BlurDirectionX=new rt(1,0);mo.BlurDirectionY=new rt(0,1);const $r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class hy extends xo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ps.clone($r.uniforms),this.material=new Hf({name:$r.name,uniforms:this.uniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader}),this._fsQuad=new Va(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_u&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Io=new X;function ci(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Io.copy(e),Io[i]=0,Io.normalize();const u=.5*r/(r+a),c=1-Io.angleTo(n)/l;return Math.sign(Io[t])===1?c*u:a/(r+a)+u+u*(1-c)}class Bu extends qn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new X,p=.5/r;for(let m=0,y=0;m<f.length;m+=3,y+=2)switch(l.fromArray(f,m),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),f[m+0]=c.x*Math.sign(l.x)+u.x*o,f[m+1]=c.y*Math.sign(l.y)+u.y*o,f[m+2]=c.z*Math.sign(l.z)+u.z*o,d[m+0]=u.x,d[m+1]=u.y,d[m+2]=u.z,Math.floor(m/g)){case 0:v.set(1,0,0),h[y+0]=ci(v,u,"z","y",o,i),h[y+1]=1-ci(v,u,"y","z",o,t);break;case 1:v.set(-1,0,0),h[y+0]=1-ci(v,u,"z","y",o,i),h[y+1]=1-ci(v,u,"y","z",o,t);break;case 2:v.set(0,1,0),h[y+0]=1-ci(v,u,"x","z",o,e),h[y+1]=ci(v,u,"z","x",o,i);break;case 3:v.set(0,-1,0),h[y+0]=1-ci(v,u,"x","z",o,e),h[y+1]=1-ci(v,u,"z","x",o,i);break;case 4:v.set(0,0,1),h[y+0]=1-ci(v,u,"x","y",o,e),h[y+1]=1-ci(v,u,"y","x",o,t);break;case 5:v.set(0,0,-1),h[y+0]=ci(v,u,"x","y",o,e),h[y+1]=1-ci(v,u,"y","x",o,t);break}}static fromJSON(e){return new Bu(e.width,e.height,e.depth,e.segments,e.radius)}}const uh=new Map,zu=new WeakSet,fy=n=>zu.has(n);function te(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=uh.get(r);return a||(a=new Si({color:n,roughness:e,metalness:t}),i&&(a.emissive=new et(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),zu.add(a),uh.set(r,a)),a}function K(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new Bu(n,e,t,2,o):new qn(n,e,t);return r.translate(0,e/2,0),new ft(r,i)}function ot(n,e,t,i,s=28){const o=new Kn(n,e,t,s);return o.translate(0,t/2,0),new ft(o,i)}function G(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function fs(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const dh=2.4;function yo(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Is(t);return i.wrapS=i.wrapT=xa,i.colorSpace=gn,i.anisotropy=8,i}function Ls(n,e){const t=new et(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function hh(n){return yo(1024,(e,t)=>{const i=fs(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=Ls(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function fh(n,e,t){return yo(512,(i,s)=>{const o=fs(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=Ls(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function py(){return yo(512,(n,e)=>{const t=fs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=Ls("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function my(){return yo(512,(n,e)=>{const t=fs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ls("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function gy(){return yo(512,(n,e)=>{const t=fs(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ls("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function vy(){return yo(512,(n,e)=>{const t=fs(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ls("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ls("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const ph={marble:gy,carpet:vy,paving:py,grass:my,oak:()=>hh("#c7a47c"),walnut:()=>hh("#94705a"),tile:()=>fh("#d5dade",4,"#aab0b8"),stone:()=>fh("#a2a7ae",3,"#7c828b")},Xr=new Map;function _y(n){const e=ph[n]?n:"oak";return Xr.has(e)||(Xr.set(e,new Si({map:ph[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),zu.add(Xr.get(e))),Xr.get(e)}function xy(n,e){const t=new Bi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/dh,i.getZ(r)/dh);const o=new ft(t,_y(e));return o.receiveShadow=!0,o}const ro=.2,Qf=.1,mh=.14,to=1e-4,gh=.15,vh=.05,yy=.28,Uo=n=>Math.round(n*1e3);function My(n){const e=new Map,t=(a,l)=>{const u=`${a}:${Uo(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${Uo(a.from[1])}`:`z:${Uo(a.from[0])}`,c=e.get(u);if(!c)continue;const f=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...f),b:Math.max(...f)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[Uo(c.a),Uo(c.b)]))].sort((c,f)=>c-f).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const f=(l[c]+l[c+1])/2,d=a.edges.filter(v=>v.a<f&&f<v.b);if(!d.length||d.length>1&&d.every(v=>v.room===d[0].room))continue;const h={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(v=>v.a<f&&f<v.b)||null},g=u[u.length-1];g&&Math.abs(g.b-h.a)<to&&g.kind===h.kind&&g.inside===h.inside&&g.opening===h.opening?g.b=h.b:u.push(h)}u.forEach((c,f)=>{c.freeA=!(u[f-1]&&Math.abs(u[f-1].b-c.a)<to),c.freeB=!(u[f+1]&&Math.abs(u[f+1].a-c.b)<to)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?ro:Qf)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<to&&u.a-to<=a.c&&a.c<=u.b+to);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function by(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,f,d,h]of a){const g=d==="h"?u:l;let v=[[d==="h"?l:u,d==="h"?c:f]];for(const p of n){if(!(d==="h"?h<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:h<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[y,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];v=v.flatMap(([M,A])=>[[M,Math.min(A,y)],[Math.max(M,R),A]].filter(([P,B])=>B-P>1e-6))}for(const[p,m]of v)e.push(d==="h"?[p,g,m,g]:[g,p,g,m])}}return e}function Sy(n,e=n.levels[0]){const t=new Ot,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===e.id),a=n.openings.filter(S=>S.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:f}=e.bounds;if(e.elevation===0){const S=K(c-l+.7,.3,f-u+.7,te("#141927",{rough:.9}),{r:.12});G(S,(l+c)/2,-.305,(u+f)/2),S.receiveShadow=!0,t.add(S)}else{const S=te("#1d2232",{rough:.9});for(const T of r){const I=K(T.w+ro,va-.01,T.d+ro,S,{r:0});G(I,T.x+T.w/2,-va,T.z+T.d/2),I.receiveShadow=!0,t.add(I)}}for(const S of r){const T=xy(S,S.floor);T.userData={kind:"room",id:S.id},i.push(T),t.add(T)}const d=new hi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ui}),h=o+.06;for(const S of new Set(r.filter(T=>T.active===!1).map(T=>T.id))){const T=r.filter(I=>I.id===S);for(const I of T){const F=new ft(new Bi(I.w,I.d),d);F.rotation.x=-Math.PI/2,F.position.set(I.x+I.w/2,h+.002,I.z+I.d/2),F.renderOrder=5,t.add(F)}for(const[I,F,O,L]of by(T)){const k=Math.hypot(O-I,L-F),E=new ft(new Bi(k,h),d);E.position.set((I+O)/2,h/2+.002,(F+L)/2),F===L?E.rotation.y=0:E.rotation.y=Math.PI/2,E.renderOrder=5,t.add(E)}}const g=te(e.wallColor||"#e7e3db",{rough:.95}),v=te("#262b3a",{rough:.8}),p=[g,g,v,g,g,g],m=new hi({colorWrite:!1,depthWrite:!1}),y=new Si({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=te("#2c3142",{rough:.6}),M=(S,T,I,F,O,L,k=p,E=t)=>{const U=I-T,N=S.axis==="x"?new qn(U,O-F,L):new qn(L,O-F,U),$=new ft(N,k),z=(T+I)/2;return $.position.set(S.axis==="x"?z:S.c,(F+O)/2,S.axis==="x"?S.c:z),$.castShadow=$.receiveShadow=!0,E.add($),$},A=new Map,P=(S,T)=>{const I=`${S},${T}`;if(!A.has(I)){const F={nx:S,nz:T,tall:new Ot,curb:new Ot,near:null,up:1};t.add(F.tall,F.curb),A.set(I,F)}return A.get(I)},B=r.filter(S=>!S.outdoor);for(const S of My({roomParts:B,openings:a})){const T=S.kind==="exterior",I=T?ro:Qf,F=S.a-S.extA,O=S.b+S.extB,L=S.opening?.type;let k=t;if(T&&L!=="open"){const U=(N,$)=>{const z=M(S,F,O,N,$,I+.02,m,t);z.receiveShadow=!1};L==="window"?(U(0,S.opening.sill),U(Math.min(S.opening.head,s),s+.05)):U(0,s+.05)}if(T){const U=P(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);L!=="door"&&M(S,F,O,0,mh,I,p,U.curb),k=U.tall}if(L==="door"||L==="open")continue;const E=T?s:o;if(L==="window"&&T){const{sill:U,head:N}=S.opening;M(S,F,O,0,U,I,p,k),M(S,F,O,Math.min(N,s),s,I,p,k);const $=M(S,F,O,U,N,.03,y,k);$.castShadow=!1;const z=.05,oe=[[F,F+z,U,N],[O-z,O,U,N],[F,O,U,U+z],[F,O,N-z,N]];O-F>1.2&&oe.push([(F+O)/2-z/2,(F+O)/2+z/2,U,N]);for(const[ae,Te,Ce,Xe]of oe)M(S,ae,Te,Ce,Xe,.07,R,k);continue}L!=="window"&&(M(S,F,O,0,E,I,p,k),!T&&o<s&&(M(S,F,O,o,s,.04,m).receiveShadow=!1))}for(const S of B){const T=new ft(new qn(S.w+ro,.06,S.d+ro),m);T.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),T.castShadow=!0,t.add(T)}const b=mh/s,x=S=>{const T=S.up===0;S.curb.visible=T,S.tall.visible=!T,S.tall.scale.y=b+(1-b)*S.up*S.up*(3-2*S.up)};return{group:t,floors:i,glass:y,view(S,T){for(const I of A.values()){const F=I.nx*S+I.nz*T;I.near===null?(I.near=F>gh,I.up=I.near?0:1,x(I)):I.near=F>gh+(I.near?-vh:vh)}},update(S){let T=!1,I=!1;for(const F of A.values()){const O=F.near?0:1;if(F.up===O)continue;const L=S/yy;F.up=O>F.up?Math.min(O,F.up+L):Math.max(O,F.up-L),x(F),F.up===O?I=!0:T=!0}return T?"moving":I?"stopped":null}}}const cs="#a98459",no="#5a4334",Xi="#eceae5",Mn="#1b1c21",io="#9a9fa8",sn=(...n)=>{const e=new Ot;return e.add(...n.flat().filter(Boolean)),e};function pa(n,e=.75){return`#${new et(n).multiplyScalar(e).getHexString()}`}function Ri(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(ot(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function _h(n,e,t,i){const s=te(t,{rough:1}),o=te(pa(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Ri(n,e,.1,te(Mn,{rough:.5}),.08),G(K(n,.2,e,o,{r:.05}),0,.1,0),G(K(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(G(K(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const f=-a/2+u*(c+.5);l.push(G(K(u-.02,.17,e-.3,s,{r:.06}),f,.3,.1));const d=G(K(u-.04,.36,.16,s,{r:.07}),f,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return sn(l)}function qr(n=Mn){const e=te(n,{rough:.7}),t=G(K(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,sn(...Ri(.42,.42,.44,e,.04,.015),G(K(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const xh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],yh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Mh=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Yr({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=te(t||xh[e%xh.length],{rough:.85}),o=te(i,{rough:.85}),r=te(yh[e%yh.length],{rough:.7}),a=te(Mh[e%Mh.length],{rough:.9}),l=te("#141414",{rough:.6}),u=new ft(new Li(.105,18,14),r),c=new ft(new Li(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),f=new Ot;return n==="sit"?(f.add(G(K(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(K(.3,.47,.12,o,{r:.04}),0,.02,.36),G(K(.3,.05,.22,l,{r:.02}),0,0,.42),G(K(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(K(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(K(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(K(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(K(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(K(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(f.add(G(K(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(K(.13,.82,.15,o,{r:.05}),.085,.03,0),G(K(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(K(.14,.05,.26,l,{r:.02}),.085,0,.04),G(K(.4,.6,.23,s,{r:.08}),0,.82,0),G(K(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(K(.085,.58,.1,s,{r:.04}),.245,.84,0),G(K(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new X(0,.012,-.012)),f.add(u,c),f}function wy(n){return[G(K(n,.04,.65,te(cs,{rough:.55}),{r:.012}),0,.72,0),...Ri(n,.65,.72,te(Mn),.06,.02),G(K(.56,.34,.025,te(Mn,{rough:.3}),{r:.008}),0,.86,-.18),G(K(.2,.1,.12,te(Mn),{r:.008}),0,.76,-.18)]}function xs(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(K(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const ep={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=sn(G(K(n[0],.016,n[1],te(e,{rough:1}),{r:.006}),0,0,0),G(K(n[0]-.24,.018,n[1]-.24,te(pa(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=_h(n,.95,e,n>2?3:2),i=G(K(.36,.36,.12,te("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return _h(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=te(cs,{rough:.6});return sn(G(K(n,.04,.58,e,{r:.015}),0,.36,0),G(K(n-.16,.02,.44,te(Mn,{rough:.5}),{r:.008}),0,.14,0),...Ri(n,.58,.36,te(Mn,{rough:.5}),.07,.015),G(K(.24,.035,.17,te("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(ot(.05,.04,.09,te(Xi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new Si({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return sn(G(K(n,.36,.4,te(no,{rough:.6}),{r:.015}),0,.1,0),...Ri(n,.4,.1,te(Mn),.08,.015),...xs(n,.3,.13,.2,3,te(Mn)),G(K(e+.03,t+.03,.035,te(Mn,{rough:.4}),{r:.008}),0,.72,-.15),G(K(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),G(K(.5,.07,.09,te("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return sn(G(K(n,.36,.4,te(no,{rough:.6}),{r:.015}),0,.1,0),...Ri(n,.4,.1,te(Mn),.08,.015),...xs(n,.3,.13,.2,3,te(Mn)))},sideboard({width:n=1.6}){return sn(...Ri(n,.42,.16,te(Mn),.07,.015),G(K(n,.6,.42,te(cs,{rough:.6}),{r:.015}),0,.16,0),...xs(n,.54,.19,.21,4,te(no)),G(ot(.07,.05,.26,te("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(K(.3,.05,.2,te("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=te("#b48d63",{rough:.55}),s=sn(G(K(n,.05,.95,i,{r:.02}),0,.71,0),...Ri(n,.95,.71,te(Mn,{rough:.5}),.1,.028),G(ot(.16,.1,.07,te(Xi,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=qr("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=sn(G(K(n-.12,.88,.62,te("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(K(n,.05,.86,te("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(sn(G(ot(.16,.16,.012,te(Mn,{rough:.4})),s,0,.62),G(ot(.015,.015,.64,te(io,{rough:.3,metal:.8}),10),s,0,.62),G(ot(.17,.15,.05,te("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=te("#e4e1da",{rough:.6}),i=te("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=sn(G(K(n,.86,.6,t,{r:.008}),0,0,0),...xs(n,.78,.06,.3,s,i),G(K(n+.02,.04,.63,te("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(K(.58,.012,.5,te("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(K(.5,.012,.38,te(io,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(ot(.015,.015,.24,te(io,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(G(K(n,.72,.35,t,{r:.008}),0,1.48,-.125),...xs(n,.66,1.51,.05,s,i),G(K(.7,.1,.42,te("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=te("#c5c9d0",{rough:.35,metal:.5});return sn(G(K(.7,1.92,.68,n,{r:.025}),0,0,0),G(K(.66,.008,.005,te("#7c8088"),{r:0}),0,1.25,.34),G(K(.02,.5,.03,te("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(K(.02,.4,.03,te("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=te("#f1efea",{rough:1}),s=sn(G(K(n+.1,.26,2.1+.04,te(no,{rough:.7}),{r:.03}),0,.04,0),G(K(n+.16,1.02,.1,te(pa(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(K(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(K(n+.05,.13,2.1*.63,te(e,{rough:1}),{r:.06}),0,.4,2.1*.17),G(K(n+.06,.05,.3,te(pa(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(K(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return sn(G(K(.46,.44,.4,te(cs,{rough:.6}),{r:.015}),0,.06,0),...Ri(.46,.4,.06,te(Mn),.06,.014),G(K(.4,.006,.005,te(no),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=sn(...Ri(n,.45,.1,te(Mn),.06,.015),G(K(n,.74,.45,te(Xi,{rough:.6}),{r:.015}),0,.1,0),G(ot(.09,.07,.18,te("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(G(K(n-.06,.006,.005,te("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=fs(Math.round(n*1e3)),t=[te("#3f7d52",{rough:.9}),te("#4f9462",{rough:.9}),te("#35694a",{rough:.9})],i=sn(G(ot(.17,.12,.3,te("#d7d0c4",{rough:.8})),0,0,0),G(ot(.15,.15,.02,te("#3a2c22",{rough:1})),0,.285,0),G(ot(.015,.02,n*.55,te("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new ft(new Nu(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new Si({color:"#b9c7dc",roughness:.12,metalness:.9});return sn(G(K(n,.62,.48,te(cs,{rough:.6}),{r:.012}),0,.2,0),...xs(n,.56,.23,.24,2,te(no)),G(K(n+.03,.04,.5,te(Xi,{rough:.25}),{r:.012}),0,.82,0),G(ot(.19,.15,.1,te(Xi,{rough:.2})),0,.86,.02),G(ot(.012,.012,.2,te(io,{rough:.2,metal:.9}),10),0,.86,-.18),G(K(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return sn(G(K(1.7,.56,.78,te(Xi,{rough:.25}),{r:.1}),0,0,0),G(K(1.5,.02,.58,te("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(ot(.014,.014,.2,te(io,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=te(Xi,{rough:.25}),e=G(ot(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=G(ot(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,sn(G(K(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=qr("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...wy(n),i];if(e){const o=Yr({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return sn(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?Yr({pose:n,look:e,shirt:t,pants:i}):sn(qr("#2b2e37"),Yr({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return sn(G(K(n,e,.6,te(Xi,{rough:.6}),{r:.015}),0,0,0),...xs(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),te("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=fs(Math.round(n*100+e*7)),i=te(cs,{rough:.6}),s=sn(G(K(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(K(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(G(K(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,f=.2+t()*.1;s.add(G(K(c,f,.2,te(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=te(Xi,{rough:.45}),o=te(cs,{rough:.5}),r=e/2,a=qr("#2b2e37");return a.position.z=r-1,sn(G(K(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(K(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(K(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),G(K(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),G(K(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(K(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(K(.5,.32,.025,te(Mn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[G(Yr({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=te("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return sn(G(K(n,t-.09,e,te("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(K(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),G(K(n*.7,.04,.16,te(io,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),G(K(n+.016,.09,e+.016,te("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=te("#d9d4cb",{rough:.9}),a=te(cs,{rough:.6}),l=new Ot;for(let h=0;h<i;h++){const g=e/2-o*(h+.5);l.add(G(K(n,s*h+s-.03,o,r,{r:0}),0,0,g)),l.add(G(K(n+.02,.03,o+.02,a,{r:.008}),0,s*(h+1)-.03,g))}const u=te(Mn,{rough:.5}),c=Math.atan2(t,e),f=Math.hypot(t,e),d=G(K(.04,.04,f,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const h of[.1,.5,.9])l.add(G(K(.025,.9,.025,u,{r:0}),n/2-.03,t*h,e/2-e*h));return l}},Aa=Object.keys(ep);function Ey(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function Ty(n){const e=new Ot;for(const t of n){const i=ep[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=ts.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const Dl=n=>n==null?[]:Array.isArray(n)?n:[n],Il=n=>n.split(".")[1]||"",Ay=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Cy={s:1,sec:1,min:60,h:3600};function bh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Ry(n){const e=ln(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let f=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{f=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{f=new Map}const h=p=>typeof p!="string"?null:p.includes(".")?p:f?.get(p)||null,g=p=>Dl(p).map(h).filter(Boolean),v=(p,m)=>{const y=p.action??p.service;return typeof y=="string"&&/\.turn_off$/.test(y)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&h(p.entity_id)===m};for(const[p,m]of c){if(!m)continue;const y=Dl(m.actions??m.action).filter(R=>R&&R.enabled!==!1);for(const R of Dl(m.triggers??m.trigger)){if(!R||R.enabled===!1)continue;const M=R.trigger??R.platform;if(M==="state"&&String(R.to)==="on"||M==="device"&&R.type==="turned_on")for(const P of g(R.entity_id)){const B=y.findIndex(S=>v(S,P));if(B<0)continue;const b=bh(R.for);let x=null;if(b)x={mode:"for",delay:b};else{const S=y.slice(0,B).filter(T=>T.delay!=null).reduce((T,I)=>T+(bh(I.delay)??NaN),0);S>0&&(x={mode:"delay",delay:S})}x&&l.set(P,[...l.get(P)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const y=r(m),R=Il(m),M=(S,T)=>y.find(I=>a(I)===S)||(i[T]?T:null),A={entity:m,autos:l.get(m)||[]},P=M("auto_off_at",`sensor.${R}_auto_off_at`);P&&(A.tplink={at:P,enabled:M("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${R}_turn_off_in`)});const B=y.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),b=(S,T)=>{let I=0;for(;I<S.length&&S[I]===T[I];)I++;return I},x=B.sort((S,T)=>b(Il(T),R)-b(Il(S),R))[0];x&&(A.countdown=x),(A.tplink||A.countdown||A.autos.length)&&t.set(p.id,A)}return t}function Py(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Ay(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(Cy[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,f=i.get(n.countdown),d=f&&f.since===s.last_changed?Math.max(f.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const f=Date.parse(u.attributes.last_triggered);f>=Date.parse(s.last_changed)-1e4&&(c=f+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function tp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Ly(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function Ul(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function Dy(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await Ry(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=ln()?.states;if(!c||!s.size)return;const f=new Map;for(const[d,h]of s){const g=Py(h,c,Date.now(),o);g&&f.set(d,g)}t?.(f)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Kr=128,Iy=.024;function Uy(){const n=document.createElement("canvas");n.width=n.height=Kr;const e=n.getContext("2d"),t=new Is(n);t.colorSpace=gn;const i=new Ta(new ir({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(Iy),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=tp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const f=Kr/2;return e.clearRect(0,0,Kr,Kr),e.beginPath(),e.arc(f,f,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(f,f,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(f,f,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,f,f-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",f,f+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const Ny=new URL("media/tv-film.mp4",document.baseURI).href;class Fy{constructor(){const e=document.createElement("video");e.src=Ny,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new Bm(e),this.texture.colorSpace=gn,this.color=new et("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,o=0,r=0;for(let l=0;l<i.length;l+=4)s+=i[l],o+=i[l+1],r+=i[l+2];const a=i.length/4;this.color.setRGB(s/a/255,o/a/255,r/a/255,gn).multiplyScalar(1.6)}catch{}}return!0}}const No=[[2200,new et("#ff9438")],[3e3,new et("#ffbd7a")],[4200,new et("#ffe2c2")],[6500,new et("#dfe9ff")]];function Oy(n,e=new et){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<No.length-1;i++){const[s,o]=No[i],[r,a]=No[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy(No[No.length-1][1])}function ma(n,e=new et){return n.color?e.set(n.color):Oy(n.temp,e)}const qi="#23262e";function Ut(){return new Si({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function so(n,e){const t=new Vf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function dn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Ba(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const ky={ceiling(n,e){const t=n.y??e-.14;return{parts:[G(ot(.012,.012,e-t-.05,te(qi),8),0,t+.05,0)],glow:[G(ot(.27,.27,.055,Ut(),40),0,t,0)],lights:[so(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ft(new Li(.17,32,20),Ut());return i.position.set(0,t,0),{parts:[G(ot(.006,.006,e-t-.15,te(qi),6),0,t+.15,0),G(ot(.04,.05,.05,te(qi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[so(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>G(ot(.055,.045,.1,Ut(),20),s,t-.05,0));return{parts:[G(K(.95,.03,.05,te(qi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[so(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=ot(.14,.19,.3,Ut(),32);return{parts:[G(ot(.15,.16,.025,te(qi,{rough:.4,metal:.5})),0,0,0),G(ot(.011,.011,1.3,te(qi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(e,0,1.28,0)],lights:[dn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[G(ot(.065,.075,.02,te(qi,{rough:.4,metal:.5})),0,e,0),G(ot(.01,.01,.18,te(qi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[G(ot(.085,.125,.17,Ut(),28),0,e+.18,0)],lights:[dn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(dn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(K(t,.022,.022,Ut(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=te("#c9a25a",{rough:.28,metal:.85}),s=Ut(),o=[G(ot(.008,.008,e-t-.12,i,8),0,t+.12,0),G(ot(.07,.03,.06,i,20),0,e-.06,0),G(new ft(new Li(.075,24,16),i),0,t+.05,0),G(ot(.02,.05,.12,i,16),0,t-.1,0)],r=new ft(new vi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,f=Math.cos(c)*.4,d=Math.sin(c)*.4,h=K(.4,.012,.012,i,{r:.004});h.geometry.translate(.2,0,0),h.rotation.y=-c,o.push(G(h,0,t+.03,0)),o.push(G(ot(.028,.02,.05,i,14),f,t+.03,d));const g=new ft(new Li(.038,16,12),s);g.scale.y=1.35,a.push(G(g,f,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,f=new ft(new Fu(.022),s);f.scale.y=1.8,a.push(G(f,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[dn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=te("#b8925a",{rough:.35,metal:.75});return{parts:[G(K(.07,.16,.02,t,{r:.006}),0,e-.08,.11),G(K(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[G(ot(.05,.05,.2,Ut(),24),0,e-.1,.2)],lights:[dn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),dn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(dn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(K(t,.045,.04,te("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[G(K(t-.02,.014,.012,Ut(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=te("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(K(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const f=-i/2+i/o*(c+.5);r.push(G(ot(.008,.008,.05,s,8),f,t-.085,0)),r.push(G(ot(.035,.04,.12,s,18),f,t-.2,0)),a.push(G(ot(.03,.03,.006,Ut(),18),f,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const f=-i/2+i/l*(c+.5),d=so((n.intensity??18)/l,t-.22);d.position.x=f,d.target.position.x=f,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(K(i,.02,.07,te("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[G(K(i-.02,.008,.05,Ut(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(K(i,.1,.035,te("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),G(K(i,.02,.16,te("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[G(K(i-.04,.012,.012,Ut(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=te("#2b2e33",{rough:.55,metal:.35});return{parts:[G(ot(.05,.06,.5,t,20),0,e,0),G(ot(.075,.075,.025,t,24),0,e+.58,0)],glow:[G(ot(.052,.052,.08,Ut(),20),0,e+.5,0)],lights:[dn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[G(ot(.065,.065,.012,te("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[G(ot(.047,.047,.006,Ut(),24),0,t-.017,0)],lights:[so(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=te("#b8925a",{rough:.3,metal:.8}),s=K(.02,.02,.14,i,{r:.006});return{parts:[G(K(.06,.08,.015,i,{r:.006}),0,e-.04,.11),G(s,0,e-.01,.18),G(K(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[G(K(t-.04,.006,.03,Ut(),{r:.002}),0,e-.021,.255)],lights:[dn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[G(K(.12,.07,.015,te("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[G(K(.09,.012,.01,Ut(),{r:.003}),0,e-.026,.118)],lights:[dn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[G(ot(.075,.075,.012,te("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[G(ot(.055,.055,.014,Ut(),24),0,e+.001,0)],lights:[dn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=te("#1f2125",{rough:.5,metal:.4}),i=ot(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[G(K(.06,.16,.02,t,{r:.006}),0,e-.08,.11),G(K(.03,.03,.1,t,{r:.006}),0,e+.02,.16),G(K(.17,.02,.17,t,{r:.004}),0,e-.3,.27),G(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(K(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[G(K(.13,.22,.13,Ut(),{r:.01}),0,e-.27,.27)],lights:[dn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=te("#1d1f24",{rough:.5}),s=[G(ot(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=Ut(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,f=u===0?0:.17,d=Math.cos(c)*f,h=Math.sin(c)*f,g=t+.15-l;s.push(G(ot(.004,.004,e-g-.07,i,6),d,g+.07,h)),o.push(G(new ft(new Li(.075,24,16),r),d,g,h))}),{parts:s,glow:o,lights:[dn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ft(new vi(i,.022,12,96),Ut());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(ot(.003,.003,e-t,te("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,t,0)],lights:[dn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=te("#2a2c30",{rough:.45,metal:.5}),i=new Ot;i.add(G(K(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(G(K(.2,.13,.01,Ut(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=so(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(K(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=te("#eceef0",{rough:.35}),i=te("#18191d",{rough:.6}),s=new ft(new vi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ft(new vi(.045,.008,8,40),Ut());return{parts:[G(K(.24,.36,.1,t,{r:.03}),0,e-.18,.16),G(K(.19,.3,.004,i,{r:.02}),0,e-.15,.211),G(s,.17,e-.06,.16),G(K(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[G(o,0,e+.02,.215)],lights:[dn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return Hy(n);const e=te(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=te("#1b2633",{rough:.08,metal:.4}),i=te("#141518",{rough:.8}),s=te("#b9bdc3",{rough:.3,metal:.85}),o=[G(K(1.86,.5,4.6,e,{r:.16}),0,.2,0),G(K(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),G(K(1.5,.06,2,e,{r:.03}),0,1.11,-.3),G(K(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),G(K(1.66,.12,.04,te("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(K(1.66,.06,.04,te("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=ot(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const f=ot(.22,.22,.02,s,20);f.geometry.translate(0,-.01,0),f.rotation.z=Math.PI/2,o.push(G(f,l*.95,.34,u*1.45))}o.push(G(K(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=K(.02,.09,.14,Ut(),{r:.01}),a=K(1.2,.015,.02,Ut(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[dn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=te(n.color||"#d8cbb8",{rough:.95}),o=ot(.014,.014,t+.2,te("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ot,f=8,d=t/2/f;for(let h=0;h<f;h++){const g=(h+.5)*d*-u;c.add(G(K(d*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(h%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=te("#e6e4df",{rough:.5}),o=te("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ot;l.userData.anim=!0;const u=[];for(let f=0;f<a;f++){const d=G(K(e,r-.008,.02,o,{r:.006}),0,t-.18-(f+1)*r,.2);u.push(d),l.add(d)}const c=G(K(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(K(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),G(K(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),G(K(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:f=>{const d=Math.round(a*(1-f));u.forEach((h,g)=>{h.visible=g<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[G(K(.085,.125,.012,te("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[G(K(.032,.062,.014,Ut(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=te("#3a3d44",{rough:.6});return{parts:[G(K(.075,.12,.012,te("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),G(K(.03,.028,.004,t,{r:.003}),0,e+.014,.118),G(K(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[G(K(.012,.012,.006,Ut(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=te("#9aa0a8",{rough:.35,metal:.7}),s=new Ot;for(let o=0;o<4;o++){const r=G(K(.62,.012,.13,te("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ot;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[G(ot(.012,.012,e-t-.12,i,8),0,t+.12,0),G(ot(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[G(new ft(new Li(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ut()),0,t+.04,0)],lights:n.hasLight===!1?[]:[dn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=te("#1c1e22",{rough:.55}),o=te("#2c3036",{rough:.45,metal:.3}),r=(v,p,m,y,R)=>{const M=new ft(v,p);return M.position.set(m,y,R),M},a=(v,p,m,y=o)=>r(new vi(v,p,6,48),y,0,t,m),l=r(new Kn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ui;const u=v=>Array.from({length:8},(p,m)=>{const y=r(new Kn(.0025,.0025,i*2-.01,4),o,0,t,v);return y.rotation.z=m*Math.PI/8,y}),c=r(new Kn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const f=r(new Kn(.035,.035,.008,24),te("#3a3e46",{rough:.4,metal:.4}),0,t,.06);f.rotation.x=Math.PI/2;const d=new Ot;for(let v=0;v<3;v++){const p=new Ot;p.add(G(K(.12,.075,.006,te("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=v*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const h=v=>G(K(.022,t-e+.01,.035,s,{r:.008}),v,e+.02,0),g=v=>{const p=r(new Kn(.026,.026,.02,20),o,v,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(K(.38,.035,.2,s,{r:.016}),0,e,-.01),G(ot(.022,.022,.014,o,20),.12,e+.035,.05),h(-i-.014),h(i+.014),g(-i-.03),g(i+.03),l,c,f,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=te(qi,{rough:.5,metal:.3}),t=new Ot;for(let i=0;i<3;i++){const s=new Ot;s.add(G(K(.16,.06,.01,te("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[G(ot(.16,.18,.03,e,24),0,0,0),G(ot(.015,.015,.97,e,8),0,.03,0),G(ot(.07,.07,.12,e,20),0,1,0),G(new ft(new vi(.2,.008,6,40),e),0,1.05,.09),t],glow:[G(K(.02,.02,.01,Ut()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new Si({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Fy;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(K(t+.03,t*.58,.04,te("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[G(K(.3,.02,.18,te("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),G(K(.06,.03,.03,te("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[G(K(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[dn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[G(K(t,.065,.12,te("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),G(K(t-.04,.045,.004,te("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[G(K(.05,.008,.004,Ut(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=te("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(ot(.11,.12,.02,t,20),0,0,0),G(ot(.012,.012,e-.1,t,8),0,.02,0)],G(K(.14,.2,.13,t,{r:.015}),0,e-.1,0),G(ot(.045,.045,.006,te("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),G(ot(.018,.018,.006,te("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[G(K(.012,.012,.004,Ut()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Sh(n,"#9cc8ff")},fridge(){const n=te("#c5c9d0",{rough:.35,metal:.5}),e=te("#70747c",{metal:.7,rough:.3});return{parts:[G(K(.7,1.92,.68,n,{r:.025}),0,0,0),G(K(.66,.008,.005,te("#7c8088"),{r:0}),0,1.25,.34),G(K(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),G(K(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[G(K(.06,.02,.006,Ut(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Sh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[G(K(.07,.05,.025,te("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[G(K(.012,.012,.004,Ut(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=te("#2b3038",{rough:.35,metal:.6}),e=te("#15171b",{rough:.8}),t=te("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,B,b=.022,x=n)=>{const S=new X(0,P[0],P[1]),T=new X(0,B[0],B[1]),I=new ft(new Kn(b,b,S.distanceTo(T),12),x);return I.position.copy(S).add(T).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new X(0,1,0),T.clone().sub(S).normalize()),I},a=P=>{const B=[],b=new ft(new vi(i,.03,10,48),e),x=new ft(new vi(i-.035,.011,8,48),t);for(const T of[b,x])T.rotation.y=Math.PI/2,T.position.set(0,s,P),B.push(T);for(let T=0;T<8;T++){const I=new ft(new Kn(.003,.003,(i-.04)*2,4),t);I.rotation.x=T*Math.PI/8,I.position.set(0,s,P),B.push(I)}const S=new ft(new Kn(.03,.03,.1,16),t);return S.rotation.z=Math.PI/2,S.position.set(0,s,P),B.push(S),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],f=[.7,.46],d=new ft(new Kn(.075,.075,.07,24),te("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const h=new ft(new Kn(.09,.09,.008,28),t);h.rotation.z=Math.PI/2,h.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);g.position.x=.07;const v=Math.atan2(f[1]-l[1],f[0]-l[0]),p=[(l[0]+f[0])/2,(l[1]+f[1])/2],m=[Math.sin(v)*.06,-Math.cos(v)*.06],y=new ft(new qn(.09,.4,.085),te("#1d2026",{rough:.45}));y.rotation.x=v,y.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const R=new ft(new qn(.094,.16,.012),Ut());R.rotation.x=v,R.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=G(K(.15,.05,.26,e,{r:.02}),0,.93,-.28),A=new ft(new Kn(.014,.014,.62,12),e);return A.rotation.z=Math.PI/2,A.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,h,g,y,M,A,r(l,f,.03),r(l,u,.024),r(u,c,.022),r(f,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(f,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[G(K(e,e,e,te("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[G(K(.03,.03,.006,Ut()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Sh(n,e){const o=te("#eef0f2",{rough:.45}),r=te("#b9bec7",{rough:.25,metal:.8}),a=te("#2a2e36",{rough:.5}),l=new Ot,u=new Si({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=G(new ft(new Uu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const h=G(K(.025,.1,.01,te("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Ot;g.add(h),g.rotation.z=d*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const f=new ft(new vi(.17,.022,10,40),r);return f.position.set(0,.4,.6/2+.012),{parts:[G(K(.6,.85,.6,o,{r:.03}),0,0,0),G(K(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(ot(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),f,l],glow:[c,G(K(.03,.012,.006,Ut(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Fo=null;function By(){if(Fo)return Fo;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Fo=new Is(n),Fo.userData.shared=!0,Fo}const wh=new et,Eh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class zy{constructor(e,t){this.cfg=e,this.id=e.id;const i=ky[e.type](e,t);this.group=new Ot,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=ts.degToRad(e.rot||0),this.model=new Ot,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Ta(new ir({map:By(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Eh[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Eh[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ft(new qn(s,o,r),new hi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new et("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,ma(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=Uy(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(wh.set("#5b6b93")),s.color.copy(wh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function Hy(n){const e=te(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=te("#141c26",{rough:.06,metal:.45}),i=te("#121316",{rough:.85}),s=te("#2a2c31",{rough:.6}),o=te("#c3c7cd",{rough:.28,metal:.85}),r=[G(K(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(K(1.94,.62,4.74,e,{r:.12}),0,.42,0),G(K(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),G(K(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),G(K(1.86,.05,1.55,e,{r:.03}),0,1,1.55),G(K(1.86,.08,.05,te("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(K(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(K(1.8,.07,.04,te("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(K(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(K(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const f=ot(.4,.4,.28,i,30);f.geometry.translate(0,-.14,0),f.rotation.z=Math.PI/2,r.push(G(f,u*.86,.4,c*1.5));const d=ot(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(K(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=K(.02,.09,.14,Ut(),{r:.01}),l=K(1.4,.015,.02,Ut(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[dn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Th=new bi,Zr=new X;class np extends Jm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new kt(e,3)),this.setAttribute("uv",new kt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Yc(t,6,1);return this.setAttribute("instanceStart",new Ni(i,3,0)),this.setAttribute("instanceEnd",new Ni(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Yc(t,6,1);return this.setAttribute("instanceColorStart",new Ni(i,3,0)),this.setAttribute("instanceColorEnd",new Ni(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Hm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Th.setFromBufferAttribute(t),this.boundingBox.union(Th))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Zr.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Zr)),Zr.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Zr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:Ps.merge([Ve.common,Ve.fog,Ve.line]),vertexShader:`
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
		`};class ip extends _n{constructor(e){super({type:"LineMaterial",uniforms:Ps.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Nl=new jt,Ah=new X,Ch=new X,Tn=new jt,An=new jt,Ai=new jt,Fl=new X,Ol=new Qt,Cn=new og,Rh=new X,Jr=new bi,jr=new ar,Ci=new jt;let Di,Es;function Ph(n,e,t){return Ci.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ci.multiplyScalar(1/Ci.w),Ci.x=Es/t.width,Ci.y=Es/t.height,Ci.applyMatrix4(n.projectionMatrixInverse),Ci.multiplyScalar(1/Ci.w),Math.abs(Math.max(Ci.x,Ci.y))}function Gy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Cn.start.fromBufferAttribute(s,a),Cn.end.fromBufferAttribute(o,a),Cn.applyMatrix4(t);const u=new X,c=new X;Di.distanceSqToSegment(Cn.start,Cn.end,c,u),c.distanceTo(u)<Es*.5&&e.push({point:c,pointOnLine:u,distance:Di.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Vy(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),f=-e.near;Di.at(1,Ai),Ai.w=1,Ai.applyMatrix4(e.matrixWorldInverse),Ai.applyMatrix4(i),Ai.multiplyScalar(1/Ai.w),Ai.x*=o.x/2,Ai.y*=o.y/2,Ai.z=0,Fl.copy(Ai),Ol.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,h=c;d<h;d++){if(Tn.fromBufferAttribute(l,d),An.fromBufferAttribute(u,d),Tn.w=1,An.w=1,Tn.applyMatrix4(Ol),An.applyMatrix4(Ol),Tn.z>f&&An.z>f)continue;if(Tn.z>f){const R=Tn.z-An.z,M=(Tn.z-f)/R;Tn.lerp(An,M)}else if(An.z>f){const R=An.z-Tn.z,M=(An.z-f)/R;An.lerp(Tn,M)}Tn.applyMatrix4(i),An.applyMatrix4(i),Tn.multiplyScalar(1/Tn.w),An.multiplyScalar(1/An.w),Tn.x*=o.x/2,Tn.y*=o.y/2,An.x*=o.x/2,An.y*=o.y/2,Cn.start.copy(Tn),Cn.start.z=0,Cn.end.copy(An),Cn.end.z=0;const v=Cn.closestPointToPointParameter(Fl,!0);Cn.at(v,Rh);const p=ts.lerp(Tn.z,An.z,v),m=p>=-1&&p<=1,y=Fl.distanceTo(Rh)<Es*.5;if(m&&y){Cn.start.fromBufferAttribute(l,d),Cn.end.fromBufferAttribute(u,d),Cn.start.applyMatrix4(r),Cn.end.applyMatrix4(r);const R=new X,M=new X;Di.distanceSqToSegment(Cn.start,Cn.end,M,R),t.push({point:M,pointOnLine:R,distance:Di.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Lh extends ft{constructor(e=new np,t=new ip({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)Ah.fromBufferAttribute(t,r),Ch.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ah.distanceTo(Ch);const o=new Yc(s,2,1);return e.setAttribute("instanceDistanceStart",new Ni(o,1,0)),e.setAttribute("instanceDistanceEnd",new Ni(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Di=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Es=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),jr.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Es*.5;else{const f=Math.max(s.near,jr.distanceToPoint(Di.origin));u=Ph(s,f,l.resolution)}if(jr.radius+=u,Di.intersectsSphere(jr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Jr.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Es*.5;else{const f=Math.max(s.near,Jr.distanceToPoint(Di.origin));c=Ph(s,f,l.resolution)}Jr.expandByScalar(c),Di.intersectsBox(Jr)!==!1&&(i?Gy(this,t):Vy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Nl),this.material.uniforms.resolution.value.set(Nl.z,Nl.w))}}const $n={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},kl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},Wy={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},sp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Qr=72,$y=2.5,Dh=.02;class Xy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=sp[e.wall];const t=new Ot;t.position.z=.1+.105;const i=te("#f3f4f6",{rough:.35});this.led=new Si({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=K(.8,.012,.075,te("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ot,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Is(this.canvas),this.tex.colorSpace=gn;const s=te("#fbfbfc",{rough:.18}),o=te("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(K(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ft(new Bi(.1,.0375),new hi({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(G(K(.94,.29,.21,i,{r:.05}),0,-.145,0),G(K(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(K(.82,.03,.09,te("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(K(.94,.006,.012,te("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(K(.115,.05,.004,te("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(K(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Ba(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new np;if(l.setPositions(new Float32Array(Qr*6)),l.setColors(new Float32Array(Qr*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(ud),this.flowCol.setUsage(ud),this.flow=new Lh(l,new ip({linewidth:2.4,vertexColors:!0,blending:_a,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Dh-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ot;c.rotation.y=u*Math.PI/2;const f=new Lh(l,this.flow.material);f.frustumCulled=!1,f.position.copy(this.flow.position),f.visible=!1,f.userData.anim=!0,c.add(f),this.group.add(c),this.flows.push(f)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Dh-(e.y+this.flow.position.y),this.seeds=Array.from({length:Qr},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ft(new qn(1.2,.6,.6),new hi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new et($n.cool),this.goalColor=this.color.clone(),this.speed=kl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=te("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(G(K(.64,.035,.64,s,{r:.012}),0,-.035,0),G(K(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(K(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=K(.46,.006,.05,r,{r:.004}),u=new Ot;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(G(K(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(K(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(G(K(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(G(K(.52,1.76,.3,i,{r:.05}),0,0,0),G(K(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(K(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(K(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new et($n[e.mode]||$n.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set($n[e.mode]||$n.cool),this.speed=kl[e.fan]??kl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:Wy[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=ts.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=ts.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,f,d,h)=>{const g=$y*f,v=.36+.5*f,p=Math.sin(this.clock*1.6+c.wobble+f*5)*.035*f,m=-s*g-.35*f*f,y=Math.max(0,this.floorY-m);d[h]=c.u*(v+y*.5)+p,d[h+1]=m+y,d[h+2]=o*g+y*.6};for(let c=0;c<Qr;c++){const f=this.seeds[c],d=(f.phase+this.clock*this.speed*f.speed)%1,h=Math.max(0,d-.085);u(f,d,e.array,c*6),u(f,h,e.array,c*6+3);const g=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*g,t.array[c*6+1]=a*g,t.array[c*6+2]=l*g,t.array[c*6+3]=r*g*.1,t.array[c*6+4]=a*g*.1,t.array[c*6+5]=l*g*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class qy{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=sp[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Is(this.canvas),this.tex.colorSpace=gn;const t=new Ot;t.position.z=.11,this.led=new Si({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(G(K(.11,.14,.022,te("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new ft(new Bi(.084,.105),new hi({map:this.tex,toneMapped:!1})),0,.008,.0125),G(K(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Ba(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ft(new qn(.45,.45,.4),new hi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new et($n.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new et($n[e.mode]||$n.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set($n[e.mode]||$n.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const Yy=n=>n.type==="thermostat"?new qy(n):new Xy(n),Ca=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Nn=.04,Ky=1/0,Zy=.45,Ih=.6;function Uh(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let f=0;f<=i&&f<e;f++)c+=o[u+f];for(let f=0;f<e;f++)r[u+f]=c/s,f+i+1<e&&(c+=o[u+f+i+1]),f-i>=0&&(c-=o[u+f-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const Nh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Jy(n,e,t){const i=new Ot,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Nn)),c=Math.max(1,Math.ceil((l-r)/Nn)),f=n.roomParts.filter(A=>A.level===t.id),d=[...new Set(f.map(A=>A.id))],h=new Int16Array(u*c).fill(-1);for(const A of f){const P=d.indexOf(A.id),B=Math.max(0,Math.floor((A.x-o)/Nn)),b=Math.min(u,Math.ceil((A.x+A.w-o)/Nn)),x=Math.max(0,Math.floor((A.z-r)/Nn)),S=Math.min(c,Math.ceil((A.z+A.d-r)/Nn));for(let T=x;T<S;T++)h.fill(P,T*u+B,T*u+b)}const g=new Set(e.flatMap(A=>A.members)),v=n.lights.filter(A=>A.level===t.id&&!A.plate&&(g.has(A.id)||!A.dumb&&!A.device));if(!v.length)return{group:i,meshes:s};const p=v.map(A=>d.indexOf(A.room)),m=d.map((A,P)=>v.map((B,b)=>b).filter(B=>p[B]===P)),y=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let A=0;A<c;A++){const P=r+(A+.5)*Nn;for(let B=0;B<u;B++){const b=h[A*u+B];if(b<0)continue;const x=o+(B+.5)*Nn;let S=1/0,T=-1;for(const I of m[b]){const F=x-v[I].pos[0],O=P-v[I].pos[1],L=F*F+O*O;L<S&&(S=L,T=I)}y[A*u+B]=T,R[A*u+B]=Math.sqrt(S)}}const M=Math.max(1,Math.round(Zy/Nn));return e.forEach((A,P)=>{const B=new Set(v.map((Y,Z)=>A.members.includes(Y.id)?Z:-1).filter(Y=>Y>=0));if(!B.size)return;const b=new Set([...B].map(Y=>d.indexOf(v[Y].room)));let x=0;const S=[...B];for(let Y=0;Y<S.length;Y++)for(let Z=Y+1;Z<S.length;Z++)x=Math.max(x,Math.hypot(v[S[Y]].pos[0]-v[S[Z]].pos[0],v[S[Y]].pos[1]-v[S[Z]].pos[1]));const T=Math.max(Ih+.3,Math.min(Ky,1.05*x/2)),I=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)B.has(y[Y])&&R[Y]<T&&b.has(h[Y])&&(I[Y]=1);for(const Y of B){const[Z,ye]=v[Y].pos,Qe=Math.ceil(Ih/Nn),Ue=Math.round((Z-o)/Nn),yt=Math.round((ye-r)/Nn);for(let Vt=Math.max(0,yt-Qe);Vt<Math.min(c,yt+Qe+1);Vt++)for(let gt=Math.max(0,Ue-Qe);gt<Math.min(u,Ue+Qe+1);gt++)(gt-Ue)**2+(Vt-yt)**2<=Qe*Qe&&b.has(h[Vt*u+gt])&&(I[Vt*u+gt]=1)}const F=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)b.has(h[Y])&&(F[Y]=1);const O=Uh(I,u,c,M),L=Uh(F,u,c,M),k=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)k[Y]=F[Y]&&L[Y]>.001?O[Y]/L[Y]:0;const E=document.createElement("canvas");E.width=u,E.height=c;const U=E.getContext("2d"),N=U.createImageData(u,c),$=new et(A.color||Ca[P%Ca.length]),[z,oe,ae]=[$.r*255,$.g*255,$.b*255];for(let Y=0;Y<u*c;Y++){const Z=k[Y],ye=Nh(.4,.5,Z),Qe=ye*(1-Nh(.5,.62,Z)),Ue=ye*.32+Qe*.68;N.data[Y*4]=z,N.data[Y*4+1]=oe,N.data[Y*4+2]=ae,N.data[Y*4+3]=Math.round(Ue*255)}U.putImageData(N,0,0);const Te=new Is(E);Te.colorSpace=gn;const Ce=new ft(new Bi(u*Nn,c*Nn),new hi({map:Te,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ce.rotation.x=-Math.PI/2,Ce.position.set(o+u*Nn/2,.008+(e.length-P)*.002,r+c*Nn/2),Ce.renderOrder=2+e.length-P;const Xe=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)Xe[Y]=k[Y]>.45?1:0;Ce.userData={kind:"zone",id:A.id,level:0,goal:0,mask:Xe,W:u,H:c},i.add(Ce),s.set(A.id,Ce)}),{group:i,meshes:s}}const jy=4;function Qy(){const n=new Si({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ft(new Iu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ft(new Li(.12,20,14),n);t.position.y=1.08+.12;const i=new Ot;i.add(e,t);const s=new ft(new Ou(.22,.3,40),new hi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ui}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ot;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function eM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(f=>u>=f.x&&u<=f.x+f.w&&c>=f.z&&c<=f.z+f.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=Qy();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,f=s(c.room);if(u.inBed){const p=i.filter(m=>r(f,m.pos[0],m.pos[1])).sort((m,y)=>Math.hypot(m.pos[0]-c.pos[0],m.pos[1]-c.pos[1])-Math.hypot(y.pos[0]-c.pos[0],y.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ts.degToRad(p.rot||0),!0}l.lying=!1;const d=ts.degToRad(c.rot||0);let h,g;if(Number.isFinite(u.distance)&&u.distance>0)h=c.pos[0]+Math.sin(d)*u.distance,g=c.pos[1]+Math.cos(d)*u.distance;else{const p=f[0];h=p?p.x+p.w/2:c.pos[0],g=p?p.z+p.d/2:c.pos[1]}let v=null;for(const p of f){const m=Math.min(Math.max(h,p.x+.3),p.x+p.w-.3),y=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),R=Math.hypot(m-h,y-g);(!v||R<v.d)&&(v={d:R,cx:m,cz:y})}return v&&(h=v.cx,g=v.cz),l.target.set(h,0,g),l.yaw=Math.atan2(c.pos[0]-h,c.pos[1]-g),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const f=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=f?1:0,f&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const f=1-Math.exp(-l*jy);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*f,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const op=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],tM=n=>op.some(e=>n[e]),nM=n=>n.userData?.live===!0;function rp(n){return!nM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function iM(n){return rp(n)?["bake",n.type,...op.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Bl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let h=d.parent;h;h=h.parent)if(h===n||e(h))return h;return n},s=(d,h)=>{for(let g=d;g&&g!==h;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Qt;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const h=i(d);if(!s(d,h))continue;const g=d.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const v=g.index?g.toNonIndexed():g.clone();l.push(v),v.attributes.normal||v.computeVertexNormals(),u.copy(h.matrixWorld).invert().multiply(d.matrixWorld),v.applyMatrix4(u);const p=u.determinant()<0,m=v.attributes.position.count,y=[].concat(d.material),R=Array.isArray(d.material)&&v.groups.length?v.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const A of R){const P=y[A.materialIndex];if(!P)continue;const B=Math.min(A.count,m-A.start);if(B<=0)continue;const b=`${iM(P)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(h)||r.set(h,new Map);const x=r.get(h);x.has(b)||x.set(b,{mat:P,bake:rp(P),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(b).parts.push({g:v,start:A.start,count:B,color:P.color,vc:P.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],f=[];for(const[d,h]of r)for(const g of h.values()){const v=g.parts.reduce((x,S)=>x+S.count,0),p=tM(g.mat),m=new Float32Array(v*3),y=new Float32Array(v*3),R=p?new Float32Array(v*2):null,M=g.bake?new Float32Array(v*3):null;let A=0;for(const x of g.parts){const S=x.g.attributes.position,T=x.g.attributes.normal,I=x.g.attributes.uv,F=x.g.attributes.color;for(let O=0;O<x.count;O++){let L=x.start+O;if(x.flip){const E=O%3;E&&(L+=E===1?1:-1)}const k=A+O;if(m[k*3]=S.getX(L),m[k*3+1]=S.getY(L),m[k*3+2]=S.getZ(L),y[k*3]=T.getX(L),y[k*3+1]=T.getY(L),y[k*3+2]=T.getZ(L),R&&(R[k*2]=I?I.getX(L):0,R[k*2+1]=I?I.getY(L):0),M){let E=x.color.r,U=x.color.g,N=x.color.b;x.vc&&F&&(E*=F.getX(L),U*=F.getY(L),N*=F.getZ(L)),M[k*3]=E,M[k*3+1]=U,M[k*3+2]=N}}A+=x.count}const P=new hn;P.setAttribute("position",new Qn(m,3)),P.setAttribute("normal",new Qn(y,3)),R&&P.setAttribute("uv",new Qn(R,2)),M&&P.setAttribute("color",new Qn(M,3)),P.computeBoundingSphere(),P.computeBoundingBox(),f.push(P);let B=g.mat;g.bake&&(B=g.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),f.push(B));const b=new ft(P,B);b.castShadow=g.cast,b.receiveShadow=g.recv,b.renderOrder=g.order,b.layers.mask=g.layers,b.userData.batched=!0,g.mat.colorWrite===!1&&(b.userData.blocker=!0),b.matrixAutoUpdate=!1,d.add(b),c.push(b)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of f)d.dispose();c.length=0}}}const zl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,sM=`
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
}`,oM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,rM=`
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
}`,ea=(n,e,t={})=>new Ln(Math.max(1,n),Math.max(1,e),{type:kn,minFilter:vn,magFilter:vn,depthBuffer:!1,...t});class aM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=ea(4,4,{depthBuffer:!0,samples:o}),this.sceneB=ea(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:ea(4,4),b:ea(4,4)})),this.down=new _n({uniforms:{tex:{value:null},texel:{value:new rt},threshold:{value:i},knee:{value:s}},vertexShader:zl,fragmentShader:sM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new _n({uniforms:{tex:{value:null},dir:{value:new rt}},vertexShader:zl,fragmentShader:oM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new _n({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:zl,fragmentShader:rM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Va(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],f=u===0?this.scene:this.levels[u-1].a;o.tex.value=f.texture,o.texel.value.set(1/f.width,1/f.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let jc=null;const Qc={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Fh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function lM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(Fh,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+Fh.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function cM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(jc)return;jc={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=lM(i,r,a,l);u?(i=u,Qc[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Qc.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const uM=()=>jc,eu="house3d.quality",dM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function hM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function fM(){try{const n=localStorage.getItem(eu);return n==="low"||n==="high"?n:null}catch{return null}}function pM(n){try{n==="low"||n==="high"?localStorage.setItem(eu,n):localStorage.removeItem(eu)}catch{}}function mM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&pM(n==="auto"?null:n);const e=hM(),t=fM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:dM.test(e)||i,source:"auto",gpu:e}}const Ts=mM();console.info(`[house3d] quality: ${Ts.low?"low":"high"} (${Ts.source}; GPU: ${Ts.gpu||"unknown"})`);const ap="house3d:layout",Hu="house3d.gfx",lp=n=>{try{return localStorage.getItem(n)}catch{return null}},Gu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function cp(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=lp(ap);return e==="split"||e==="stack"?e:null}function gM(n){Gu(ap,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const up={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},dp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},vM=Ts.low?{...up}:{...dp},Oh={low:{...up},full:{...dp}};function Vu(){try{return JSON.parse(lp(Hu)||"{}")||{}}catch{return{}}}const si=()=>({...vM,...Vu()});function kh(n){return Gu(Hu,JSON.stringify({...Vu(),...n})),si()}function _M(){return Gu(Hu,null),si()}const xM=()=>Object.keys(Vu()).length>0;function tu(){document.documentElement.classList.toggle("lowpower",!!si().flatUI)}const yM="#0a0e1a",Vn=ts.degToRad,ta=ts.clamp,MM=6,bM=89,SM=.3,wM=1.2,na=1,EM=.35;function hp(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},level:u,background:c=yM,renderer:f=null,graphics:d=null}){const h={...si(),...d};cM({lightCull:!!h.lightCull,oneTapLampShadows:!!h.fastShaders});const g=uM(),v=f||new iy({canvas:n,antialias:h.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(D,q,ie={})=>n.addEventListener(D,q,{...ie,signal:p.signal});v.setPixelRatio(Math.min(window.devicePixelRatio||1,h.pixelRatio)),v.toneMapping=Na,v.toneMappingExposure=1.05,v.shadowMap.enabled=!0,v.shadowMap.type=Wo,v.shadowMap.autoUpdate=!1;const y=new Rm;y.background=new et(c);const R=new Jn(24,1,.5,120),{minX:M,minZ:A,maxX:P,maxZ:B}=e.bounds,b=new X((M+P)/2,0,(A+B)/2),x=Math.max(P-M,B-A),S=new Map(e.levels.map(D=>[D.id,D]));let T=S.get(u)||e.levels[0];const I=e.camera.azimuth,F=e.camera.elevation,O=[];let L=null,k=3,E=!1;const U=new Map,N=new Map;let $=null;const z=.15;for(const D of e.levels){const q=new Ot;q.position.y=D.elevation;const ie=Sy(e,D),de=Ty(e.furniture.filter(be=>be.level===D.id));q.add(ie.group,de),y.add(q),U.set(D.id,{group:q,house:ie}),h.batch&&(O.push(Bl(ie.group,{isScope:be=>be.parent===ie.group&&be.isGroup})),O.push(Bl(de)))}const oe=O.flatMap(D=>D.made.filter(q=>q.userData.blocker));for(const D of oe)D.visible=!1;const ae=new Map,Te=eM(e,D=>U.get(D)?.group),Ce=[],Xe=[];for(const D of e.lights){const q=new zy(D,S.get(D.level).wallHeight);ae.set(D.id,q),U.get(D.level).group.add(q.group);for(const ie of q.lights)ie.userData.canShadow&&(ie.shadow.autoUpdate=!1,Ce.push(ie.shadow),Xe.push(ie))}const Y=[...ae.values()].filter(D=>D.movie),Z={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},ye=Math.max(1,Math.min(8,v.capabilities.maxTextures-7)),Qe=()=>h.lampShadows?Math.max(0,Math.min(ye,h.lampShadowCap??ye)):0,Ue=D=>D.lights.some(q=>q.intensity>0);function yt(D){if(h.shadowMix!==!1)return null;if(L?.castShadow)return"SpotLight";for(const q of D){const ie=q.lights.find(de=>de.userData.canShadow);if(ie)return ie.type}return null}const Vt=(D,q)=>D.lights.some(ie=>ie.userData.canShadow&&(!q||ie.type===q)),gt=(D,q)=>D.lights.find(ie=>ie.userData.canShadow&&(!q||ie.type===q))?.type;function At(D=!1){const q=[...ae.values()].filter(Pe=>Pe.cfg.level===T.id).sort((Pe,Je)=>(h.lightBudget?Ue(Je)-Ue(Pe):0)||(Z[Pe.cfg.type]??9)-(Z[Je.cfg.type]??9)),ie=yt(q),de=[],be=new Set;for(const Pe of q){if(de.length>=Qe())break;Vt(Pe,ie)&&!be.has(Pe.cfg.room)&&(de.push(Pe),be.add(Pe.cfg.room))}for(const Pe of q){if(de.length>=Qe())break;Vt(Pe,ie)&&!de.includes(Pe)&&de.push(Pe)}for(const Pe of ae.values()){const Je=de.includes(Pe);for(const it of Pe.lights)it.userData.canShadow&&(it.castShadow=Je&&(!ie||it.type===ie))}const je={PointLight:0,SpotLight:0};for(const Pe of de){const Je=gt(Pe,ie);Je in je&&je[Je]++}T.id}const Mt=new Map;for(const D of e.acs){const q=Yy(D);Mt.set(D.id,q),U.get(D.level).group.add(q.group)}if(h.batch){const D=q=>q.userData?.anim===!0;for(const q of[...ae.values(),...Mt.values()])O.push(Bl(q.group,{isScope:D}))}let bt=[];function Bt(){for(const[D,{group:q}]of U)q.visible=S.get(D).elevation<=T.elevation;for(const D of[...ae.values(),...Mt.values()])D.group.visible=D.cfg.level===T.id;bt=[...[...ae.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...Mt.values()].filter(D=>D.group.visible).map(D=>D.hit),...U.get(T.id).house.floors],At(),Ct.target.position.set(b.x,T.elevation,b.z),$?.(),k=3}function en(D){const q=Vn(I),ie=Math.sin(q)*3.2+1.5,de=Math.cos(q)*3.2-1.5,be=Vn(D-I),je=Math.cos(be),Pe=Math.sin(be);Ct.position.set(b.x+ie*je+de*Pe,T.elevation+10,b.z+de*je-ie*Pe)}const fn=new qm(9348863,724503,.42);y.add(fn);const Ct=new Fd(11124991,.6);Ct.castShadow=!1,Ct.shadow.mapSize.set(2048,2048);const Xt=Ct.shadow.camera;Xt.left=Xt.bottom=-x*.85,Xt.right=Xt.top=x*.85,Xt.near=1,Xt.far=30,Bt(),Ct.shadow.bias=-8e-4,Ct.shadow.normalBias=.04,Ct.shadow.radius=4,y.add(Ct,Ct.target);const J=Vn(e.north||0),un=new X(Math.sin(J),0,-Math.cos(J)),Pt=new X(Math.cos(J),0,Math.sin(J)),H=new Fd(16771010,0);H.castShadow=!0,L=H,H.shadow.mapSize.setScalar(h.sunDetail),Object.assign(H.shadow.camera,{left:-x*.85,bottom:-x*.85,right:x*.85,top:x*.85,near:1,far:40}),H.shadow.bias=-8e-4,H.shadow.normalBias=.04,H.shadow.radius=3,y.add(H,H.target);const w=new Map;for(const D of e.openings){if(D.type!=="window")continue;const q=D.from[1]===D.to[1],ie=Math.abs(q?D.to[0]-D.from[0]:D.to[1]-D.from[1]),de=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],be=(je,Pe)=>e.roomParts.find(Je=>Je.level===D.level&&je>Je.x&&je<Je.x+Je.w&&Pe>Je.z&&Pe<Je.z+Je.d);for(const je of[1,-1]){const Pe=q?0:je,Je=q?je:0,it=be(de[0]-Pe*.15,de[1]-Je*.15);!it||be(de[0]+Pe*.15,de[1]+Je*.15)||(w.has(it.id)||w.set(it.id,[]),w.get(it.id).push({nx:Pe,nz:Je,area:ie*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:de,len:ie,sill:D.sill??.85,head:D.head??2.1}))}}const se=[];for(const[D,q]of w){const ie=e.roomParts.filter(It=>It.id===D),de=Math.min(...ie.map(It=>It.x)),be=Math.max(...ie.map(It=>It.x+It.w)),je=Math.min(...ie.map(It=>It.z)),Pe=Math.max(...ie.map(It=>It.z+It.d)),Je=S.get(ie[0].level),it=new Ba(16773596,0,Math.max(be-de,Pe-je)*1.3,1.4);it.position.set((de+be)/2,Je.elevation+Je.wallHeight*.75,(je+Pe)/2),y.add(it),se.push({light:it,wins:q,level:Je.id})}const ce=[];for(const D of w.values())for(const q of D){const ie=S.get(q.level),de=ie.elevation+(q.sill+q.head)/2,be=new Vf(14674687,0,7,1.05,1,1.6);be.position.set(q.mid[0]+q.nx*.25,de,q.mid[1]+q.nz*.25),be.target.position.set(q.mid[0]-q.nx*2.4,ie.elevation,q.mid[1]-q.nz*2.4),be.castShadow=!1,be.visible=h.windowLight,y.add(be,be.target),ce.push({beam:be,w:q,level:ie.id})}const fe=(D,q=null)=>{const ie=document.createElement("canvas");ie.width=ie.height=128;const de=ie.getContext("2d");if(q)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=D,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(q,64,68);else{const je=de.createRadialGradient(64,64,0,64,64,64);je.addColorStop(0,D),je.addColorStop(.25,D),je.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=je,de.fillRect(0,0,128,128)}const be=new Is(ie);return be.colorSpace=gn,be},Ee=new Ta(new ir({map:fe("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Ee.scale.setScalar(x*.16),Ee.visible=!1,y.add(Ee);const Be=new Ta(new ir({map:fe("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Be.scale.setScalar(.9),y.add(Be);let he=null;function pe(){const D=new X(b.x,T.elevation,b.z);Be.position.copy(D).addScaledVector(un,x*.5+.45).setY(T.elevation+.35);const q=he?Vn(he.elevation):-1,ie=Math.max(0,Math.sin(q)),de=Math.min(1,Math.max(0,he?he.elevation/25:0)),be=he?Vn(he.azimuth):0,je=un.clone().multiplyScalar(Math.cos(be)).addScaledVector(Pt,Math.sin(be)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();H.position.copy(D).addScaledVector(je,18),H.target.position.copy(D),H.intensity=ie>0?.6+2.6*de:0;for(const Pe of se){let Je=0,it=0;for(const It of Pe.wins)Je+=It.area,it+=It.area*Math.max(0,It.nx*je.x+It.nz*je.z);Pe.light.intensity=ie>0&&Pe.level===T.id?de*(.2*Je+.8*it):0,Pe.light.color.set("#dfe9ff").lerp(new et("#ffe2b8"),Math.min(1,it/Math.max(Je,.01)))}H.color.set("#ff9a52").lerp(new et("#fff3dc"),de),Ct.intensity=.6*(1-de),fn.intensity=.42+.3*de;for(const{beam:Pe,w:Je,level:it}of ce){const It=Math.max(0,Je.nx*je.x+Je.nz*je.z)*Math.cos(q);Pe.intensity=ie>0&&it===T.id?de*Je.area*(2.2+9*It):0,Pe.color.set("#dfeaff").lerp(new et("#ffd7a0"),Math.min(1,It*1.5))}for(const Pe of U.values()){const Je=Pe.house.glass;Je&&(Je.emissive.set("#3d5fae").lerp(new et("#e6f0ff"),de),Je.emissiveIntensity=.5+1.1*de,Je.opacity=.22+.25*de)}fn.color.set("#8ea6ff").lerp(new et("#bcd4ff"),de),Ee.visible=ie>0,Ee.position.copy(D).addScaledVector(je,x*1.15),Ee.material.color.set("#ffb36b").lerp(new et("#ffffff"),de)}pe(),$=pe;let Ne=null,He=null;function Fe(){if(He){for(const D of He.passes)D.dispose?.();He.dispose(),Ne?.dispose(),He=null,Ne=null}}function ke(){He||(Ne=new Ln(4,4,{type:kn,samples:4}),He=new cy(v,Ne),He.addPass(new uy(y,R)),He.addPass(new mo(new rt(4,4),.34,.5,1)),He.addPass(new hy),He.setPixelRatio(v.getPixelRatio()),qe&&Ye&&He.setSize(qe,Ye))}let We=null;const at=new rt;function vt(){We||(We=new aM(v,{samples:h.glowSamples??0}),v.getDrawingBufferSize(at),We.setSize(at.x,at.y))}const j={PointLight:3,SpotLight:2},ze={PointLight:0,SpotLight:0},me=new Set(ce.map(D=>D.beam));let Oe=null,$e=!1,_e="",lt="",nt=0;const qt=900,Ft=D=>{for(let q=D.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function Bn(){if(Oe||(Oe=[],y.traverse(D=>{(D.isPointLight||D.isSpotLight)&&Oe.push(D)})),!h.lightBudget){if($e){for(const D of Oe)D.visible=me.has(D)?h.windowLight:!0;$e=!1}return}if($e=!0,h.shadowMix===!1&&L){const D=!!h.sunShadows&&L.intensity>0;L.castShadow!==D&&(L.castShadow=D,v.shadowMap.needsUpdate=!0)}if(h.lampShadows){const D=[...ae.values()].filter(q=>q.cfg.level===T.id&&Ue(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!L?.castShadow}`;if(D!==_e&&D!==lt&&(lt=D,nt=performance.now(),Zt(2)),D!==_e&&D===lt&&performance.now()-nt<qt)Zt(2);else if(D!==_e){_e=D;const q=new Map(Xe.map(de=>[de,de.castShadow]));At(!0);let ie=!1;for(const[de,be]of q)de.castShadow!==be&&(de.shadow.needsUpdate=!0,ie=!0);ie&&(v.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const q=[],ie=[];for(const be of Oe)if(be.type===D){if(me.has(be)&&!h.windowLight){be.visible=!1;continue}Ft(be)&&(be.intensity>0||be.castShadow?q:ie).push(be)}ze[D]=Math.max(ze[D],j[D],q.length);let de=ze[D]-q.length;for(const be of q)be.visible=!0;for(const be of ie)be.visible=de>0,de--}}let cn=null,zi=[];const ns={calls:0,tris:0},wi=v.getContext();let Yn=0,V=0,le=null;function ge(){y.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),v.shadowMap.needsUpdate=!0,k=3}function Le(D){if(D<Yn)return;Yn=D+2e3;const q=wi.getError();for(let ie=0;ie<8&&wi.getError()!==wi.NO_ERROR;ie++);if(q!==wi.INVALID_OPERATION&&q!==wi.OUT_OF_MEMORY){V=0;return}V++,V===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),h.glowLite&&He&&Fe(),ge()):V===4&&h.lampShadows&&(le=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${le}`),h.lampShadows=!1,_e="",At(),ge())}const De=D=>{const q=cn?performance.now():0;cn&&zi.push(q),cn&&v.info.reset(),Ie(D),Le(performance.now()),cn&&(cn.push(performance.now()-q),ns.calls=v.info.render.calls,ns.tris=v.info.render.triangles)},Ie=D=>{Bn();const q=oe.length>0&&v.shadowMap.needsUpdate;if(q)for(const ie of oe)ie.visible=!0;if(h.glow?h.glowLite?(vt(),We.render(y,R)):(ke(),He.render(D)):v.render(y,R),q)for(const ie of oe)ie.visible=!1};let Ae=0;const Q={az:I,el:F,dist:30,target:b.clone(),goal:{az:I,el:F,dist:30,target:b.clone()},zoom:1,focus:null,pan:new X,framed:b.clone()},Se={az:I,el:F,zoom:1,pan:new X},ct=(D,q)=>q+((D-q)%360+540)%360-180;let qe=1,Ye=1,Rt=0,Lt=0,Wt=0;const zt=new X,tn=new X,C=new X,W=new X;function re(D,q){const ie=Vn(D),de=Vn(q);W.set(-Math.sin(ie)*Math.cos(de),-Math.sin(de),-Math.cos(ie)*Math.cos(de)),tn.set(Math.cos(ie),0,-Math.sin(ie)),C.crossVectors(tn,W)}function ne(D,q,ie,de){re(q,ie);const be=D.getCenter(new X),je=Math.max(.3,(Ye-Rt-Lt)/Ye),Pe=Math.tan(Vn(R.fov/2))*de*je,Je=Math.max(.4,(qe-Wt)/qe),it=Math.tan(Vn(R.fov/2))*R.aspect*de*Je;let It=0;for(let En=0;En<8;En++){zt.set(En&1?D.max.x:D.min.x,En&2?D.max.y:D.min.y,En&4?D.max.z:D.min.z).sub(be);const pr=zt.dot(W);It=Math.max(It,Math.abs(zt.dot(tn))/it-pr,Math.abs(zt.dot(C))/Pe-pr)}return{dist:It,center:be}}function ee(){const D=Q.focus;let q,ie=.96;const de=T.elevation,be=T.wallHeight;if(D?.kind==="room"){const it=e.rooms.find(It=>It.id===D.id);q=new bi(new X(it.x,de,it.z),new X(it.x+it.w,de+be*.75,it.z+it.d)),ie=.84}else if(D?.kind==="ac"){const it=Mt.get(D.id),It=it.group.getWorldPosition(new X),En=new X(0,0,1).applyQuaternion(it.group.quaternion);q=new bi().setFromCenterAndSize(new X(It.x+En.x*1.3,de+1.25,It.z+En.z*1.3),new X(3.6,2.6,3.6)),ie=.92}else{const it=T.bounds;q=new bi(new X(it.minX,de,it.minZ),new X(it.maxX,de+be*.8,it.maxZ))}const{dist:je,center:Pe}=ne(q,Q.goal.az,Q.goal.el,ie);Q.goal.dist=je*Q.zoom,Q.framed.copy(Pe);const Je=T.bounds;Q.goal.target.copy(Pe).add(Q.pan),Q.goal.target.x=ta(Q.goal.target.x,Je.minX-na,Je.maxX+na),Q.goal.target.z=ta(Q.goal.target.z,Je.minZ-na,Je.maxZ+na),Q.pan.subVectors(Q.goal.target,Pe)}function ve(D,q,ie){const de=Vn(Q.goal.az),be=2*ie*Math.tan(Vn(R.fov/2))/Ye,je=-q*be/Math.max(EM,Math.sin(Vn(Q.goal.el)));return{x:Math.cos(de)*D*be-Math.sin(de)*je,z:-Math.sin(de)*D*be-Math.cos(de)*je}}let Me=!1;function ue(){const D=Math.abs(ct(Q.goal.az,I)-I)>1||Math.abs(Q.goal.el-F)>1||Math.abs(Q.zoom-1)>.01||Q.pan.lengthSq()>.01;D!==Me&&(Me=D,l(D))}function we(){Q.focus?.kind!=="ac"&&(Se.az=Q.goal.az,Se.el=Q.goal.el),Q.focus||(Se.zoom=Q.zoom,Se.pan.copy(Q.pan)),ue()}function xe(D,q=!1){const ie=dt||Dt||performance.now()<Dn,de=q?1:1-Math.exp(-D*(ie?28:5.5)),be=Q.goal,je=Math.abs(be.az-Q.az)+Math.abs(be.el-Q.el)+Math.abs(be.dist-Q.dist)*2+Q.target.distanceTo(be.target)*4,Pe=Ye/(2*Math.tan(Vn(R.fov)/2)),Je=x*.5;Ae=(Vn(Math.abs(be.az-Q.az)+Math.abs(be.el-Q.el))*de*Je/Q.dist+Math.abs(be.dist-Q.dist)*de/Q.dist*(Je/Q.dist)+Q.target.distanceTo(be.target)*de/Q.dist)*Pe,Q.az+=(be.az-Q.az)*de,Q.el+=(be.el-Q.el)*de,Q.dist+=(be.dist-Q.dist)*de,Q.target.lerp(be.target,de),re(Q.az,Q.el),R.position.copy(Q.target).addScaledVector(W,-Q.dist),R.up.set(0,1,0),R.lookAt(Q.target);const it=Vn(Q.az);for(const{house:It}of U.values())It.view(Math.sin(it),Math.cos(it));return en(Q.az),je>.002}function Ke(D){let q=!1;for(const{house:ie}of U.values()){const de=ie.update(D);de&&(q=!0),de==="stopped"&&(E=!0)}return q}function ht(D={}){let q=0;for(const[ie,de]of ae)de.apply(t.state.lights[ie],{...D,delay:D.stagger?.25+q++*.06:0});for(const[ie,de]of Mt)de.apply(t.state.acs[ie],D);Zt()}const Ze=t.on(D=>{D.type!=="tick"&&(D.type==="light"?ae.get(D.id).apply(t.state.lights[D.id]):D.type==="ac"?Mt.get(D.id).apply(t.state.acs[D.id]):ht(),Zt())}),tt=new ng,pt=new rt;let ut=null,st=null;function $t(D,{zones:q=!1}={}){const ie=n.getBoundingClientRect();pt.set((D.clientX-ie.left)/ie.width*2-1,-((D.clientY-ie.top)/ie.height)*2+1),tt.setFromCamera(pt,R);const de=tt.intersectObjects(bt,!1),be=de.find(je=>je.object.userData.kind!=="room");if(be)return be.object.userData;if(q){const je=[...N].filter(([Je])=>Je.startsWith(`${T.id}|`)).map(([,Je])=>Je);let Pe=null;for(const Je of tt.intersectObjects(je,!1)){const it=Je.object.userData;if(!it.mask||!Je.uv)continue;const It=Math.min(it.W-1,Math.floor(Je.uv.x*it.W)),En=Math.min(it.H-1,Math.floor((1-Je.uv.y)*it.H));it.mask[It+En*it.W]&&(!Pe||Je.object.renderOrder>Pe.renderOrder)&&(Pe=Je.object)}if(Pe)return{kind:"group",id:Pe.userData.id,x:D.clientX-ie.left,y:D.clientY-ie.top}}return de.length?de[0].object.userData:null}const Ge=36;function nn(D){const q=n.getBoundingClientRect(),ie=D.clientX-q.left,de=D.clientY-q.top;pt.set(ie/q.width*2-1,-(de/q.height)*2+1),tt.setFromCamera(pt,R);const be=new Map;for(const je of tt.intersectObjects(bt,!1)){const Pe=je.object.userData;Pe.kind!=="room"&&be.set(`${Pe.kind}|${Pe.id}`,{kind:Pe.kind,id:Pe.id,d:0})}for(const je of[...ae.values(),...Mt.values()]){if(!je.group.visible||(je.anchor(zt).project(R),zt.z>1))continue;const Pe=Math.hypot((zt.x*.5+.5)*qe-ie,(-zt.y*.5+.5)*Ye-de),Je=je.hit.userData,it=`${Je.kind}|${Je.id}`;Pe<Ge&&(!be.has(it)||be.get(it).d>Pe)&&be.set(it,{kind:Je.kind,id:Je.id,d:Pe})}return[...be.values()].sort((je,Pe)=>je.d-Pe.d)}function St(D){return D?.kind==="light"?ae.get(D.id):D?.kind==="ac"?Mt.get(D.id):null}function on(D){const q=St(D);return q?(q.anchor(zt).project(R),{x:(zt.x*.5+.5)*qe,y:(-zt.y*.5+.5)*Ye}):null}function yn(D,q){for(const[ie,de]of N)ie.endsWith(`|${D}`)&&(de.userData.goal=q?1:z)}function zn(D){if(ut?.kind===D?.kind&&ut?.id===D?.id)return;const ie=St(ut);ie&&(ie.hoverGoal=0),ut?.kind==="group"&&yn(ut.id,!1),ut=D&&D.kind!=="room"?D:null;const de=St(ut);de&&(de.hoverGoal=1),ut?.kind==="group"&&yn(ut.id,!0),n.style.cursor=ut?"pointer":st?.moved?"grabbing":"grab",i(ut?{...ut,...on(ut)}:null),Zt()}const mt=new Map;let dt=null,Dt=null,Hn=null,Gt=0,Dn=0;const ti=()=>{const[D,q=D]=mt.values();return[D,q]},Mo=()=>{const[D,q]=ti();return Math.max(1,Math.hypot(D.x-q.x,D.y-q.y))},Wa=(D,q)=>{const ie=n.getBoundingClientRect();return{x:D-ie.left-qe/2+Wt/2,y:q-ie.top-Ye/2-(Rt-Lt)/2}},Xu=()=>{const[D,q]=ti();return Wa((D.x+q.x)/2,(D.y+q.y)/2)},$a=D=>{const q=ve(D.x,D.y,Q.goal.dist);return{x:Q.goal.target.x+q.x,z:Q.goal.target.z+q.z}};function Cp(D,q){const ie=ve(q.x,q.y,Q.goal.dist);Q.pan.set(D.x-ie.x-Q.framed.x,0,D.z-ie.z-Q.framed.z),ee(),we(),Zt()}function Xa(D,q,ie){Q.zoom=ta(D,SM,wM),ee(),Cp(q,ie)}function qa(){dt={fingers:Math.min(2,mt.size),spread:Mo(),zoom:Q.zoom,spot:$a(Xu())}}const Rp=()=>Xa(dt.zoom*dt.spread/Mo(),dt.spot,Xu());m("pointerdown",D=>{n.setPointerCapture(D.pointerId),mt.set(D.pointerId,{x:D.clientX,y:D.clientY});const q=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(mt.size===2||q){qa(),st=null,zn(null),q&&(n.style.cursor="grabbing");return}if(mt.size>2)return;st={x:D.clientX,y:D.clientY,az:Q.goal.az,el:Q.goal.el,moved:!1};const ie=o?$t(D,{zones:!0}):null,de=r?nn(D):[];if(ie&&ie.kind!=="room"||de.length>1){const be=st,je={x:D.clientX,y:D.clientY};be.hold=setTimeout(()=>{st!==be||be.moved||(be.held=!0,de.length>1?r(de,je,"hold"):(St(ie)?.bump?.(),o(ie)),Zt())},450)}}),m("pointermove",D=>{if(mt.has(D.pointerId)&&mt.set(D.pointerId,{x:D.clientX,y:D.clientY}),dt){mt.size>=dt.fingers&&Rp();return}if(st){const q=D.clientX-st.x,ie=D.clientY-st.y;!st.moved&&Math.hypot(q,ie)>5&&(st.moved=!0,clearTimeout(st.hold),zn(null),n.style.cursor="grabbing"),st.moved&&(Q.goal.az=st.az-q*.35,Q.goal.el=ta(st.el+ie*.3,MM,bM),ee(),we(),Zt());return}zn($t(D,{zones:!0}))}),m("pointerup",D=>{if(mt.delete(D.pointerId),dt){mt.size?mt.size>=2&&qa():(dt=null,n.style.cursor="grab");return}if(!st)return;const q=st.moved||st.held;if(clearTimeout(st.hold),st=null,n.style.cursor="grab",q)return;if(r){const de=nn(D);if(de.length>1){r(de,{x:D.clientX,y:D.clientY},"tap"),Zt();return}}const ie=$t(D);if(!ie){s(null);return}ie.kind==="light"&&ae.get(ie.id).bump(),s(ie),Zt()}),m("pointercancel",D=>{mt.delete(D.pointerId),mt.size?dt&&mt.size>=2&&qa():(dt=null,n.style.cursor="grab"),st&&clearTimeout(st.hold),st=null}),m("contextmenu",D=>D.preventDefault()),m("pointerleave",()=>{st||zn(null)}),m("wheel",D=>{D.preventDefault();const q=D.ctrlKey||D.metaKey,ie=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Gt>160&&(Hn=ie?"zoom":"pan"),Gt=D.timeStamp,Dn=performance.now()+200;const de=D.deltaMode===1?16:1;if(q||Hn==="zoom"){const je=Wa(D.clientX,D.clientY);Xa(Q.zoom*Math.exp(D.deltaY*de*(q?.0075:.0015)),$a(je),je);return}const be=ve(D.deltaX*de,D.deltaY*de,Q.goal.dist);Q.pan.x+=be.x,Q.pan.z+=be.z,ee(),we(),Zt()},{passive:!1}),m("gesturestart",D=>{if(mt.size)return;D.preventDefault();const q=Wa(D.clientX,D.clientY);Dt={zoom:Q.zoom,spot:$a(q),m:q}}),m("gesturechange",D=>{Dt&&(D.preventDefault(),Xa(Dt.zoom/D.scale,Dt.spot,Dt.m))}),m("gestureend",()=>{Dt=null}),n.style.cursor="grab";let fi=0,Ya=0,Us=0,bo=!1,qu=I;function Zt(D=2){Us=Math.max(Us,D),bo&&!fi&&(Ya=performance.now(),ur=0,fi=requestAnimationFrame(Za))}let cr=0,ur=0;function Pp(D){if(!(h.maxFps>0))return!1;const q=1e3/h.maxFps;return cr+=ur?D-ur:q,ur=D,cr<q-1.5?!0:(cr=Math.min(cr-q,q),!1)}const Ka=.08,Lp=.5,So=()=>Math.min(window.devicePixelRatio||1,h.pixelRatio),Yu=()=>h.motionPixelRatio>0?Math.min(So(),h.motionPixelRatio):So();let dr=Ka,Ns=0;function Ku(D,q=!1,ie=!1){return!q&&D===Ns?!1:(Ns=D,v.setPixelRatio(D),v.setSize(qe,Ye,!1),He?.setPixelRatio(D),He?.setSize(qe,Ye),We&&(v.getDrawingBufferSize(at),We.setSize(at.x,at.y,ie)),!0)}function Za(D){if(fi=0,Pp(D)){bo&&(fi=requestAnimationFrame(Za));return}const q=Math.min(.05,(D-Ya)/1e3);Ya=D;let ie=xe(q);dr=ie&&Ae>=Lp||st?0:dr+q;const de=Y.some(Pe=>Pe.movie.playing),be=dr<Ka||de?Yu():So(),je=be>Ns&&Ns>0&&h.sharpFade>0&&!!We&&h.glow&&h.glowLite;Ku(be,!1,je)&&(ie=!0,je&&We.startFade(h.sharpFade)),We?.fading&&(ie=!0),ie=Ke(q)||ie;for(const Pe of ae.values())ie=Pe.update(q)||ie;for(const Pe of Mt.values())ie=Pe.update(q)||ie;ie=Te.update(q)||ie;for(const Pe of N.values()){const Je=Pe.material.opacity,it=Pe.userData.goal;Math.abs(Je-it)>.005?(Pe.material.opacity=Je+(it-Je)*(1-Math.exp(-q*8)),ie=!0):Je!==it&&(Pe.material.opacity=it,ie=!0)}if(k>0||!ie&&(E||Math.abs(Q.az-qu)>1)){if(k>0||E)for(const Pe of Ce)Pe.needsUpdate=!0;v.shadowMap.needsUpdate=!0,k=Math.max(0,k-1),E=!1,qu=Q.az,ie=!0}(ie||Us>0)&&(De(q),Us=Math.max(0,Us-1),ut&&ie&&i({...ut,...on(ut)})),bo&&(ie||Us>0||Ns!==So()&&!Y.some(Pe=>Pe.movie.playing))&&(fi=requestAnimationFrame(Za))}function hr(){const D=n.getBoundingClientRect();!D.width||!D.height||(qe=D.width,Ye=D.height,Ku(dr<Ka?Yu():So(),!0),R.aspect=qe/Ye,R.setViewOffset(qe,Ye,Wt/2,-(Rt-Lt)/2,qe,Ye),R.updateProjectionMatrix(),ee(),Zt(3))}const fr={lights:ae,acs:Mt,zoneMeshes:N,setInsets(D,q,ie=0){Rt=D,Lt=q,Wt=ie,hr()},resize:hr,get level(){return T.id},setLevel(D){const q=S.get(D);!q||q===T||(T=q,Bt(),Q.focus&&Ju(Q.focus)!==T.id&&(Q.focus=null),en(Q.az),ee(),we(),Zt(4),a(T.id))},focus(D){const q=D&&Ju(D);q&&q!==T.id&&fr.setLevel(q),Q.focus=D,Q.zoom=D?1:Se.zoom,D?Q.pan.set(0,0,0):Q.pan.copy(Se.pan),Q.goal.az=ct(D?.kind==="ac"?Zu(Mt.get(D.id).cfg):Se.az,Q.goal.az),Q.goal.el=D?.kind==="ac"?30:Se.el,ee(),ue(),Zt()},setTimers(D){let q=!1;for(const[ie,de]of ae)q=de.setTimer(D.get(ie)||null)||q;q&&Zt(2)},setPresence(D,q){Te.set(D,q),ae.get(D)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),Zt(3)},setGraphics(D){const q=h.batch;if(Object.assign(h,D),("pixelRatio"in D||"motionPixelRatio"in D)&&hr(),("glow"in D||"glowLite"in D)&&h.glow&&(h.glowLite?vt():ke()),"glowSamples"in D&&We&&(We.dispose(),We=null),h.glowLite&&He&&Fe(),"shadowMix"in D&&h.shadowMix!==!1&&(H.castShadow=h.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){_e="",At();for(const ie of Ce)ie.needsUpdate=!0}if("sunShadows"in D&&(H.castShadow=h.sunShadows),"sunDetail"in D&&(H.shadow.mapSize.setScalar(h.sunDetail),H.shadow.map?.dispose(),H.shadow.map=null),"windowLight"in D)for(const{beam:ie}of ce)ie.visible=h.windowLight;return k=3,v.shadowMap.needsUpdate=!0,Zt(4),"antialias"in D&&D.antialias!==v.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!q||"fastShaders"in D&&!!D.fastShaders!==g.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==g.lightCull},get graphics(){return{...h,drawnPixelRatio:v.getPixelRatio(),size:[Math.round(qe),Math.round(Ye)],fault:le}},measure(D=3){return new Promise(q=>{const ie=Q.goal.az;let de=0;const be=performance.now(),je=Pe=>{de++,Q.goal.az=ie+(Pe-be)/1e3*40,ee(),Zt(2),Pe-be<D*1e3?requestAnimationFrame(je):(Q.goal.az=ie,ee(),Zt(3),q(Math.round(de/(Pe-be)*1e4)/10))};requestAnimationFrame(je)})},bench(D=4){return new Promise(q=>{const ie=Q.goal.az;cn=[],zi=[],v.info.autoReset=!1;const de=performance.now(),be=(Pe,Je)=>{const it=[...Pe].sort((It,En)=>It-En);return it.length?Math.round(it[Math.min(it.length-1,Math.floor(it.length*Je))]*10)/10:null},je=Pe=>{if(Q.goal.az=ie+(Pe-de)/1e3*40,ee(),Zt(2),Pe-de<D*1e3){requestAnimationFrame(je);return}const Je=cn,it=zi,It=it.slice(1).map((En,pr)=>En-it[pr]);cn=null,v.info.autoReset=!0,Q.goal.az=ie,ee(),Zt(3),q({fps:Math.round(it.length/((Pe-de)/1e3)*10)/10,frameMed:be(It,.5),frameP90:be(It,.9),frameP99:be(It,.99),maxFps:h.maxFps||0,cpuMed:be(Je,.5),cpuP90:be(Je,.9),calls:ns.calls,tris:ns.tris,programs:v.info.programs?.length,lights:Oe?.filter(En=>En.visible&&Ft(En)).length??null,fastShaders:{...Qc},renderPixelRatio:Ns,graphics:fr.graphics})};requestAnimationFrame(je)})},setSun(D){he=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,pe(),k=2,Zt(3)},setGroups(D){for(const q of N.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();N.clear();for(const q of e.levels){const{group:ie,meshes:de}=Jy(e,D,q);U.get(q.id).group.add(ie);for(const[be,je]of de)je.userData.goal=z,je.material.opacity=z,N.set(`${q.id}|${be}`,je)}Zt(3)},showGroup(D,q){for(const[ie,de]of N)ie.endsWith(`|${D}`)&&(de.userData.goal=q?1:z);Zt()},highlight(D,q){const ie=ae.get(D);return ie?(ie.cfg.level!==T.id&&fr.setLevel(ie.cfg.level),ie.highlight(q),Zt(),!0):!1},resetView(){Se.az=I,Se.el=F,Se.zoom=1,Se.pan.set(0,0,0),Q.zoom=1,Q.pan.set(0,0,0),Q.goal.az=ct(Q.focus?.kind==="ac"?Zu(Mt.get(Q.focus.id).cfg):I,Q.goal.az),Q.goal.el=Q.focus?.kind==="ac"?30:F,ee(),ue(),Zt()},intro(){ht({instant:!0});for(const D of ae.values())D.level=0,D.write();for(const D of Mt.values())D.power=0;ht({stagger:!0}),ee(),Q.az=Q.goal.az-16,Q.el=Q.goal.el+9,Q.dist=Q.goal.dist*1.28,Q.target.copy(Q.goal.target),Zt(4)},setRunning(D){bo=D,D?Zt(4):fi&&(cancelAnimationFrame(fi),fi=0)},renderer:v,dispose({keepRenderer:D=!1}={}){Ze(),p.abort(),bo=!1,fi&&cancelAnimationFrame(fi),fi=0,Fe(),Ne?.dispose(),We?.dispose();for(const de of O)de.dispose();if(!D){v.dispose(),v.forceContextLoss();return}const q=new Set,ie=de=>{de&&!q.has(de)&&(q.add(de),de.dispose())};y.traverse(de=>{ie(de.geometry);for(const be of[].concat(de.material||[]))if(!fy(be)){for(const je of Object.values(be))je?.isTexture&&!je.userData.shared&&ie(je);ie(be)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),y.environment?.isTexture&&ie(y.environment),y.background?.isTexture&&ie(y.background)},settle(D=6){for(let q=0;q<D;q+=.05){xe(.05),Ke(.05);for(const ie of ae.values())ie.update(.05);for(const ie of Mt.values())ie.update(.05)}for(const q of Ce)q.needsUpdate=!0;v.shadowMap.needsUpdate=!0,De(0)}},Zu=D=>I+(TM[D.wall]??0);function Ju(D){return D.kind==="room"?e.rooms.find(q=>q.id===D.id)?.level:(D.kind==="ac"?Mt:ae).get(D.id)?.cfg.level}return ht({instant:!0}),hr(),xe(0,!0),fr}const TM={north:-14,west:14,south:0,east:0};function _(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Xn=(n,e,t)=>Math.min(t,Math.max(e,n));function Go({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=_("div.slider-fill"),c=_("div.slider-thumb"),f=_("div.slider-track",{vars:{"--gradient":s}},u,c),d=_(`div.slider${o?".compact":""}`,f,r?_("div.slider-scale",_("span",r[0]),_("span",r[1])):null);let h=i;const g=y=>{h=y,v(),a(h)},v=()=>{d.style.setProperty("--p",String(Xn((h-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${f.clientWidth}px`)).observe(f);const p=y=>{const R=f.getBoundingClientRect(),M=R.height,A=Xn((y.clientX-R.left-M/2)/(R.width-M),0,1),P=n+A*(e-n);return Xn(Math.round(P/t)*t,n,e)};f.addEventListener("pointerdown",y=>{f.setPointerCapture(y.pointerId),d.classList.add("dragging");const R=p(y);R!==h&&g(R)}),f.addEventListener("pointermove",y=>{if(!d.classList.contains("dragging"))return;const R=p(y);R!==h&&g(R)});const m=()=>d.classList.remove("dragging");return f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m),v(),{el:d,set(y){y!==h&&!d.classList.contains("dragging")&&(h=y,v())}}}function AM(n,e,t,{onClose:i}={}){const s=_("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(_("hr"));continue}s.append(_(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},_("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),f=s.offsetWidth,d=s.offsetHeight,h=c.top-u.top<d+16,g=Xn(c.right-u.left-f,10,u.width-f-10);s.style.left=`${g}px`,s.style.top=h?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const v=Xn((c.left+c.width/2-u.left-g)/f*100,10,90);return s.style.setProperty("--origin",`${v}% ${h?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function CM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Hl(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Gl=.12;function RM({value:n,onInput:e}){const t=_("div.pad-thumb"),i=_("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,f)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=f},r=u=>{const c=u&&CM(u);if(!c){i.classList.add("empty");return}o(c.h/360,Xn((1-c.s)/(1-Gl),0,1),Hl(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),f=Xn((u.clientX-c.left)/c.width,0,1),d=Xn((u.clientY-c.top)/c.height,0,1),h=Hl(Math.min(359.9,f*360),1-d*(1-Gl),1);o(f,d,h),e(h)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const f=Xn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=Xn((parseFloat(t.style.top)||0)/100+c[1],0,1),h=Hl(Math.min(359.9,f*360),1-d*(1-Gl),1);o(f,d,h),e(h)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=fp(s);i.appendChild(o)}),i},LM=(n,e={})=>{const i={...PM,...e};return fp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wl=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Xh={power:Wb,sun:Wh,sofa:oS,film:lb,moon:Fb,door:sb,ceiling:xb,pendant:wb,spots:Bh,floor:Mb,table:yb,strip:Vh,chandelier:pb,sconce:Sb,track:aS,linear:zh,cove:Bb,mirror:$b,garden:ub,downlight:QM,pictureLight:fb,stepLight:hb,uplight:fS,lantern:bb,cluster:UM,ring:vS,flood:Wh,utensils:bS,pencil:Hb,wand:ES,car:WM,evCharger:ab,curtain:kb,shutter:HM,cool:sS,heat:cb,dry:rb,fan:Wl,auto:qb,wind:TS,leaf:Ab,down:XM,back:qM,plus:Vb,minus:zh,thermo:mS,sliders:nS,check:$M,home:gb,settings:jb,ac:IM,folder:db,plug:Hh,dim:hS,bright:dS,tv:xS,bed:BM,palette:Ob,sparkles:Vh,close:AS,shield:Qb,link:Cb,copy:nb,chat:Ub,book:GM,terminal:pS,rotate:Yb,globe:mb,laptop:Eb,clock:eb,box:Vl,download:ob,undo:yS,activity:DM,key:_b,external:OM,camera:VM,stop:uS,homeassistant:vb,phone:iS,radar:Gh,ok:jM,alert:JM,next:YM,unlink:MS,spinner:Pb,bridge:Zb,bulb:Bh,list:Rb,trash:_S,fit:Jb,redo:Xb,map:Db,opening:ib,furniture:FM,layers:Tb,stairs:ZM,rotateCw:Kb,zoomIn:CS,zoomOut:RS,split:cS,duplicate:tb,window:NM,room:lS,switch:gS,outlet:Hh,ceilingFan:Wl,speaker:rS,soundbar:kM,appliance:Vl,washer:$h,dryer:$h,fridge:Vl,maximize:Ib,minimize:Nb,lock:Lb,presence:Gh,bike:zM,floorFan:Wl,volume:SS,muted:wS,play:Gb,pause:zb,skipBack:eS,skipFwd:tS,up:KM};function Re(n,e=18,t=1.8){const i=LM(Xh[n]||Xh.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const nu="house3d:kiosk",iu="house3d-kiosk",PS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,LS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function pp(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function qh(n,e){if(!n||n.getElementById(iu))return!!n;const t=document.createElement("style");return t.id=iu,t.textContent=e,n.appendChild(t),!0}function Yh(n){n?.getElementById(iu)?.remove()}const Wu=()=>{try{return localStorage.getItem(nu)==="1"}catch{return!1}};function mp(){const{main:n,root:e}=pp(),t=qh(n,PS),i=qh(e,LS);return t&&i}function gp(){const{main:n,root:e}=pp();Yh(n),Yh(e)}function DS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function IS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function US(){const n=!Wu();try{n?localStorage.setItem(nu,"1"):localStorage.removeItem(nu)}catch{}return n?(DS(),{on:n,ok:mp()}):(gp(),IS(),{on:n,ok:!0})}function NS(){if(Wu()){let n=0;const e=setInterval(()=>{(mp()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",gp)}const an=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),$l="house3d_auto_",FS=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Xl=n=>String(Math.abs(n)).padStart(2,"0"),or=n=>JSON.parse(JSON.stringify(n??null)),Jt=n=>n==null?[]:Array.isArray(n)?n:[n],Yi=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let Mi=null,ia=null;function su(){return Mi?Promise.resolve(Mi):ia||(ia=(async()=>{const n=ln(),e=v=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(y=>{m||(m=!0,p(y))},{type:v}).then(y=>setTimeout(()=>y(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),t=async v=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:v}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=v=>l[`component.${v}.title`]||Yi(v),c={...o,...r,...a},f=(v,p,m)=>{const[y,R]=p.split(".");return c[`component.${y}.${v}.${R}.${m}`]},d=Object.entries(i).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("triggers",v,"name")||Yi(v.split(".")[1]),desc:f("triggers",v,"description")||"",def:p,field:m=>f("triggers",v,`fields.${m}.name`)||Yi(m)})),h=Object.entries(s).map(([v,p])=>({key:v,kind:"smart",group:u(v.split(".")[0]),name:f("conditions",v,"name")||Yi(v.split(".")[1]),desc:f("conditions",v,"description")||"",def:p,field:m=>f("conditions",v,`fields.${m}.name`)||Yi(m)})),g=[];for(const[v,p]of Object.entries(n.services))for(const[m,y]of Object.entries(p)){const R=`${v}.${m}`;g.push({key:R,kind:"service",group:u(v),name:f("services",R,"name")||y.name||Yi(m),desc:f("services",R,"description")||y.description||"",def:y,field:M=>f("services",R,`fields.${M}.name`)||y.fields?.[M]?.name||Yi(M)})}return Mi={triggers:d,conditions:h,actions:g,domainName:u},Mi})(),ia)}function $u(){const n=ln(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const Ra=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function vp(n){const e=Jt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Jt(i.domain).includes(t.domain))&&(!i.device_class||Jt(i.device_class).includes(t.dc))):()=>!0}function lr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=$u().filter(i);let r=t?Jt(n):n||null;const a=_("input.rt-input",{type:"search",placeholder:s}),l=_("div.au-menu"),u=_("div.au-chips"),c=()=>{an(u,...(t?r:r?[r]:[]).map(d=>_("span.au-chip",Ra(o.find(h=>h.id===d))||d,_("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(h=>h!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},f=()=>{const d=a.value.trim().toLowerCase(),h=(d?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);an(l,...h.map(g=>_("button.au-opt",{onmousedown:v=>v.preventDefault(),onclick:()=>{r=t?[...new Set([...r,g.id])]:g.id,a.value="",an(l),c(),e(r)}},_("b",g.name),_("small",g.area||g.domain))))};return a.addEventListener("input",f),a.addEventListener("focus",f),a.addEventListener("blur",()=>setTimeout(()=>an(l),150)),c(),_("div.au-picker",u,a,l)}const On=(n,e,t)=>{const i=_("div.disp-seg"),s=()=>an(i,...n.map(([o,r])=>_(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},Qi=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>_("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),bs=(n,e,t="",i=!1)=>i?_("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):_("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function Pa(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const OS=n=>`${n<0?"-":""}${Xl(Math.floor(Math.abs(n)/3600))}:${Xl(Math.floor(Math.abs(n)%3600/60))}:${Xl(Math.abs(n)%60)}`;function Yo(n,e,{signed:t=!1}={}){const i=Pa(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(OS((s?-1:1)*(r.h*3600+r.m*60+r.s)));return _("div.au-line",t?On([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,Qi(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),_("span","h"),Qi(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),_("span","min"),Qi(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),_("span","s"))}function rr(n,e,t=3){const i=_("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function La(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return _("div.au-line",Qi(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?_("span",o.unit_of_measurement):null);case"boolean":return On([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return bs(e(),t,"",!!o.multiline);case"time":return _("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return _("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return _("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Yo(e(),t,{signed:o.mode==="offset"});case"select":{const r=Jt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Yi(a)]);if(o.multiple){const a=()=>Jt(e()),l=_("div.disp-seg"),u=()=>an(l,...r.map(([c,f])=>_(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(h=>h!==c):[...d,c]),u()}},f)));return u(),l}return r.length<=8?On(r,e,t):_("select.rt-input",{onchange:a=>t(a.target.value||void 0)},_("option",{value:""},"—"),r.map(([a,l])=>_("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?On([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):On([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return lr(e(),t,{multi:!!o.multiple,filter:vp(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Jt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return _("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return _("div.au-line",Qi(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),_("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Jt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),_("div.au-line",On([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),Qi(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?On(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):_("span",r[0]||""))}case"constant":return _("span.au-note",String(o.label||o.value));default:return rr(e(),t)}}function kS(n,e,t){const i=_("div.au-fields"),s=[],o=(r,a)=>_("div.au-field",_("label",t(r),a.required?null:_("small"," optional")),La(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=or(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=_("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=_("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Re("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const _p=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],xp=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],yp=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],BS={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function zS(n,e){const t=n==="trigger"?Mi.triggers:n==="condition"?Mi.conditions:Mi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?_p:n==="condition"?xp:yp).map(p=>({...p,group:i,kind:"classic"})),...t],r=BS[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const u=_("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=_("div.au-groups"),f=_("div.au-cat");let d=null;const h=p=>{d.remove(),e(p)},g=p=>_("button.au-cat-item",{onclick:()=>h(p)},_("b",p.name),_("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),v=()=>{const p=u.value.trim().toLowerCase();an(c,_(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,v()}},"Popular"),a.map(y=>_(`button.pill${l===y?".on":""}`,{onclick:()=>{l=y,u.value="",v()}},y)));const m=p?o.filter(y=>`${y.name} ${y.desc} ${y.group} ${y.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(y=>y.group===l):r;an(f,m.length?m.map(g):_("div.au-note","Nothing found"))};u.addEventListener("input",v),d=_("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},_("div.au-dialog",_("div.au-dialog-head",_("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),_("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Re("close",15))),u,c,f)),v(),document.body.append(d),u.focus()}function HS(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=or(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function GS(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=Mi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:yp.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?Mi.triggers:Mi.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Jt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?_p:xp).find(o=>o.key===t)?.name||Yi(t),sub:"Classic",classic:t}}const sa=new WeakSet,VS=n=>{const e=Jt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=ln()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function _i(n,e){const t=_("div.au-steps"),i=(o,r)=>{const a=GS(n,o),l=o.enabled===!1,u=sa.has(o),c=VS(o),f=()=>{u?sa.delete(o):sa.add(o),s()};return _(`div.au-step${l?".off":""}${u?".folded":""}`,_("div.au-step-head",_("button.au-fold",{title:u?"Open":"Fold",onclick:f},Re(u?"down":"up",13)),_("div.au-step-title",{onclick:f},_("b",a.title),_("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),_("div.au-step-tools",r>0?_("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},Re("up",13)):null,_("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Re(l?"ok":"power",13)),_("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,or(o)),s()}},Re("duplicate",13)),_("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Re("close",13)))),u?null:Mp(n,o,a))};function s(){an(t,e.map(i),_("button.pill.au-add",{onclick:async()=>{await su(),zS(n,o=>{e.forEach(a=>sa.add(a));const r=HS(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Re("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function WS(n,e){return n.target||={entity_id:[]},_("div.au-field",_("label","Devices"),lr(Jt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:vp(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const Da=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function Mp(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return _("div.au-fields",t.it.def.target?WS(e,t.it.def.target):null,kS(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return _("div.au-field",_("label","At"),La({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return _("div.au-line",_("span","Every"),On([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return _("div.au-fields",_("div.au-field",_("label","Devices"),lr(Jt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),_("div.au-line",_("span","From"),bs(e.from,i=>{i?e.from=i:delete e.from},"any"),_("span","To"),bs(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),_("div.au-field",_("label","For at least"),Yo(e.for,i=>{Pa(i)?e.for=i:delete e.for})));case"numeric_state":return bp(e);case"conversation":return _("div.au-field",_("label","Sentences (one per line)"),bs(Jt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return On([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return _("div.au-field",_("label","Template"),bs(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return rr(e,i=>Da(e,i),4)}if(n==="condition"||t.block==="condition")return $S(e);switch(t.block){case"delay":return _("div.au-field",_("label","Wait for"),Yo(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return _("div.au-fields",_("div.au-sub","Until"),_i("trigger",e.wait_for_trigger=Jt(e.wait_for_trigger)),_("div.au-field",_("label","Give up after"),Yo(e.timeout,i=>{Pa(i)?e.timeout=i:delete e.timeout})),_("div.au-field",_("label","If it gives up"),On([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return _("div.au-fields",_("div.au-sub","If"),_i("condition",e.if=Jt(e.if)),_("div.au-sub","Then"),_i("action",e.then=Jt(e.then)),_("div.au-sub","Else (optional)"),_i("action",e.else=Jt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=_("div"),r=()=>an(o,s()==="count"?_("div.au-line",_("span","Times"),Qi(i.count,a=>{i.count=a||1},{min:1,width:70})):_i("condition",i[s()]=Jt(i[s()])));return r(),_("div.au-fields",On([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,_("div.au-sub","Do"),_i("action",i.sequence=Jt(i.sequence)))}case"parallel":return _i("action",e.parallel=Jt(e.parallel));case"stop":return _("div.au-field",_("label","Reason (optional)"),bs(e.stop,i=>{e.stop=i}));default:return rr(e,i=>Da(e,i),4)}}function bp(n){return _("div.au-fields",_("div.au-field",_("label","Sensor"),lr(Jt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),_("div.au-line",_("span","Above"),Qi(n.above,e=>{e===void 0?delete n.above:n.above=e}),_("span","Below"),Qi(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function $S(n){const e=n.condition;if(e==="state"&&Jt(n.entity_id)[0]==="sun.sun")return _("div.au-note","After sunset and before sunrise.");if(e==="state")return _("div.au-fields",_("div.au-field",_("label","Devices"),lr(Jt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),_("div.au-field",_("label","Is"),On([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),_("div.au-field",_("label","For at least"),Yo(n.for,i=>{Pa(i)?n.for=i:delete n.for})));if(e==="numeric_state")return bp(n);if(e==="time"){const i=()=>Jt(n.weekday),s=_("div.disp-seg"),o=()=>an(s,...FS.map(([r,a])=>_(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),_("div.au-fields",_("div.au-line",_("span","After"),La({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),_("span","Before"),La({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),_("div.au-field",_("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return _i("condition",n.conditions=Jt(n.conditions));if(e==="template")return _("div.au-field",_("label","Template"),bs(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return _("div.au-line",_("span","After"),On([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),_("span","Before"),On([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=Mi.conditions.find(i=>i.key===e);return t?Mp("condition",n,{it:t}):rr(n,i=>Da(n,i),4)}function XS(){const n=$u(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(ln()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${Ra(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ra(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Sp=()=>Object.keys(ln()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function qS(n){const e=ln(),t=Sp();if(!t)throw new Error("no-ai");const i=$u().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ra(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function YS(n,e){const t=ln();if(!t?.callApi||!t.user?.is_admin){an(n,_("div.sheet-note","Automations need Home Assistant and an admin user."));return}su();function i(){an(e.headSlot);const o=Object.values(t.states).filter(h=>h.entity_id.startsWith("automation.")),r=o.filter(h=>String(h.attributes.id||"").startsWith($l)),a=o.filter(h=>!String(h.attributes.id||"").startsWith($l)),l=_("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=_("button.pill.primary",{onclick:()=>f()},Re("sparkles",14),"Make it"),c=_("div.au-ai-note");async function f(){const h=l.value.trim();if(!h){e.toast("Write your idea first");return}if(!Sp()){an(c,Re("alert",14),_("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,an(c,Re("spinner",14),_("span","Thinking…"));try{const g=await qS(h);an(c),e.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){an(c,Re("alert",14),_("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(h,g)=>{const v=h.state==="on",p=h.attributes.id;return _("div.rt-row",_("span.rt-ic",Re("wand",17)),_("div.rt-txt",_("b",h.attributes.friendly_name),_("small",v?h.attributes.last_triggered?`Last ran ${new Date(h.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),_("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:h.entity_id}),e.toast("Running")}},Re("play",15)),_(`button.round${v?".on":""}`,{title:v?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",v?"turn_off":"turn_on",{entity_id:h.entity_id}),setTimeout(i,400)}},Re("power",15)),p?_("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},Re("pencil",15)):null,g?_("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${h.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},Re("trash",15)):null)};an(n,_("div.au-ai",l,_("div.au-ai-row",u,_("button.pill",{onclick:()=>s(null,null)},Re("plus",14),"Build step by step"))),c,_("div.field-label",_("span","Ideas")),_("div.au-ideas",XS().map(h=>_("button.au-idea-btn",{onclick:()=>s(or(h.cfg),null)},Re("wand",14),h.title))),_("div.field-label",_("span",`Made here (${r.length})`)),r.length?_("div.rt-list",r.map(h=>d(h,!0))):_("div.sheet-note","None yet."),a.length?_("div.field-label",_("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?_("div.rt-list",a.map(h=>d(h,!1))):null)}async function s(o,r){an(n,_("div.au-note",Re("spinner",14)," Loading Home Assistant’s triggers and actions…")),await su();const a=o?or(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Jt(a.triggers??a.trigger),delete a.trigger,a.conditions=Jt(a.conditions??a.condition),delete a.condition,a.actions=Jt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:h=>{a.alias=h.target.value}}),u=_("div.au-editor");let c=!1;const f=()=>{if(c){an(u,rr(a,R=>Da(a,R),18),_("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const h=_("div.field-label.au-sec",_("span","1 · When")),g=_("div.field-label.au-sec",_("span","2 · And if (optional)")),v=_("div.field-label.au-sec",_("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),m=_("div.au-jump"),y=()=>an(m,_("button.pill",{onclick:()=>p(h)},"When"),_("button.pill",{onclick:()=>p(g)},"And if"),_("button.pill",{onclick:()=>p(v)},"Then do"));y(),u.addEventListener("au-changed",y),an(u,m,h,_i("trigger",a.triggers),g,_i("condition",a.conditions),v,_i("action",a.actions),_("div.field-label",_("span","If it starts again while still running")),On([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const h=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>h?.[p]&&!h[p].valid);if(g){e.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${h[g].error}`);return}const v=r||`${$l}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${v}`,{...a,id:v,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}an(n,_("div.field-label",_("span","Name")),l,_("div.au-line.au-view",_("span","View"),On([[!1,"Simple"],[!0,"JSON"]],()=>c,h=>{c=h,f()})),u,_("div.rt-actions",_("button.pill",{onclick:()=>i()},"Cancel"),_("button.pill.primary",{onclick:d},Re("check",15),"Save"))),an(e.headSlot,_("button.pill.primary.rt-save-top",{onclick:d},Re("check",15),"Save")),f(),requestAnimationFrame(()=>{const h=n.closest(".sheet")?.querySelector(".rt-sticky");h&&u.style.setProperty("--au-jump-top",`${h.offsetHeight}px`)})}i()}const ql=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),KS=["sun","moon","bed","sofa","film","utensils","door","sparkles"],ou=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],ZS=[-60,-30,-15,0,15,30,60],JS=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function wp(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":ou.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function jS(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&ri(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function QS(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function Kh(n,e,{remove:t=!1}={}){const i=ln();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=jS(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=QS(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${wp(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function Zh(){return structuredClone(await ff()||await hu())}function e2(n,e,t,{tab:i="scenes"}={}){const s=_("div.rt-body"),o=_("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=_("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=_("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,M])=>_(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),f()}},M))),f=()=>l==="autos"?YS(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],h=n.lights.filter(R=>!R.dumb&&!(R.plate&&!ri(R))),g=new Map(n.rooms.map(R=>[R.id,R.name])),v=new Map;for(const R of h)v.has(R.room)||v.set(R.room,[]),v.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;ql(s,_("button.pill.primary.rt-new",{onclick:()=>{m(null)}},Re("plus",15),"New scene"),R.length?_("div.rt-list",R.map(M=>_("div.rt-row",_("span.rt-ic",Re(M.icon,18)),_("div.rt-txt",_("b",M.name),_("small",M.routine?wp(M.routine.when):"Button only")),_("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(M.id),t.toast(`${M.name} on`)}},Re("play",15)),_("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},Re("pencil",15)),_("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>y(M)},Re("trash",15))))):null,_("div.sheet-note",Re("sparkles",16),_("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(R){const M=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},A=M.routine.when;A.days||=ou.map(([U])=>U),A.at||="22:30",A.offset??=0;const P=_("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:U=>{M.name=U.target.value}}),B=_("div.disp-seg"),b=()=>B.replaceChildren(...KS.map(U=>_(`button.pill.rt-icon${M.icon===U?".on":""}`,{onclick:()=>{M.icon=U,b()}},Re(U,16)))),x=_("div.rt-devices"),S=()=>x.replaceChildren(...[...v].map(([U,N])=>_("div.rt-room",_("div.rt-room-head",_("b",g.get(U)||U),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),_("button.pill",{onclick:()=>{for(const $ of N)M.lights[$.id]={on:!1};S()}},"All off"),_("button.pill",{onclick:()=>{for(const $ of N)delete M.lights[$.id];S()}},"Not in scene")),N.map($=>{const z=M.lights[$.id],oe=z?z.on?"on":"off":"skip",ae=Ce=>{Ce==="skip"?delete M.lights[$.id]:Ce==="off"?M.lights[$.id]={on:!1}:M.lights[$.id]={on:!0,...$.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},S()},Te=oe==="on"&&$.capabilities.includes("brightness")?Go({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Ce=>{M.lights[$.id].brightness=Ce/100}}).el:null;return _(`div.rt-dev${oe!=="skip"?".picked":""}`,{"data-id":$.id},_("div.rt-dev-top",_("span.rt-dev-ic",Re($.type,15)),_("span.rt-dev-name",$.name,ri($)?null:_("small"," · not linked")),_("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Ce,Xe])=>_(`button.pill${oe===Ce?".on":""}`,{onclick:()=>ae(Ce)},Xe)))),Te)})))),T=_("div.disp-seg"),I=_("div.rt-when"),F=()=>{T.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([N,$])=>_(`button.pill${A.kind===N?".on":""}`,{onclick:()=>{A.kind=N,F()}},$)));const U=_("div.disp-seg",ou.map(([N,$])=>_(`button.pill${A.days.includes(N)?".on":""}`,{onclick:()=>{A.days=A.days.includes(N)?A.days.filter(z=>z!==N):[...A.days,N],A.days.length||(A.days=[N]),F()}},$)));ql(I,A.kind==="time"?_("input.rt-input.rt-time",{type:"time",value:A.at,oninput:N=>{A.at=N.target.value||"22:30"}}):null,A.kind==="sunset"||A.kind==="sunrise"?_("div.disp-seg",ZS.map(N=>_(`button.pill${A.offset===N?".on":""}`,{onclick:()=>{A.offset=N,F()}},N===0?"On time":`${N>0?"+":"−"}${Math.abs(N)} min`))):null,A.kind!=="none"?_("div.field-label",_("span","Days")):null,A.kind!=="none"?U:null)},O=new Set(h.map(U=>U.id)),L=e.on(U=>{if(!x.isConnected){L();return}if(U.type!=="light"||!O.has(U.id))return;const N=h.find(oe=>oe.id===U.id),$=e.state.lights[U.id];M.lights[U.id]=$.on?{on:!0,...N.capabilities.includes("brightness")&&$.brightness!=null?{brightness:$.brightness}:{}}:{on:!1},S();const z=x.querySelector(`[data-id="${CSS.escape(U.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),k=_("button.pill.primary",{onclick:()=>E()},Re("check",15),"Save");async function E(){if(!M.name.trim()){t.toast("Give the scene a name"),P.focus();return}if(!Object.keys(M.lights).length){t.toast("Pick at least one light (On or Off)");return}k.disabled=!0;try{const U=await Zh();U.scenes||=[],M.name=M.name.trim(),M.id||=`${JS(M.name)}_${Math.random().toString(36).slice(2,6)}`;const N={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...A}}};A.kind==="none"&&(N.routine.when={kind:"none"});const $=U.scenes.findIndex(oe=>oe.id===M.id);$>=0?U.scenes[$]={...U.scenes[$],...N}:U.scenes.push(N);const z=await Kh(N,e);await oc(U),t.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){k.disabled=!1,t.toast(`Could not save: ${U?.message||U}`)}}ql(s,_("div.field-label",_("span","Name")),P,_("div.field-label",_("span","Icon")),B,_("div.field-label",_("span","Lights")),_("div.rt-tip",Re("sparkles",14),_("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),_("div.disp-seg",_("button.pill",{onclick:()=>{M.lights={};for(const U of h){const N=e.state.lights[U.id];N?.on&&(M.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}})}S(),t.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),_("button.pill",{onclick:()=>{for(const U of h)M.lights[U.id]={on:!1};S()}},"Everything off"),_("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),x,_("div.field-label",_("span","When")),T,I,_("div.rt-actions",_("button.pill",{onclick:()=>p()},"Cancel"),k)),r.replaceChildren(_("button.pill.primary.rt-save-top",{onclick:()=>E()},Re("check",15),"Save")),b(),S(),F(),P.focus()}async function y(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Zh();M.scenes=(M.scenes||[]).filter(A=>A.id!==R.id),await Kh(R,e,{remove:!0}),await oc(M),t.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){t.toast(`Could not delete: ${M?.message||M}`)}}return c(),f(),{nodes:d,update(){}}}const Yl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},t2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},n2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Jh=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],i2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",jh="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",s2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Kl=new et("#17274f"),Ms=new et,Zl=n=>`#${n.getHexString()}`;function Jl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function o2(n,e){const t=Xn((n-e.min)/(e.max-e.min),0,1);return Ms.set("#1c4fc0").lerp(new et("#8a3d12"),t).clone()}function r2(n,e,t,{onFocus:i,onMenu:s}){const{state:o}=t,r={room:"all",sheet:null,level:e.levels[0].id};let a=null;const l=new Map(e.rooms.map(V=>[V.id,V.name])),u=e.lights.filter(V=>!V.plate&&!V.dumb&&!V.device);let c=new Map,f=new Map;const d=[];function h(V,le){const ge=V.members.filter(Le=>t.lightCfg.get(Le)?.critical);if(!ge.length){p.toggle(V,le);return}for(const Le of V.members)ge.includes(Le)||t.setLight(Le,{on:le});oe(`${V.name}: left ${ge.map(Le=>t.lightCfg.get(Le).name).join(", ")} as it is (critical)`)}let g=0;const v=V=>(V?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const y=new Map(e.rooms.map(V=>[V.id,V.level])),R=e.levels.length>1,M=_("canvas",{tabindex:-1}),A=_("div.tooltip"),P=_("div.home-sub"),B=_("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:un},Re("power",21,2.2)),b=_("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(b)},Re("settings",17)),x=_("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(x,"scan")},Re("camera",17)),S=_("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(S,"kiosk")},Re(Wu()?"minimize":"maximize",17)),T=_("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Fe({kind:"routines",tab:"autos"})},Re("wand",17)),I=_("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(I,"layout")},Re("split",17)),F=_("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(F,"agent")},Re("sparkles",13,2.2),_("span","AI")),O=_("div.scenes"),L=_("div.groups");L.style.display="none";const k=_("div.rooms"),E=_("span.title"),U=_("div.grid"),N=_("section.panel",O,L,k,_("div.list-head",E,_("button.pill",{onclick:()=>J(!0)},"All on"),_("button.pill",{onclick:()=>J(!1)},"All off")),_("div.devices",U));e.hideRoomList&&N.classList.add("no-list");const $=_("section.sheet.hidden");$.inert=!0;const z=_("div.panel-toast");function oe(V,le=null){z.replaceChildren(...le?[_("span.toast-ai",Re("sparkles",13,2.2),le),_("span",V)]:[V]),z.classList.toggle("ai",!!le),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const ae=_("div.confirm.hidden"),Te=_("div.ring.hidden"),Ce=new Map,Xe=_("div.floors",{role:"group","aria-label":"Floors",hidden:!R},e.levels.map(V=>{const le=_("span.count.zero","0"),ge=_("button.floor",{"aria-label":V.name,onclick:()=>{fn(V.id)}},_("span",V.name),le);return Ce.set(V.id,{b:ge,count:le}),ge})),Y=_("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},Re("fit",15,2)),Z=_("div.card-clip",_("div.stage",M,Xe,Y),_("div.tint"),_("header.top",_("div.home",_("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Mt()},Re("home",17)),_("div",_("div.home-name",e.name),P)),F,S,I,x,T,b,B),_("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),A,N,$,z,ae,Te),ye=_("div.card.booting",_("div.notch"),Z);n.replaceChildren(ye);const Qe=new Map;for(const V of e.scenes){const le=_("button.scene",{onclick:()=>{t.applyScene(V.id)}},Re(V.icon,19),V.name);Qe.set(V.id,le),O.append(le)}O.append(_("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Fe({kind:"routines"})}},Re("plus",19),"New"));const Ue="house3d:room",yt=120*1e3,Vt=()=>{try{return localStorage.getItem(Ue)||null}catch{return null}},gt=V=>{try{V?localStorage.setItem(Ue,V):localStorage.removeItem(Ue)}catch{}};let At=Date.now();for(const V of["pointerdown","keydown","wheel"])n.addEventListener(V,()=>{At=Date.now()},{capture:!0,passive:!0});function Mt(){r.sheet&&ke(),r.room!=="all"&&en("all"),a?.resetView()}function bt(){const V=Vt();V&&Bt.has(V)&&r.room!==V&&en(V)}setInterval(()=>{!r.sheet&&Vt()&&Date.now()-At>yt&&bt()},15e3);const Bt=new Map;for(const V of[{id:"all",name:"All"},...e.rooms.filter(le=>!le.hidden&&le.active!==!1)]){const le=_("span.count.zero","0"),ge=_("button.room",{onclick:()=>{en(V.id)}},V.name,le);Bt.set(V.id,{b:ge,count:le}),k.append(ge)}function en(V){V!=="all"&&!Bt.has(V)||(r.room===V&&(V="all"),r.room=V,Ne(),Yn(),Bt.get(V).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(V==="all"?null:{kind:"room",id:V}))}function fn(V){r.room!=="all"&&y.get(r.room)!==V&&(r.room="all",Ne()),a?.setLevel(V),Ct(V)}function Ct(V){r.level!==V&&(r.level=V,R&&r.room==="all"&&Ne(),Yn())}function Xt(V){return r.room==="all"||V.room===r.room}function J(V){if(r.room==="all"){t.setAllLights(V);return}for(const le of u)le.room===r.room&&!le.critical&&t.setLight(le.id,{on:V})}function un(){if(Object.values(o.lights).some(le=>le.on)||Object.values(o.acs).some(le=>le.on)){t.setAllLights(!1);for(const le of Object.keys(o.acs))t.acCfg.get(le).critical||t.setAC(le,{on:!1})}else t.setAllLights(!0)}const Pt=new Map;function H(V){const le=V.capabilities.includes("brightness"),ge=()=>V.capabilities.length>0||v(V)||c.has(V.id),Le=_("div.tile-sub"),De=Zn?null:_("button.tile-more",{"aria-label":`${V.name} settings`,onclick:Se=>{Se.stopPropagation(),Fe({kind:"light",id:V.id})}},Re("sliders",15)),Ie=_(`div.tile${le?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":V.name},_("div.bubble",Re(V.plate||V.device||V.capabilities.length?V.type:"plug",19)),_("div.tile-text",_("div.tile-name",V.name),Le),V.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Re("lock",14,2.2)):null,De,_("div.tile-level"));let Ae=null;Ie.addEventListener("pointerdown",Se=>{if(Se.target.closest(".tile-more")||Se.button!==0)return;Ie.setPointerCapture(Se.pointerId);const ct=o.lights[V.id];Ae={x:Se.clientX,y:Se.clientY,start:ct.on?ct.brightness:0,moved:!1,step:null},Ie.classList.add("pressed"),Zn&&ge()&&(Ae.hold=setTimeout(()=>{!Ae||Ae.moved||(Ae=null,Ie.classList.remove("pressed"),Fe({kind:"light",id:V.id}))},420))}),Ie.addEventListener("pointermove",Se=>{if(!Ae)return;const ct=Se.clientX-Ae.x;if(Math.hypot(ct,Se.clientY-Ae.y)>8&&clearTimeout(Ae.hold),!Ae.moved&&le&&Math.abs(ct)>6&&Math.abs(ct)>Math.abs(Se.clientY-Ae.y)&&(Ae.moved=!0,Ie.classList.add("dragging")),Ae.moved){const qe=Xn(Ae.start+ct/Ie.clientWidth,0,1),Ye=Math.round(qe*20);Ye!==Ae.step&&(Ae.step,Ae.step=Ye),t.setLight(V.id,qe<.04?{on:!1}:{on:!0,brightness:qe})}});const Q=Se=>{if(!Ae)return;const ct=!Ae.moved&&Se.type==="pointerup";clearTimeout(Ae.hold),Ae=null,Ie.classList.remove("pressed","dragging"),ct&&Ee(V.id)};return Ie.addEventListener("pointerup",Q),Ie.addEventListener("pointercancel",Q),Ie.addEventListener("keydown",Se=>{(Se.key===" "||Se.key==="Enter")&&(Se.preventDefault(),Ee(V.id))}),{el:Ie,cfg:V,kind:"light",update(){const Se=o.lights[V.id];Ie.classList.toggle("on",Se.on),Ie.style.setProperty("--c",Zl(ma(Se,Ms))),Ie.style.setProperty("--level",Se.on?String(Se.brightness):"0");const ct=f.get(V.id),qe=ct?`${Jl(V,Se)} · off in ${tp(ct.left)}`:Jl(V,Se);Le.textContent=r.room==="all"&&!Zn?`${qe} · ${l.get(V.room)}`:qe,Ie.classList.toggle("timing",!!ct),De&&(De.hidden=!ge())}}}function w(V){const le=_("div.tile-sub"),ge=_("div.value"),Le=_("div.bubble"),De=Q=>Se=>{Se.stopPropagation();const ct=o.acs[V.id];t.setAC(V.id,{on:!0,target:ct.target+Q})},Ie=_("div.tile.ac",{role:"button",tabindex:0,"aria-label":V.name,onclick:()=>Fe({kind:"ac",id:V.id})},Le,_("div.tile-text",_("div.tile-name",V.name),le),V.critical?_("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Re("lock",14,2.2)):null,_("div.stepper",_("button",{"aria-label":"Cooler",onclick:De(-1)},Re("minus",15,2.2)),ge,_("button",{"aria-label":"Warmer",onclick:De(1)},Re("plus",15,2.2))),_("button.mini-power",{"aria-label":`${V.name} power`,onclick:Q=>{Q.stopPropagation();const Se=!o.acs[V.id].on;pe(V,Se,()=>{t.setAC(V.id,{on:Se})})}},Re("power",16,2.2)));Ie.addEventListener("keydown",Q=>{Q.key==="Enter"&&Fe({kind:"ac",id:V.id})});let Ae=null;return{el:Ie,cfg:V,kind:"ac",update(){const Q=o.acs[V.id];Ie.classList.toggle("on",Q.on),Ie.classList.toggle("idle",Q.on&&Q.idle),Ie.style.setProperty("--c",$n[Q.mode]),Ae!==Q.mode&&(Le.replaceChildren(Re(V.type==="thermostat"?"thermo":Q.mode,19)),Ae=Q.mode),ge.textContent=`${Q.target}°`,le.textContent=`${Q.on?Q.idle?"Idle":Yl[Q.mode]:"Off"} · Room ${Q.roomTemp.toFixed(Zn?0:1)}°`}}}for(const V of e.acs)Pt.set(V.id,w(V));const se=new Set(e.lights.filter(V=>ri(V)).map(V=>V.id)),ce=new Set(e.lights.filter(V=>V.plate).map(V=>V.id)),fe=V=>V.plate?se.has(V.id):V.dumb?se.has(V.poweredBy)&&ce.has(V.poweredBy):!0;for(const V of e.lights)fe(V)&&Pt.set(V.id,H(V));function Ee(V){const le=t.lightCfg.get(V);pe(le,!o.lights[V].on,()=>{a?.lights.get(V)?.bump(),t.toggleLight(V)})}const Be=V=>["tv","soundbar"].includes(V?.type)||(V?.link?.id||"").startsWith("media_player."),he=(V,le)=>V?.confirm===!0||Be(V)&&V?.confirm!==!1||!le&&V?.confirmOff===!0;function pe(V,le,ge){if(!he(V,le)){ge();return}const Le=()=>{ae.classList.add("hidden"),ae.replaceChildren()};ae.replaceChildren(_("div.confirm-box",_("div.confirm-title",`Turn ${V.name} ${le?"on":"off"}?`),_("div.confirm-actions",_("button.pill",{onclick:Le},"Cancel"),_("button.pill.primary",{onclick:()=>{Le(),ge()}},le?"Turn on":"Turn off")))),ae.classList.remove("hidden"),ae.onclick=De=>{De.target===ae&&Le()}}function Ne(){const V=[];let le=0;const ge=De=>{De.el.style.setProperty("--i",le++),V.push(De.el)},Le=[...e.levels].sort((De,Ie)=>(Ie.id===r.level)-(De.id===r.level));for(const De of Le){const Ie=V.length;for(const Ae of e.rooms){if(Ae.level!==De.id||r.room!=="all"&&Ae.id!==r.room)continue;const Q=[...Pt.values()].filter(Se=>Se.cfg.room===Ae.id);Q.length&&(r.room==="all"&&V.push(_("div.group-label",Ae.name)),Q.filter(Se=>Se.kind==="ac").forEach(ge),Q.filter(Se=>Se.kind==="light").forEach(ge))}R&&r.room==="all"&&V.length>Ie&&V.splice(Ie,0,_("div.level-label",De.name))}V.length?Zn&&e.lights.some(De=>De.capabilities.length&&Xt(De))&&V.push(_("div.grid-hint","Touch and hold a light for brightness and colour")):V.push(_("div.group-label","No devices in this room yet")),U.replaceChildren(...V),U.parentElement.scrollTop=0}let He=null;function Fe(V){r.sheet=V,V.kind==="group"&&p?.show(m.get(V.id),!0),He=V.kind==="routines"?e2(e,t,{sheetHead:We,toast:oe,close:ke},{tab:V.tab||"scenes"}):V.kind==="display"?j():V.kind==="ac"?vt(V.id):V.kind==="group"?Ft(V.id):v(t.lightCfg.get(V.id))?qt(V.id):cn(V.id),clearInterval(g),He.live&&(g=setInterval(()=>He?.update(),1e3)),$.replaceChildren(...He.nodes),N.classList.add("hidden"),$.classList.remove("hidden"),N.inert=!0,$.inert=!1,ye.classList.add("detail"),zi(),V.kind!=="display"&&V.kind!=="routines"&&i(V.kind==="ac"?V:{kind:"room",id:t.lightCfg.get(V.kind==="group"?m.get(V.id).members[0]:V.id).room}),Yn()}function ke(){return r.sheet?(clearInterval(g),r.sheet.kind==="group"&&p?.show(m.get(r.sheet.id),!1),r.sheet=null,He=null,$.classList.add("hidden"),N.classList.remove("hidden"),N.inert=!1,$.inert=!0,ye.classList.remove("detail"),i(r.room==="all"?null:{kind:"room",id:r.room}),Yn(),!0):!1}function We(V,le,ge){return _("div.sheet-head",_("button.round",{"aria-label":"Back",onclick:ke},Re("back",19,2.2)),_("div.sheet-title",_("div.sheet-name",V),le),ge)}function at(V){const le=_("span.num"),ge=_("div.big",le,_("small",V));let Le=null;return{el:ge,set(De,Ie){ge.classList.toggle("off",Ie),De!==Le&&(Le!==null&&(le.classList.remove("tick-up","tick-down"),le.offsetWidth,le.classList.add(De>Le?"tick-up":"tick-down")),le.textContent=De,Le=De)}}}function vt(V){const le=t.acCfg.get(V),ge=()=>o.acs[V],Le=W=>t.setAC(V,W),De=t.acCfg.get(V),Ie=_("div.sheet-sub"),Ae=_("button.round.power",{"aria-label":"Power",onclick:()=>{const W=!ge().on;pe(De,W,()=>{Le({on:W})})}},Re("power",21,2.2)),Q=at("°C"),Se=_("button.toggle-chip",{onclick:()=>{Le({eco:!ge().eco})}},Re("leaf",17),"Eco Mode",_("span.switch")),ct=Go({min:le.min,max:le.max,value:ge().target,gradient:i2,labels:[`${le.min}°`,`${le.max}°`],onInput:W=>Le({on:!0,target:W})}),qe=()=>t.acFeatures(V),Ye=(W,re,ne,ee,ve)=>{const Me=_("div.option-value");let ue=_("span");const we=_("button.option",{onclick:()=>{we.classList.add("open"),AM(Z,we,ee().map(Ke=>({label:ne[Ke],selected:ge()[W]===Ke,icon:ge()[W]===Ke?Re("check",16,2.4):null,action:()=>{Le(W==="mode"?{on:!0,mode:Ke}:{[W]:Ke})}})),{onClose:()=>we.classList.remove("open")})}},ue,_("span.corner",Re("down",15,2.2)),_("div.option-label",re),Me);let xe=null;return{el:we,update(){Me.textContent=ne[ge()[W]];const Ke=ve||ge().mode;if(xe!==Ke){const ht=Re(Ke,24,1.6);ue.replaceWith(ht),ue=ht,xe=Ke}}}},Rt=Ye("mode","Mode",Yl,()=>qe().modes,null),Lt=Ye("fan",Zn?"Fan":"Fan speed",t2,()=>qe().fans,"fan"),Wt=Ye("swing","Airflow",n2,()=>f0,"wind"),zt=_("div.option-value"),tn=_("button.option",{onclick:()=>{Le({sleep:!ge().sleep})}},Re("moon",24,1.6),_("span.corner.dot"),_("div.option-label","Sleep"),zt),C=_("div.options",Rt.el,Lt.el,tn,Wt.el);return{nodes:[We(le.name,Ie,Ae),_("div.readout",Q.el,Se),_("div.slider-row",_("button.round",{"aria-label":"Cooler",onclick:()=>{Le({on:!0,target:ge().target-1})}},Re("minus",18,2.2)),ct.el,_("button.round",{"aria-label":"Warmer",onclick:()=>{Le({on:!0,target:ge().target+1})}},Re("plus",18,2.2))),C],update(){const W=ge(),re=qe(),ne=[[Rt.el,re.modes.length>0],[Lt.el,re.fans.length>0],[tn,re.sleep],[Wt.el,re.swing]];for(const[ee,ve]of ne)ee.hidden=!ve;Se.hidden=!re.eco,C.style.gridTemplateColumns=`repeat(${ne.filter(([,ee])=>ee).length||1}, 1fr)`,Ae.classList.toggle("on",W.on),Ie.replaceChildren(Re("thermo",14),"Room ",_("b",`${W.roomTemp.toFixed(1)}°C`),_("span.live",{style:{background:W.on?$n[W.mode]:"rgba(255,255,255,.25)",boxShadow:W.on&&!W.idle?`0 0 8px ${$n[W.mode]}`:"none"}})),Q.set(W.target,!W.on),ct.set(W.target),Se.classList.toggle("on",W.eco),Rt.update(),Lt.update(),Wt.update(),tn.classList.toggle("active",W.sleep),zt.textContent=W.sleep?"On":"Off"}}}function j(){const V=_("div.sheet-sub"),le=()=>a?a.graphics:si();let ge=null;const Le=ue=>{kh(ue),tu(),a?.setGraphics(ue)&&oe("This one takes effect after a refresh (button below)"),Me.update()},De=(ue,we,xe)=>{const Ke=_("div.disp-seg");return{el:Ke,draw:()=>Ke.replaceChildren(...ue.map(([Ze,tt])=>_(`button.pill${we()===Ze?".on":""}`,{onclick:()=>{xe(Ze)}},tt)))}},Ie=(()=>{const ue=_("button.disp-toggle",{onclick:()=>{Le({maxFps:(le().maxFps||0)>0?0:60})}},_("span.disp-knob"),_("span",_("b","Lock to 60 fps"),_("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ue,draw:()=>ue.classList.toggle("on",(le().maxFps||0)>0)}})(),Ae=(ue,we,xe)=>{const Ke=_("button.disp-toggle",{onclick:()=>{Le({[ue]:!le()[ue]})}},_("span.disp-knob"),_("span",_("b",we),xe?_("small",xe):null));return{el:Ke,draw:()=>Ke.classList.toggle("on",!!le()[ue])}},Q=De([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],cp,ue=>{gM(ue),Me.update()}),Se=De([[null,"Whole home"],...[...Bt.keys()].filter(ue=>ue!=="all").map(ue=>[ue,l.get(ue)])],Vt,ue=>{gt(ue),ue&&bt(),Me.update()}),ct=De([["low","Low power"],["full","Full"],["device","Device default"]],()=>xM()?Object.entries(Oh).find(([,ue])=>Object.entries(ue).every(([we,xe])=>si()[we]===xe))?.[0]||null:"device",ue=>{const we=ue==="device"?_M():kh(Oh[ue]);tu(),a?.setGraphics({...we})&&oe("This one takes effect after a refresh (button below)"),Me.update()}),qe=De([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>si().pixelRatio,ue=>Le({pixelRatio:ue})),Ye=De([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>si().motionPixelRatio>0?si().motionPixelRatio:null,ue=>Le({motionPixelRatio:ue})),Rt=De([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>si().sharpFade??0,ue=>Le({sharpFade:ue})),Lt=De([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>si().sunDetail,ue=>Le({sunDetail:ue})),Wt=De([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>si().lampShadowCap,ue=>Le({lampShadowCap:ue})),zt=De([[0,"Off"],[4,"4×"]],()=>si().glowSamples,ue=>Le({glowSamples:ue})),tn=[Ie,Ae("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Ae("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Ae("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Ae("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Ae("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],C=[Ae("glow","Glow","bloom around lit lamps"),Ae("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Ae("sunShadows","Sun shadows"),Ae("windowLight","Window light","soft daylight beams"),Ae("antialias","Smooth edges","MSAA; after a refresh"),Ae("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],W=_("span.disp-fps","—"),re=_("p.timer-note.disp-note.disp-fault"),ne=_("button.pill",{onclick:async()=>{a&&(ne.disabled=!0,W.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},ne.disabled=!1,Me.update())}},Re("activity",14),"Benchmark"),ee=_("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Re("rotate",14),"Refresh dashboard (load updates)"),Me={nodes:[We("Display",V,null),_("div.field-label",_("span","Layout")),Q.el,_("div.field-label",_("span","Room on this device")),Se.el,_("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),_("div.field-label",_("span","Graphics on this device")),ct.el,_("div.field-label",_("span","Resolution when still (pixels per screen point)")),qe.el,_("div.field-label",_("span","Resolution while moving")),Ye.el,_("div.field-label",_("span","Sharpen after moving")),Rt.el,_("div.disp-toggles",C.map(ue=>ue.el)),_("div.field-label",_("span","Sun shadow detail")),Lt.el,_("div.field-label",_("span","Performance")),_("div.disp-toggles",tn.map(ue=>ue.el)),_("div.field-label",_("span","Lamps casting shadows, at most")),Wt.el,_("div.field-label",_("span","Glow smoothing (MSAA; costly on old tablets)")),zt.el,_("div.disp-row",ne,W),re,ee,_("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ue=le();Q.draw(),Se.draw(),ct.draw(),qe.draw(),Ye.draw(),Rt.draw(),Lt.draw(),Wt.draw(),zt.draw();for(const Ke of[...C,...tn])Ke.draw();V.replaceChildren(`${Ts.gpu||"GPU unknown"} · started ${Ts.low?"low power":"full"} (${Ts.source})`),re.hidden=!ue.fault,re.textContent=ue.fault?`Graphics fallback: ${ue.fault}. Refresh to try again.`:"";const we=ue.size?`${ue.size[0]}×${ue.size[1]}`:"",xe=ge;W.textContent=xe==null?`drawing ${we} at ${ue.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${xe.fps} fps`,xe.frameP90!=null?`p90 ${xe.frameP90} ms`:null,xe.calls!=null?`${xe.calls} draws`:null,xe.cpuMed!=null?`CPU ${xe.cpuMed} ms`:null,xe.renderPixelRatio?`while moving at ${xe.renderPixelRatio}× (${we})`:`${we} at ${ue.drawnPixelRatio}×`,xe.fastShaders?`fast shaders ${Object.values(xe.fastShaders).filter(Boolean).length}/${Object.keys(xe.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Me}const ze={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},me=V=>V?.tvColour?{...V.tvColour}:{...ze},Oe=V=>V?.tvColour?e.lights.find(le=>le.id===V.tvColour.light&&le.follow):e.lights.find(le=>le.follow),$e=()=>e.lights.filter(V=>(V.capabilities||[]).includes("color")&&V.link?.service==="homeassistant"&&String(V.link.id||"").startsWith("light.")),_e=V=>!!rn(`script.lamp_step_${String(V).split(".")[1]}`)||/KAJPLATS/i.test(ed(V));function lt(V){let le=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const Le=Oe(ge),De=rn(me(ge).target)?.state;if(!(!Le||!De)){if(De===V.link?.id)return Le.follow;Le.id===V.id&&(le=!0)}}return le?null:V.follow||null}function nt(V){const le=me(V);if(!rn(le.interval)&&!rn(le.band))return null;const ge=Oe(V),Le=(ve,Me)=>is("input_number","set_value",{value:Me},ve).catch(ue=>oe(ue.message||String(ue))),De=ve=>e.lights.find(Me=>Me.link?.id===ve)?.name||rn(ve)?.attributes?.friendly_name||ve,Ie=()=>rn(le.target)?rn(le.target).state:null,Ae=_("b"),Q=ge?_("button.disp-toggle",{onclick:ve=>{ve.currentTarget.classList.toggle("on"),is("input_boolean","toggle",{},ge.follow).catch(Me=>oe(Me.message||String(Me)))}},_("span.disp-knob"),_("span",Ae,_("small","takes the colour of the top of the screen"))):null,Se=async ve=>{const Me=rn(le.target)?.attributes?.options||[];try{Me.includes(ve)||await is("input_select","set_options",{options:[...Me,ve]},le.target),await is("input_select","select_option",{option:ve},le.target)}catch(ue){oe(ue.message||String(ue))}},ct=_("div.field-label",_("span","Light that follows")),qe=_("div.tv-target");let Ye=null;const Rt=()=>{const ve=Ie();ct.style.display=qe.style.display=ve==null?"none":"";const Me=$e(),ue=JSON.stringify([ve,Me.map(xe=>[xe.id,xe.name])]);if(ve==null||ue===Ye)return;Ye=ue;const we=Me.filter((xe,Ke)=>Me.findIndex(ht=>ht.link.id===xe.link.id)===Ke).map(xe=>[xe.link.id,xe.name]);if(we.some(([xe])=>xe===ve)||we.push([ve,De(ve)]),we.length<=4)qe.replaceChildren(_("div.disp-seg",...we.map(([xe,Ke])=>_(`button.pill${xe===ve?".on":""}`,{onclick:()=>{Se(xe)}},Ke))));else{const xe=_("select.media-select",{"aria-label":"Light that follows",onchange:()=>Se(xe.value)},...we.map(([Ke,ht])=>_("option",{value:Ke},ht)));xe.value=ve,qe.replaceChildren(xe)}},Lt=(ve,Me)=>{const ue=_("div.disp-seg");let we=null;return{row:ue,draw:()=>{const Ke=Number(rn(ve)?.state);Ke!==we&&(we=Ke,ue.replaceChildren(...Me.map(([ht,Ze])=>_(`button.pill${Ke===ht?".on":""}`,{onclick:()=>{Le(ve,ht)}},Ze))))}}},Wt=Lt(le.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),zt=Lt(le.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),tn=Lt(le.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),C=_("div.field-label",_("span","Fade")),W=_("p.timer-note","This lamp can’t fade; steps only."),re=_("span"),ne=_("span");return{el:_("div.tv-colour",Q,ct,qe,_("div.field-label",_("span","Colour sampled every"),re),Wt.row,_("div.field-label",_("span","Top band of the picture"),ne),zt.row,_("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Q?.classList.toggle("on",rn(ge.follow)?.state==="on");const ve=Ie();Q&&(Ae.textContent=`${ve?De(ve):ge.name} follows the picture`),Rt();const Me=!!(ve&&rn(le.fade)),ue=Me&&!_e(ve);C.style.display=tn.row.style.display=ue?"":"none",W.style.display=Me&&!ue?"":"none",Me&&!ue&&(W.textContent=/KAJPLATS/i.test(ed(ve))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ue&&tn.draw(),Wt.draw(),zt.draw();const we=Number(rn(le.interval)?.state),xe=Number(rn(le.band)?.state);re.textContent=Number.isFinite(we)?we===0?"as fast as it can":`${we} s + sampling`:"—",ne.textContent=Number.isFinite(xe)?`top ${xe} %`:"—"}}}function qt(V){const le=t.lightCfg.get(V),ge=le.link.id,Le=()=>rn(ge),De=(tt,pt)=>gr(ge,tt,pt).catch(ut=>oe(`${le.name}: ${ut.message||ut.code||ut}`)),Ie=_("div.sheet-sub"),Ae=_("button.round.power",{"aria-label":"Power",onclick:()=>Ee(V)},Re("power",21,2.2)),Q=at("%"),Se=[We(le.name,Ie,Ae),_("div.readout",Q.el)];let ct=0;const qe=Go({min:0,max:100,value:Math.round((Le()?.attributes?.volume_level??0)*100),gradient:jh,detent:5,onInput:tt=>{ct=Date.now(),Q.set(tt,!1),clearTimeout(qe.t),qe.t=setTimeout(()=>De("volume_set",{volume_level:tt/100}),150)}}),Ye=_("button.round",{"aria-label":"Mute",onclick:()=>{De("volume_mute",{is_volume_muted:!Le()?.attributes?.is_volume_muted})}},Re("speaker",18)),Rt=_("div.slider-row",Ye,qe.el,_("button.round",{"aria-label":"Louder",onclick:()=>{De("volume_up")}},Re("plus",18))),Lt=_("div.media-transport",_("button.round",{"aria-label":"Previous",onclick:()=>De("media_previous_track")},Re("skipBack",18,2.2)),_("button.round.play",{"aria-label":"Play or pause",onclick:()=>{De("media_play_pause")}},Re("play",20,2.2)),_("button.round",{"aria-label":"Next",onclick:()=>De("media_next_track")},Re("skipFwd",18,2.2))),Wt=Lt.children[1],zt=_("select.media-select",{onchange:()=>De("select_source",{source:zt.value})}),tn=_("select.media-select",{onchange:()=>De("select_sound_mode",{sound_mode:tn.value})}),C=_("label.media-field",_("span","Input"),zt),W=_("label.media-field",_("span","Sound mode"),tn),re=_("div.sheet-note");let ne=null,ee=null,ve=null,Me=null,ue=null,we=null;if(le.remote||le.volumeScript){const tt=mt=>is("remote","send_command",{command:mt},le.remote).catch(dt=>oe(`Remote: ${dt.message||dt.code||dt}`)),pt=mt=>(le.volumeScript?is("script",le.volumeScript.replace(/^script\./,""),{steps:mt}):gr(ge,mt>0?"volume_up":"volume_down")).catch(dt=>oe(`Volume: ${dt.message||dt.code||dt}`)),ut=(mt,dt,Dt,Hn="")=>{let Gt=0;const Dn=()=>{clearInterval(Gt),Gt=0};return _(`button.round${Hn}`,{"aria-label":mt,onpointerdown:ti=>{ti.preventDefault(),Dt(),Dn(),Gt=setInterval(Dt,260)},onpointerup:Dn,onpointerleave:Dn,onpointercancel:Dn,oncontextmenu:ti=>ti.preventDefault()},dt)},st=(mt,dt,Dt,Hn="")=>_(`button.round${Hn}`,{"aria-label":mt,onclick:()=>{Dt()}},dt);ee=le.volumeScript?e.lights.find(mt=>mt.type==="soundbar"&&mt.room===le.room&&mt.link?.service==="homeassistant"&&mt.link.id.startsWith("media_player."))?.link.id||null:ge;const $t=ee;ve=_("div.vol-track",_("i.vol-fill")),Me=_("span.vol-pct",""),ue=_("button.vol-mute",{"aria-label":"Mute",onclick:()=>{$t&&gr($t,"volume_mute",{is_volume_muted:!rn($t)?.attributes?.is_volume_muted}).catch(mt=>oe(`Mute: ${mt.message||mt.code||mt}`))}},Re("volume",20,2));let Ge=null;const nn=mt=>{const dt=ve.getBoundingClientRect();return Xn(1-(mt.clientY-dt.top)/dt.height,0,1)},St=mt=>{ct=Date.now(),ve.style.setProperty("--v",String(mt)),Me.textContent=`${Math.round(mt*100)}%`};ve.addEventListener("pointerdown",mt=>{!$t||rn($t)?.attributes?.volume_level==null||(mt.preventDefault(),ve.setPointerCapture(mt.pointerId),Ge=!0,St(nn(mt)))}),ve.addEventListener("pointermove",mt=>{Ge&&St(nn(mt))});const on=mt=>{if(!Ge)return;Ge=null;const dt=nn(mt);St(dt),gr($t,"volume_set",{volume_level:Math.round(dt*100)/100}).catch(Dt=>oe(`Volume: ${Dt.message||Dt.code||Dt}`))};ve.addEventListener("pointerup",on),ve.addEventListener("pointercancel",()=>{Ge=null});const yn=le.remote?_("div.dpad-ring",ut("Up",Re("up",26,2.4),()=>tt("DPAD_UP"),".arrow.up"),ut("Left",Re("back",26,2.4),()=>tt("DPAD_LEFT"),".arrow.left"),ut("Right",Re("next",26,2.4),()=>tt("DPAD_RIGHT"),".arrow.right"),ut("Down",Re("down",26,2.4),()=>tt("DPAD_DOWN"),".arrow.down"),st("OK",_("span","OK"),()=>tt("DPAD_CENTER"),".ok")):null;we=le.remote?st("Play or pause",Re("play",20,2.2),()=>tt("MEDIA_PLAY_PAUSE")):null;const zn=le.remote?_("div.remote-keys",st("Back",Re("undo",20,2.2),()=>tt("BACK")),st("Home",Re("home",20,2),()=>tt("HOME")),we):null;ne=_("div.remote-body",_("div.remote-main",yn,zn),_("div.vol-pill",ue,ut("Volume up",Re("plus",20,2.4),()=>pt(1),".vol-key"),ve,ut("Volume down",Re("minus",20,2.4),()=>pt(-1),".vol-key"),Me))}const xe=le.type==="tv"?nt(le):null,Ke=_("div.field-label",_("span","Volume")),ht=_("div.field-label",_("span","Playback"));Se.push(...ne?[_("div.field-label",_("span","Remote")),ne]:[],Ke,Rt,ht,Lt,...xe?[_("div.field-label",_("span","Backlight from the picture")),xe.el]:[],C,W,re);const Ze=(tt,pt,ut)=>{const st=JSON.stringify(pt);tt.dataset.key!==st&&(tt.dataset.key=st,tt.replaceChildren(...pt.map($t=>_("option",{value:$t},$t)))),ut!=null&&document.activeElement!==tt&&(tt.value=ut)};return{nodes:Se,live:!0,update(){const tt=Le(),pt=tt?.attributes||{},ut=o.lights[V].on;Ae.classList.toggle("on",ut);const st=[pt.app_name,pt.media_title].filter(Boolean).join(" · ");Ie.replaceChildren(l.get(le.room)," · ",_("b",tt?tt.state==="unavailable"?"Offline":tt.state[0].toUpperCase()+tt.state.slice(1):"Not found"),st?` · ${st}`:"");const Ge=pt.volume_level!=null&&!le.volumeScript&&!ne;Rt.style.display=Ke.style.display=Ge?"":"none",Ge&&Date.now()-ct>2500&&(qe.set(Math.round(pt.volume_level*100)),Q.set(Math.round(pt.volume_level*100),!ut||pt.is_volume_muted)),Ge||Q.set(ut?100:0,!ut),Se[1].style.display=ne?"none":"",Ye.classList.toggle("on",!!pt.is_volume_muted);const nn=tt?.state==="playing";Wt.replaceChildren(Re(nn?"pause":"play",20,2.2)),we?.replaceChildren(Re(nn?"pause":"play",20,2.2));const St=["playing","paused","buffering"].includes(tt?.state)||!!pt.media_title;if(ht.style.display=Lt.style.display=St?"":"none",ve){const on=ee?rn(ee)?.attributes||{}:{},yn=on.volume_level!=null;ve.classList.toggle("unknown",!yn),yn&&Date.now()-ct>2500&&(ve.style.setProperty("--v",String(on.volume_level)),Me.textContent=on.is_volume_muted?"muted":`${Math.round(on.volume_level*100)}%`),yn||(Me.textContent=""),ue.replaceChildren(Re(on.is_volume_muted?"muted":"volume",20,2)),ue.classList.toggle("on",!!on.is_volume_muted)}C.style.display=Array.isArray(pt.source_list)&&pt.source_list.length?"":"none",Array.isArray(pt.source_list)&&Ze(zt,pt.source_list,pt.source),W.style.display=Array.isArray(pt.sound_mode_list)&&pt.sound_mode_list.length?"":"none",Array.isArray(pt.sound_mode_list)&&Ze(tn,pt.sound_mode_list,pt.sound_mode),re.textContent=tt?`${ge}${pt.source?` · input ${pt.source}`:""}`:`${ge} is not in Home Assistant right now`,xe?.update()}}}function Ft(V){const le=m.get(V),ge=le.members.filter(Ie=>o.lights[Ie]),Le=[...new Set(ge.flatMap(Ie=>t.lightCfg.get(Ie).capabilities))],De=()=>o.lights[ge.find(Ie=>o.lights[Ie].on)||ge[0]];return cn(ge[0],{name:le.name,caps:Le,s:De,set:Ie=>{for(const Ae of ge)t.setLight(Ae,Ie)},toggle:()=>{const Ie=!ge.some(Ae=>o.lights[Ae].on);h(le,Ie)},sub:()=>{const Ie=ge.filter(Ae=>o.lights[Ae].on).length;return[`Group · ${ge.length} lamps`," · ",_("b",Ie?`${Ie} on`:"Off")]}})}function Bn(V){const le=c.get(V);if(!le)return null;const ge=_("span.timer-text"),Le=_("i"),De=(qe,Ye,Rt,Lt)=>is(qe,Ye,Rt,Lt).catch(Wt=>oe(Wt.message||String(Wt))),Ie=[_("div.timer-line",Re("clock",15,2.2),ge),_("div.timer-bar",Le)];let Ae=null,Q=null;const Se=le.tplink;if(Se?.enabled||Se?.minutes){const qe=[];if(Se.enabled&&(Ae=_("button.disp-toggle.timer-auto",{onclick:()=>{De("switch","toggle",{},Se.enabled)}},_("span.disp-knob"),_("span",_("b","Auto-off"),_("small","the plug switches itself off after a while"))),qe.push(Ae)),Se.minutes){Q=_("span.timer-mins");const Ye=Rt=>()=>{const Lt=rn(Se.minutes),Wt=Lt?.attributes||{},zt=Math.min(Wt.max??1440,Math.max(Wt.min??1,(Number(Lt?.state)||0)+Rt));De("number","set_value",{value:zt},Se.minutes)};qe.push(_("div.timer-step",_("button.round",{"aria-label":"15 minutes less",onclick:Ye(-15)},Re("minus",16,2.4)),Q,_("button.round",{"aria-label":"15 minutes more",onclick:Ye(15)},Re("plus",16,2.4))))}Ie.push(...qe)}if(le.countdown){const qe=()=>rn(le.countdown),Ye=()=>({s:1,sec:1,min:60,h:3600})[qe()?.attributes?.unit_of_measurement]||1,Rt=Lt=>()=>{De("number","set_value",{value:Math.round(Lt/Ye())},le.countdown)};Ie.push(_("div.timer-pills",_("span.timer-pre","Turn off in"),_("button.pill",{onclick:Rt(1800)},"30 min"),_("button.pill",{onclick:Rt(3600)},"1 h"),_("button.pill",{onclick:Rt(2*3600)},"2 h"),_("button.pill",{onclick:Rt(0)},"Cancel")))}for(const qe of le.autos)Ie.push(_("p.timer-note",`“${qe.name}” switches it off ${Ul(qe.delay)} after it comes on.`));const ct=_("div.timer-box",...Ie);return{el:ct,update(){const qe=f.get(V);if(ct.classList.toggle("running",!!qe),qe)ge.replaceChildren("Turns off in ",_("b",Ly(qe.left)),_("span.timer-how",` · ${qe.how}`)),Le.style.width=`${Math.max(0,Math.min(100,qe.left/qe.total*100))}%`;else{const Ye=Se?.enabled?rn(Se.enabled)?.state==="on":!!Se,Rt=Number(rn(Se?.minutes)?.state);ge.replaceChildren(Se&&Ye&&Rt>0?`Auto-off ${Ul(Rt*60)} after it comes on`:le.autos.length?"Switched off by an automation after a while":Se&&!Ye?"Auto-off is off":"No timer running"),Le.style.width="0%"}if(Ae?.classList.toggle("on",rn(Se.enabled)?.state==="on"),Q){const Ye=Number(rn(Se.minutes)?.state);Q.textContent=Number.isFinite(Ye)?`after ${Ul(Ye*60)}`:"—"}}}}function cn(V,le=null){const ge=le?{...t.lightCfg.get(V),name:le.name,capabilities:le.caps}:t.lightCfg.get(V),Le=le?le.s:()=>o.lights[V],De=le?le.set:W=>t.setLight(V,W),Ie=ge.capabilities,Ae=_("div.sheet-sub"),Q=_("button.round.power",{"aria-label":"Power",onclick:()=>le?le.toggle():Ee(V)},Re("power",21,2.2)),Se=at("%"),ct=[We(ge.name,Ae,Q),_("div.readout",Se.el)],qe={};Ie.includes("brightness")&&(qe.brightness=Go({min:5,max:100,value:Math.round(Le().brightness*100),gradient:jh,detent:5,onInput:W=>De({on:!0,brightness:W/100})}),ct.push(_("div.slider-row",_("button.round",{"aria-label":"Dimmer",onclick:()=>{De({on:!0,brightness:Le().brightness-.1})}},Re("dim",18)),qe.brightness.el,_("button.round",{"aria-label":"Brighter",onclick:()=>{De({on:!0,brightness:Le().brightness+.1})}},Re("bright",18)))));let Ye=null;Ie.includes("temp")&&(Ye=_("span"),qe.temp=Go({min:2200,max:6500,step:100,value:Le().temp,gradient:s2,compact:!0,detent:500,onInput:W=>De({on:!0,temp:W})}),ct.push(_("div.field-label",_("span","Colour temperature"),Ye),_("div.slider-row",qe.temp.el)));let Rt=null;const Lt=le?null:lt(ge);Lt&&(Rt=_("button.disp-toggle.follow",{onclick:()=>{Rt.classList.toggle("on"),is("input_boolean","toggle",{},Lt).catch(W=>oe(W.message||String(W)))}},_("span.disp-knob"),_("span",_("b",ge.followLabel||"Follow the TV picture"),_("small","its colour comes from the top of the TV screen"))),ct.push(Rt));const Wt=le?null:Bn(V);Wt&&ct.push(Wt.el);let zt=[],tn=null,C=null;return Ie.includes("color")?(C=_("span"),tn=RM({value:Le().color,onInput:W=>De({on:!0,color:W})}),zt=Jh.map(W=>_("button.swatch",{"aria-label":`Colour ${W}`,vars:{"--sw":W},onclick:()=>{De({on:!0,color:W})}})),ct.push(_("div.field-label",_("span","Colour"),C),tn.el,_("div.swatches",zt))):ct.push(_("div.sheet-note",Re(ge.type,20),`${l.get(ge.room)} · drag across a light tile to dim it, or ${Zn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:ct,live:!!Rt,update(){const W=Le();Q.classList.toggle("on",W.on),Rt&&Rt.classList.toggle("on",rn(Lt)?.state==="on"),Wt?.update(),le?Ae.replaceChildren(...le.sub()):Ae.replaceChildren(l.get(ge.room)," · ",_("b",W.on?"On":"Off")),Se.set(Ie.includes("brightness")?Math.round(W.brightness*100):W.on?100:0,!W.on),qe.brightness?.set(Math.round(W.brightness*100)),qe.temp?.set(W.temp),Ye&&(Ye.textContent=W.color?"—":`${W.temp} K`),zt.forEach((re,ne)=>re.classList.toggle("selected",W.color?.toLowerCase()===Jh[ne])),tn?.set(W.color),C&&(C.textContent=W.color?W.color.toUpperCase():"White")}}}function zi(){A.classList.remove("show")}function ns(V){if(!V){zi();return}let le,ge,Le,De;if(V.kind==="light"){const Ie=t.lightCfg.get(V.id),Ae=o.lights[V.id];le=Ie.name,ge=Jl(Ie,Ae),Le=Ae.on,De=Zl(ma(Ae,Ms))}else if(V.kind==="group"){const Ie=m.get(V.id);if(!Ie){zi();return}const Ae=Ie.members.filter(Q=>o.lights[Q]?.on).length;le=Ie.name,ge=`${Ae}/${Ie.members.length} on · hold for controls`,Le=Ae>0,De=Ie.color||"#7fb0ff"}else{const Ie=t.acCfg.get(V.id),Ae=o.acs[V.id];le=Ie.name,ge=Ae.on?`${Ae.idle?"Idle":Yl[Ae.mode]} ${Ae.target}°`:"Off",Le=Ae.on&&!Ae.idle,De=$n[Ae.mode]}A.replaceChildren(_("i.dot"),le,_("span",ge)),A.classList.toggle("on",Le),A.style.setProperty("--dot",De),A.style.left=`${Xn(V.x,70,ye.clientWidth-70)}px`,A.style.top=`${Math.max(64,V.y)}px`,A.classList.add("show")}function wi(){if(r.sheet?.kind==="ac"){const ge=o.acs[r.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?o2(ge.target,t.acCfg.get(r.sheet.id)):new et($n[ge.mode]).multiplyScalar(.38):Kl.clone().multiplyScalar(.8)}const V=new et(0,0,0);let le=0;for(const ge of e.lights){const Le=o.lights[ge.id];if(!Le.on)continue;const De=ge.capabilities.includes("brightness")?Le.brightness:1;ma(Le,Ms),V.r+=Ms.r*De,V.g+=Ms.g*De,V.b+=Ms.b*De,le+=De}return le?(V.multiplyScalar(.42/le),Kl.clone().lerp(V,Xn(le/3.5,.25,.8))):Kl.clone()}function Yn(){const V=u.map(Q=>o.lights[Q.id]),le=V.filter(Q=>Q.on).length,ge=Object.values(o.acs).filter(Q=>Q.on),Le=le>0||ge.length>0;P.replaceChildren(_("span.hs-count",_("span.live",{style:Le?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),_("b",le?`${le} of ${V.length}`:"No")),_("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),B.classList.toggle("on",Le);for(const[Q,Se]of Qe)Se.classList.toggle("active",t.sceneActive(Q));for(const[Q,{b:Se,count:ct}]of Bt){Se.classList.toggle("active",r.room===Q);const qe=u.filter(Ye=>(Q==="all"||Ye.room===Q)&&o.lights[Ye.id].on).length;ct.textContent=qe,ct.classList.toggle("zero",qe===0||Q==="all")}for(const[Q,{b:Se,count:ct}]of Ce){Se.classList.toggle("active",r.level===Q),Se.setAttribute("aria-pressed",String(r.level===Q));const qe=u.filter(Ye=>Ye.level===Q&&o.lights[Ye.id].on).length;ct.textContent=qe,ct.classList.toggle("zero",qe===0)}const De=u.filter(Xt),Ie=De.filter(Q=>o.lights[Q.id].on).length;E.replaceChildren(_("b",r.room==="all"?"Whole home":l.get(r.room)),` · ${Ie} of ${De.length} on`);for(const Q of Pt.values())Q.update();for(const Q of d)Q();He?.update();const Ae=Zl(wi());ye.style.setProperty("--mood",Ae)}return t.on(()=>Yn()),window.addEventListener("keydown",V=>{V.key==="Escape"&&!ke()&&s(null,"escape")}),Ne(),Yn(),{canvas:M,card:ye,attach(V){a=V,ye.classList.remove("booting"),Ct(V.level),bt()},setTimerSources(V){c=V;for(const le of V.keys())Pt.get(le)?.update()},setTimers(V){const le=new Set([...f.keys(),...V.keys()]);f=V;for(const ge of le)Pt.get(ge)?.update();r.sheet?.kind==="light"&&(le.has(r.sheet.id)||c.has(r.sheet.id))&&He?.update()},levelShown:Ct,viewMoved(V){Y.classList.toggle("show",V)},showTooltip:ns,openSheet:Fe,closeSheet:ke,selectRoom:en,toggleLight:Ee,get room(){return r.room},setNotch(V){ye.style.setProperty("--notch-x",`${V}px`)},setAgentLive(V){F.hidden=!V},relayout(){ye.classList.remove("relayout"),ye.offsetWidth,ye.classList.add("relayout"),clearTimeout(ye.relayoutTimer),ye.relayoutTimer=setTimeout(()=>ye.classList.remove("relayout"),600)},setGroups(V,le){d.length=0,p=le,m=new Map(V.map(ge=>[ge.id,ge])),L.replaceChildren(...V.map(ge=>{const Le=_("span.group-dot",{style:{background:ge.color}}),De=_("span.group-n");let Ie=0,Ae=!1;const Q=_("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Ae){Ae=!1;return}const Se=!ge.members.some(ct=>o.lights[ct]?.on);h(ge,Se),le.show(ge,!0),setTimeout(()=>le.show(ge,!1),1600)},onpointerdown:()=>{Ae=!1,Ie=setTimeout(()=>{Ae=!0,Fe({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Ie),onpointercancel:()=>clearTimeout(Ie),onpointerenter:()=>le.show(ge,!0),onpointerleave:()=>{clearTimeout(Ie),r.sheet?.id!==ge.id&&le.show(ge,!1)},oncontextmenu:Se=>Se.preventDefault()},Le,_("span.group-name",ge.name),De);return d.push(()=>{const Se=ge.members.filter(ct=>o.lights[ct]?.on).length;Q.classList.toggle("on",Se>0),De.textContent=`${Se}/${ge.members.length}`}),Q})),L.style.display=V.length?"":"none",Yn()},confirmPower:pe,setKioskIcon(V){S.replaceChildren(Re(V?"minimize":"maximize",17))},choose(V,le,ge,{onHover:Le=()=>{}}={}){const De=ye.getBoundingClientRect(),Ie=le.x-De.left,Ae=le.y-De.top,Q=V.length,Se=Q<=2?62:Q<=4?74:88,ct=()=>{Te.classList.add("hidden"),Te.replaceChildren(),Le(null)},qe=V.slice(0,8).map((Ye,Rt)=>{const Lt=Ye.kind==="ac"?t.acCfg.get(Ye.id):t.lightCfg.get(Ye.id),Wt=-Math.PI/2+Rt*2*Math.PI/Math.min(Q,8),zt=Ye.kind==="ac"?o.acs[Ye.id]?.on:o.lights[Ye.id]?.on,tn=(Lt?.name||Ye.id).length>16?`${(Lt?.name||Ye.id).slice(0,15)}…`:Lt?.name||Ye.id;return _(`button.ring-item${zt?".on":""}`,{style:{left:`${Ie+Math.cos(Wt)*Se}px`,top:`${Ae+Math.sin(Wt)*Se}px`},onclick:C=>{C.stopPropagation(),ct(),ge(Ye)},onpointerenter:()=>Le(Ye),onpointerleave:()=>Le(null)},_("span.ring-icon",Re(Ye.kind==="ac"?Lt?.type==="thermostat"?"thermo":"ac":Lt?.type||"bulb",17)),_("span.ring-name",tn))});Te.replaceChildren(_("div.ring-dot",{style:{left:`${Ie}px`,top:`${Ae}px`}}),...qe),Te.classList.remove("hidden"),Te.onpointerdown=Ye=>{Ye.target===Te&&ct()}},toast:oe,anchorMenu:Z}}const ru=["sun","sofa","film","moon","door","bed","tv","sparkles"],au=["north","south","east","west"],a2=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Qh=["id","name","room","type","pos","y","rot","length","capabilities","color"],ef=["id","name","room","wall","pos","y","min","max"];class Ep extends Error{}const _t=n=>{throw new Ep(n)},Ki=n=>typeof n=="number"&&Number.isFinite(n),Ia=n=>Array.isArray(n)&&n.length===2&&n.every(Ki),Pi=n=>Math.round(n*100)/100,Ko=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function l2(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(jo.some(s=>i[s])){for(const s of jo)delete i[s];i.linked=!0}return e}function c2(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Ko(s,jo)]));for(const s of n[t]||[]){delete s.linked;for(const o of jo)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ga(n,e){(!n||typeof n!="object")&&_t(`${e}: a furniture item must be an object`),Aa.includes(n.type)||_t(`${e}: unknown furniture type "${n.type}". Use one of: ${Aa.join(", ")}`),Ia(n.pos)||_t(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Ko(n,a2);t.pos=t.pos.map(Pi),t.rot!=null&&(Ki(t.rot)||_t(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Ki(t[i])&&t[i]>.1&&t[i]<12)&&_t(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(Ia(t.size)&&t.size.every(i=>i>.1&&i<15))&&_t(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&_t(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&_t(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Zo(n,[e,t],i){const s=du(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const lu=(n,e)=>e?.level??du(n)[0].id,jl=(n,e,t)=>lu(n,e)===lu(n,t);function ys(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&_t(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function tf(n,e){return Array.isArray(n)&&n.length===4&&n.every(Ki)&&n[2]>.3&&n[3]>.3||_t(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Pi)}function u2(n,e){(!Array.isArray(e)||!e.length)&&_t('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,f)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&_t(`${f}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&_t(`${f}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,f)=>{const d=`Operation ${f+1} (${c?.op})`;switch((!c||typeof c!="object")&&_t(`Operation ${f+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Ki(c.outdoorTemp)||_t(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_t(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...Ko(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_t(`${d}: "id" must be a short word like "office"`),t.rooms.some(g=>g.id===c.id)&&_t(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!Bo.includes(c.floor)&&_t(`${d}: "floor" must be one of ${Bo.join(", ")}`);const h={id:c.id,name:String(c.name||c.id),rect:tf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(h.level=String(c.level)),t.rooms.push(h),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const h=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_t(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const p of t[v])p.level??="ground"}let g=t.levels.find(v=>v.id===c.id);h&&g&&_t(`${d}: a floor "${c.id}" already exists`),!h&&!g&&_t(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(v=>v.id).join(", ")}`),h&&(g={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(g):t.levels.push(g)),c.name!=null&&(g.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_t(`${d}: wallHeight must be 1.8–6 m`),g.wallHeight=c.wallHeight),l.push(`${h?"added":"changed"} floor ${g.name}`);break}case"update_room":{const h=t.rooms[ys(t.rooms,c.id,"room")];if(c.name!=null&&(h.name=String(c.name)),c.rect!=null){const g=tf(c.rect,d),[v,p]=[g[0]-h.rect[0],g[1]-h.rect[1]];if(c.moveContents!==!1&&(v||p)){const m=y=>Zo({rooms:[h]},y);for(const y of t.furniture)jl(t,y,h)&&m(y.pos)&&(y.pos=[Pi(y.pos[0]+v),Pi(y.pos[1]+p)]);for(const y of[...t.lights,...t.acs])y.room===h.id&&(y.pos=[Pi(y.pos[0]+v),Pi(y.pos[1]+p)])}h.rect=g}c.floor!=null&&(Bo.includes(c.floor)||_t(`${d}: "floor" must be one of ${Bo.join(", ")}`),h.floor=c.floor),l.push(`updated room ${h.name}`);break}case"remove_room":{const h=ys(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(ri)&&_t(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const v=t.rooms[h];t.furniture.forEach((p,m)=>{m<i&&jl(t,p,v)&&Zo({rooms:[v]},p.pos)&&o.add(m)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(h,1),l.push(`removed room ${v.name}`);break}case"furnish_room":{const h=t.rooms[ys(t.rooms,c.room,"room")];Array.isArray(c.items)||_t(`${d}: "items" must be a list of furniture`),t.furniture.forEach((g,v)=>{v<i&&Array.isArray(g.pos)&&jl(t,g,h)&&Zo({rooms:[h]},g.pos)?.id===h.id&&o.add(v)}),c.items.forEach((g,v)=>a.push(ga(h.level&&!g?.level?{...g,level:h.level}:g,`${d}, item ${v+1}`))),l.push(`refurnished ${h.name} (${c.items.length} pieces)`);break}case"add_furniture":{const h=c.items||[c.item];h.forEach((g,v)=>a.push(ga(g,`${d}, item ${v+1}`))),l.push(`added ${h.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const h=u(c,d);t.furniture[h]=ga({...t.furniture[h],...c.set||{}},d),l.push(`changed ${t.furniture[h].type} #${h}`);break}case"remove_furniture":{const h=u(c,d);o.add(h),l.push(`removed ${t.furniture[h].type} #${h}`);break}case"add_opening":{const h=c.type||"door";["door","window","open"].includes(h)||_t(`${d}: "type" must be door, window or open`),(!Ia(c.from)||!Ia(c.to))&&_t(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&_t(`${d}: an opening must be horizontal or vertical`);const g={type:h,from:c.from.map(Pi),to:c.to.map(Pi)};c.level!=null&&(g.level=String(c.level)),h==="window"&&(Ki(c.sill)&&(g.sill=c.sill),Ki(c.head)&&(g.head=c.head)),t.openings.push(g),l.push(`added a ${h}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&_t(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const h=c.op==="add_light",g=h?t.lights:t.acs,v=Ko(c,h?Qh:ef);(typeof v.id!="string"||!v.id)&&_t(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===v.id)&&_t(`${d}: id "${v.id}" is taken`),h&&!lc.includes(v.type)&&_t(`${d}: "type" must be one of ${lc.join(", ")}`),!h&&!au.includes(v.wall)&&_t(`${d}: "wall" must be one of ${au.join(", ")}`),g.push(v),l.push(`added ${h?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const h=c.op==="update_light",g=h?t.lights:t.acs,v=ys(g,c.id,h?"light":"AC"),p=Ko(c.set,(h?Qh:ef).filter(m=>m!=="id"));(jo.some(m=>c.set?.[m])||c.set?.linked!=null)&&_t(`${d}: links to real devices are made in the editor, not here`),Object.assign(g[v],p),l.push(`changed ${g[v].name||g[v].id}`);break}case"remove_light":case"remove_ac":{const h=c.op==="remove_light",g=h?t.lights:t.acs,v=ys(g,c.id,h?"light":"AC");ri(g[v])&&_t(`${d}: "${g[v].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(v,1);for(const m of t.scenes)delete m[h?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const h=c.op==="add_scene",g=h?c:{...t.scenes[ys(t.scenes,c.id,"scene")],...c.set||{}};h&&t.scenes.some(p=>p.id===c.id)&&_t(`${d}: a scene "${c.id}" already exists`),(typeof g.id!="string"||!g.id)&&_t(`${d}: "id" is required`),g.icon!=null&&!ru.includes(g.icon)&&_t(`${d}: "icon" must be one of ${ru.join(", ")}`);const v={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(v.lights))p!=="*"&&!t.lights.some(y=>y.id===p)&&_t(`${d}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&_t(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(v.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&_t(`${d}: unknown AC "${p}"`);h?t.scenes.push(v):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=v,l.push(`${h?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const h=ys(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[h].name}`),t.scenes.splice(h,1);break}default:_t(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,f)=>!o.has(f)).concat(a),t.openings=t.openings.filter((c,f)=>!r.has(f)),{plan:t,changes:l,warnings:Tp(t)}}function Tp(n){try{fu(structuredClone(n))}catch(t){_t(t.message)}const e=[];n.furniture.forEach((t,i)=>{Aa.includes(t.type)||_t(`Furniture #${i} has unknown type "${t.type}"`),Zo(n,t.pos,lu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Zo({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function d2(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&_t('"plan" must be a floor plan object with a "rooms" list');const t=c2(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>ga(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ri(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&_t(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Tp(t)}}const h2={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Ql(){return Aa.map(n=>{const[e,t]=Ey({type:n});return{type:n,footprint:[Pi(e),Pi(t)],about:h2[n]||n}})}const Oo={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},ko={warm:2700,neutral:4e3,cool:6500},oa=(n,e,t)=>Math.min(t,Math.max(e,n)),nf=n=>`${Math.round(n*100)}%`;class cu extends Error{}const Fn=n=>{throw new cu(n)};function f2({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(E=>[E.id,E.name]));function a(E){const U=E.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(E,U=o.lights[E.id]){if(!U.on)return"off";const N=["on"];return E.capabilities.includes("brightness")&&N.push(nf(U.brightness)),U.color&&E.capabilities.includes("color")?N.push(`colour ${U.color}`):E.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function u(E,U=o.acs[E.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const c=E=>({id:E.id,name:E.name,room:E.room,type:E.type,abilities:E.capabilities,real:ri(E),...o.lights[E.id],brightness:Math.round(o.lights[E.id].brightness*100)}),f=E=>({id:E.id,name:E.name,room:E.room,real:ri(E),min:E.min,max:E.max,modes:n.acFeatures(E.id).modes,fans:n.acFeatures(E.id).fans,on:o.acs[E.id].on,target:o.acs[E.id].target,mode:o.acs[E.id].mode,fan:o.acs[E.id].fan,roomTemp:o.acs[E.id].roomTemp});function d(){const E=e.lights.filter(z=>o.lights[z.id].on).length,U=e.acs.filter(z=>o.acs[z.id].on).length,N=e.scenes.find(z=>z.id===o.scene),$=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${E} on), ${e.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const z of e.rooms){const oe=e.lights.filter(Te=>Te.room===z.id),ae=e.acs.filter(Te=>Te.room===z.id);if(!oe.length&&!ae.length){$.push("",`${z.name} [${z.id}] — no devices`);continue}$.push("",`${z.name} [${z.id}]`);for(const Te of oe)$.push(`  • ${Te.name} [${Te.id}] — light (${Te.type}; ${a(Te)}): ${l(Te)}`);for(const Te of ae)$.push(`  • ${Te.name} [${Te.id}] — air conditioner (${Te.min}–${Te.max}°C): ${u(Te)}`)}return e.scenes.length&&$.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),$.join(`
`)}function h(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(E=>({id:E.id,name:E.name,lights:e.lights.filter(U=>U.room===E.id).map(c),acs:e.acs.filter(U=>U.room===E.id).map(f)})),scenes:e.scenes.map(E=>({id:E.id,name:E.name}))}}const g=E=>String(E).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(E,U,N){E==null&&Fn(`Say which ${N} to change: ids, room ids, names, or "all".`);const $=Array.isArray(E)?E:[E];$.length||Fn(`The list of ${N} is empty.`);const z=new Set;for(const oe of $){const ae=g(oe);if(ae==="all"||ae==="*"||ae==="everything"){for(const Z of U)z.add(Z);continue}const Te=U.find(Z=>Z.id===oe);if(Te){z.add(Te);continue}const Ce=e.rooms.find(Z=>Z.id===oe||g(Z.name)===ae);if(Ce){const Z=U.filter(ye=>ye.room===Ce.id);Z.length||Fn(`${Ce.name} has no ${N}.`);for(const ye of Z)z.add(ye);continue}const Xe=U.filter(Z=>g(Z.name)===ae||g(`${r.get(Z.room)} ${Z.name}`)===ae);if(Xe.length===1){z.add(Xe[0]);continue}const Y=U.filter(Z=>g(`${r.get(Z.room)} ${Z.name} ${Z.id}`).includes(ae));if((Xe.length>1||Y.length>1)&&Fn(`"${oe}" matches several ${N}: ${(Xe.length>1?Xe:Y).map(Z=>`${Z.name} [${Z.id}]`).join(", ")}. Use an id.`),Y.length===1){z.add(Y[0]);continue}Fn(`No ${N.replace(/s$/,"")} matches "${oe}". Known: ${U.map(Z=>`${Z.name} [${Z.id}]`).join(", ")}.`)}return[...z]}function p(E){const U=g(E);if(Oo[U])return Oo[U];const N=String(E).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(Fn(`Colour "${E}" is not understood. Use #rrggbb or one of ${Object.keys(Oo).join(", ")}.`),null)}function m(E){const U=v(E.lights??E.targets??E.target,e.lights,"lights"),N=[],$=[];for(const z of U){const oe=z.capabilities,ae={};if(E.on!=null&&(ae.on=!!E.on),E.brightness!=null){const Te=Number(E.brightness);Number.isFinite(Te)||Fn('"brightness" is a percentage, 1–100.'),oe.includes("brightness")?(ae.brightness=oa(Te>1||Te===0?Te/100:Te,.05,1),ae.on??=!0):N.push(`${z.name} cannot dim.`)}E.white!=null&&E.color_temperature==null&&(E.color_temperature=ko[g(E.white)]??Fn('"white" is warm, neutral or cool.')),E.color_temperature!=null&&(oe.includes("temp")?(ae.temp=oa(Number(E.color_temperature),2200,6500),ae.color=null,ae.on??=!0):N.push(`${z.name} has no adjustable white.`)),E.color!=null&&(oe.includes("color")?(ae.color=p(E.color),ae.on??=!0):N.push(`${z.name} cannot change colour.`)),E.toggle&&(ae.on=!o.lights[z.id].on),Object.keys(ae).length&&(n.setLight(z.id,ae),$.push(z))}return!$.length&&!N.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:$,notes:N}}function y(E){const U=v(E.acs??E.targets??E.target,e.acs,"air conditioners"),N=[],$=[];for(const z of U){const oe=n.acFeatures(z.id),ae={};if(E.temperature!=null){const Te=Math.round(Number(E.temperature));Number.isFinite(Te)||Fn('"temperature" is in °C.'),(Te<z.min||Te>z.max)&&N.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${oa(Te,z.min,z.max)}.`),ae.target=oa(Te,z.min,z.max)}E.mode!=null&&(oe.modes.includes(E.mode)||Fn(`${z.name} modes: ${oe.modes.join(", ")}.`),ae.mode=E.mode),E.fan!=null&&(oe.fans.includes(E.fan)||Fn(`${z.name} fan speeds: ${oe.fans.join(", ")}.`),ae.fan=E.fan),E.on!=null?ae.on=!!E.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(z.id,ae),$.push(z))}return $.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:$,notes:N}}function R(E){const U=g(E.scene??""),N=e.scenes.find($=>$.id===E.scene||g($.name)===U);return N||Fn(`No scene "${E.scene}". Scenes: ${e.scenes.map($=>`${$.name} [${$.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function M(E,U,N){return[...E.map(z=>N==="light"?`${r.get(z.room)} · ${z.name}: ${l(z)}`:`${r.get(z.room)} · ${z.name}: ${u(z)}`),...U].join(`
`)}function A(E,U){const N=E.map(oe=>oe.name),$=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const oe=E.filter(Xe=>o.lights[Xe.id].on).length,ae=oe===E.length?"On":oe===0?"Off":"Set",Te=o.lights[E[0].id],Ce=E.length===1&&Te.on&&E[0].capabilities.includes("brightness")?` · ${nf(Te.brightness)}`:"";return`${ae}: ${$}${Ce}`}const z=o.acs[E[0].id];return z.on?`${$} → ${z.target}° ${z.mode}`:`Off: ${$}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Ql().map(E=>E.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},b=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:h(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(ko)},color:{type:"string",description:`#rrggbb or ${Object.keys(Oo).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=m(E);return{text:M(U,N,"light")||N.join(`
`),summary:U.length?A(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:mf},fan:{type:"string",enum:gf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:U,notes:N}=y(E);return{text:M(U,N,"ac"),summary:A(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const U=R(E),N=e.lights.filter($=>o.lights[$.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map($=>`${$.name} (${l($)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const E=l2(t),U=(E.furniture||[]).map((N,$)=>({index:$,...N}));return{text:`${sf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Ql().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...E,furniture:U},null,1)}`,data:{plan:{...E,furniture:U},catalogue:Ql()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Bo,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${lc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:au},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:ru},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(E){const{plan:U,changes:N,warnings:$}=u2(t,E.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+($.length?`
Check: ${$.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:E.note||p2(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(E){const U=typeof E.plan=="string"?JSON.parse(E.plan):E.plan;for(const z of U?.furniture||[])delete z.index;const{plan:N,warnings:$}=d2(t,U);return{text:"Saved. The 3D model on the user's screen is updating now."+($.length?`
Check: ${$.join("; ")}.`:""),summary:E.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(E){E.room&&!e.rooms.some(z=>z.id===E.room)&&Fn(`No room "${E.room}".`);const U=await i?.(E.room||null);U||Fn("The 3D view cannot draw right now.");const[N,$]=U.split(",");return{image:{data:$,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${E.room?` of ${r.get(E.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(E,U)=>E.group==="read"||E.group==="control"&&U?.control!==!1||E.group==="edit"&&U?.edit!==!1;function S(E){return b.filter(U=>x(U,E)).map(({name:U,title:N,description:$,inputSchema:z,annotations:oe})=>({name:U,title:N,description:$,inputSchema:z,annotations:oe}))}async function T(E,U,N,$){const z=b.find(oe=>oe.name===E);if(!z)return I(`Unknown tool "${E}". Tools: ${S(N).map(oe=>oe.name).join(", ")}.`,`Unknown tool ${E}`);if(!x(z,N))return I(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const oe=await z.run(U||{});z.group==="control"&&s?.({client:$,summary:oe.summary});const ae=[];oe.image&&ae.push({type:"image",...oe.image}),ae.push({type:"text",text:oe.text});const Te={content:ae,isError:!1,summary:oe.summary,quiet:oe.quiet||!1};return oe.data&&(Te.structuredContent=oe.data),oe.savePlan&&(Te.savePlan=oe.savePlan),oe.undo&&(Te.undo=!0),Te}catch(oe){return!(oe instanceof cu)&&!(oe instanceof Ep)&&!(oe instanceof SyntaxError)&&console.error(oe),I(oe.message,`${z.title} failed: ${oe.message.length>80?`${oe.message.slice(0,78)}…`:oe.message}`)}}function I(E,U){return{content:[{type:"text",text:`Error: ${E}`}],isError:!0,summary:U}}function F(E,U,N,$){const[z,oe,ae,Te]=E,Ce=(Y,Z)=>({text:`${Y}

${O(U)}`,summary:Z,ok:!0}),Xe=(Y,Z=400)=>({text:`Not done: ${Y}

The guide with every link: ${U}`,status:Z,ok:!1,summary:`Link refused: ${Y}`});try{if(z==="state"||!z)return{text:`${d()}

${O(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return Xe("the owner has not allowed controlling devices through this link.",403);let Y;if(z==="light"){const Z={lights:[oe]};if(ae==="on"||ae==="off")Z.on=ae==="on";else if(ae==="toggle")Z.toggle=!0;else if(ae==="brightness")Z.brightness=Number(Te);else if(ko[ae])Z.color_temperature=ko[ae];else if(ae==="kelvin")Z.color_temperature=Number(Te);else if(ae==="color")Z.color=Te;else return Xe(`unknown light action "${ae}".`);return Y=m(Z),s?.({client:$,summary:A(Y.changed,"light")}),Ce(`Done.
${M(Y.changed,Y.notes,"light")}`,A(Y.changed,"light"))}if(z==="ac"){const Z={acs:[oe]};if(ae==="on"||ae==="off")Z.on=ae==="on";else if(ae==="temp")Z.temperature=Number(Te);else if(ae==="mode")Z.mode=Te;else if(ae==="fan")Z.fan=Te;else return Xe(`unknown AC action "${ae}".`);return Y=y(Z),s?.({client:$,summary:A(Y.changed,"ac")}),Ce(`Done.
${M(Y.changed,Y.notes,"ac")}`,A(Y.changed,"ac"))}if(z==="scene"){const Z=R({scene:oe});return s?.({client:$,summary:`Scene · ${Z.name}`}),Ce(`Done. Scene "${Z.name}" is on.`,`Scene · ${Z.name}`)}if(z==="room"||z==="all"){const Z=z==="room"?oe:"all",[ye,Qe]=z==="room"?[ae,Te]:[oe,ae];if(z==="all"&&ye==="off"){n.setAllLights(!1);for(const Ue of e.acs)n.setAC(Ue.id,{on:!1});return s?.({client:$,summary:"Everything off"}),Ce("Done. Every light and air conditioner is off.","Everything off")}if(ye==="lights"&&(Qe==="on"||Qe==="off")){Y=m({lights:[Z],on:Qe==="on"});const Ue=`${Qe==="on"?"On":"Off"}: ${Z==="all"?"all lights":`${r.get(Z)||Z} lights`}`;return s?.({client:$,summary:Ue}),Ce(`Done.
${M(Y.changed,Y.notes,"light")}`,Ue)}if(ye==="acs"&&(Qe==="on"||Qe==="off")){Y=y({acs:[Z],on:Qe==="on"});const Ue=`${Qe==="on"?"On":"Off"}: ${Z==="all"?"all ACs":`${r.get(Z)||Z} ACs`}`;return s?.({client:$,summary:Ue}),Ce(`Done.
${M(Y.changed,Y.notes,"ac")}`,Ue)}}return Xe(`"${E.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof cu||console.error(Y),Xe(Y.message)}}const O=E=>`The home now:
${d()}

All actions: ${E}`;function L(E){const U=[E?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",E?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(E?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function k(E,U){const N=U?.control!==!1,$=U?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${E}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(U).map(oe=>oe.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${E}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${E}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${E}/api/tools\`; OpenAPI: \`${E}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${E}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${E}/do/state`,""),N){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${E}/do/all/lights/on`),z.push(`- All lights off: ${E}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${E}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${E}/do/all/off`);for(const oe of e.scenes)z.push(`- Scene "${oe.name}": ${E}/do/scene/${encodeURIComponent(oe.id)}`);for(const oe of e.rooms){const ae=e.lights.filter(Ce=>Ce.room===oe.id),Te=e.acs.filter(Ce=>Ce.room===oe.id);if(!(!ae.length&&!Te.length)){z.push("",`### ${oe.name}`),ae.length>1&&z.push(`- All ${oe.name} lights: on ${E}/do/room/${oe.id}/lights/on · off ${E}/do/room/${oe.id}/lights/off`);for(const Ce of ae){const Xe=`${E}/do/light/${encodeURIComponent(Ce.id)}`,Y=[`on ${Xe}/on`,`off ${Xe}/off`];if(Ce.capabilities.includes("brightness"))for(const Z of[10,30,50,75,100])Y.push(`${Z}% ${Xe}/brightness/${Z}`);if(Ce.capabilities.includes("temp"))for(const Z of Object.keys(ko))Y.push(`${Z} white ${Xe}/${Z}`);if(Ce.capabilities.includes("color"))for(const Z of Object.keys(Oo))Y.push(`${Z} ${Xe}/color/${Z}`);z.push(`- ${Ce.name} [${l(Ce)}]: ${Y.join(" · ")}`)}for(const Ce of Te){const Xe=`${E}/do/ac/${encodeURIComponent(Ce.id)}`,Y=n.acFeatures(Ce.id),Z=[];for(let ye=Math.max(Ce.min,17);ye<=Math.min(Ce.max,28);ye++)Z.push(`${ye}° ${Xe}/temp/${ye}`);z.push(`- ${Ce.name} [${u(Ce)}]: on ${Xe}/on · off ${Xe}/off`),z.push(`  - temperature (switches it on): ${Z.join(" · ")}`),z.push(`  - mode: ${Y.modes.map(ye=>`${ye} ${Xe}/mode/${ye}`).join(" · ")}`),z.push(`  - fan: ${Y.fans.map(ye=>`${ye} ${Xe}/fan/${ye}`).join(" · ")}`)}}}z.push("")}if($){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${E}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const oe=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${oe}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(sf,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(E){const{op:U,permissions:N,base:$,client:z}=E;switch(U){case"tools":return{tools:S(N)};case"call":return T(E.tool,E.arguments,N,z);case"guide":return{text:k($,N)};case"instructions":return{text:L(N)};case"link":return F(E.path||[],$,N,z);default:return{error:`Unknown request ${U}`}}}}}const p2=n=>n.charAt(0).toUpperCase()+n.slice(1),sf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,m2=720,of=360,rf=480,g2=600;function v2(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(rf,Math.max(of,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=m2&&n>e*.8){const s=Math.min(rf,Math.max(of,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=g2&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const _2=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function x2(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const y2=900;let ec=0,af=0;function M2(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function lf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function cf(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const tc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function b2(){const n=M2();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(lf(n)){cf(n,e),ec=i+y2,tc(t);return}if(i<ec){tc(t);return}e!=="pointermove"&&i-af>1e3&&(af=i,cf(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<ec||lf(n))&&tc(t)},{capture:!0,passive:!1})}}tu();const nc=[62,50],lo=document.getElementById("app");Zn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Zn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function ic(){const n=document.body.appendChild(_("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function S2(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function w2(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Jo(n,e){console.error(e),lo.replaceChildren(_("div.fatal",_("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",_("code",String(e?.message||e)))),String(e?.message||e)}async function E2(){let n,e;try{e=await hu(),n=fu(structuredClone(e))}catch(T){Jo("Could not open this home",T);return}const t=g0(n);$p(n);const i=[...n.lights,...n.acs].some(ri);if(!t.restored&&!i){const T=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];T&&t.applyScene(T.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=r2(lo,n,t,{onFocus:T=>s?.focus(T),onMenu:(T,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")S2("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:F,ok:O}=US();o.setKioskIcon(F),o.toast(O?F?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):w2()}}});try{let T=function(F){if(F.kind==="ac"||F.kind==="group"){o.openSheet({kind:F.kind,id:F.id});return}const O=t.lightCfg.get(F.id);if(O.dumb||O.plate&&!ri(O)){I(F);return}o.openSheet({kind:"light",id:F.id})},I=function(F){if(F)if(F.kind==="light"){const O=t.lightCfg.get(F.id);if(O.dumb){const L=O.poweredBy&&t.lightCfg.get(O.poweredBy);L&&s.highlight(L.id),o.toast(L?`${O.name} is powered by ${L.name}${ri(L)?"":" (a plain switch)"}`:`${O.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(O.plate&&!ri(O)){s.highlight(O.id,2);const L=n.lights.filter(k=>k.poweredBy===O.id).map(k=>k.name);o.toast(`${O.name} is a plain switch${L.length?` for ${L.join(", ")}`:""}`);for(const k of n.lights)k.poweredBy===O.id&&s.highlight(k.id,2);return}o.confirmPower(O,!t.state.lights[F.id].on,()=>{t.toggleLight(F.id);for(const L of n.lights)L.poweredBy===F.id&&s.highlight(L.id,2)})}else F.kind==="ac"?o.openSheet(F):F.kind==="room"&&o.selectRoom(F.id)};s=hp(o.canvas,n,t,{level:T2(n),onLevel(F){o.levelShown(F);try{localStorage.setItem(Ap(n),F)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onPick:F=>I(F),onAmbiguous:(F,O,L)=>o.choose(F,O,k=>L==="hold"?T(k):I(k),{onHover:k=>{k?.kind==="light"&&s.highlight(k.id,1.2)}}),onHold:F=>T(F)})}catch(T){Jo("3D view failed to start",T);return}o.attach(s),NS(),Qp(n,(T,I)=>s.setPresence(T,I));let r=new Map;Dy(n,{sources(T){o.setTimerSources(T);const I=new Map;for(const[F,O]of T)I.set(O.entity,[...I.get(O.entity)||[],F]);r=new Map;for(const F of I.values()){const O=F.filter(L=>!n.lights.find(k=>k.id===L)?.plate);for(const L of O.length?O:F)r.set(L,!0)}},tick(T){o.setTimers(T),s.setTimers(new Map([...T].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[T,I]=a.split(",").map(Number);s.setSun({azimuth:T,elevation:I})}else jp(T=>s.setSun(T));const l=Zp(n).map((T,I)=>({...T,color:Ca[I%Ca.length]}));l.length&&(s.setGroups(l),o.setGroups(l,{toggle:(T,I)=>Jp(T.id,I).catch(F=>o.toast(`${T.name}: ${F.message||F}`)),show:(T,I)=>s.showGroup(T.id,I)}));const u=document.documentElement,[c,f,d,h]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(h?{x:c,y:f,width:d,height:h}:null),v=null,p=innerWidth>=600;function m(){if(!Zn)return;const T=v2(innerWidth,innerHeight,g,cp()),I=innerWidth>=600;if(v&&I&&!p&&s.intro(),p=I,_2(v,T))return;const F=v&&v.kind!==T.kind;v=T,u.classList.toggle("split",T.kind==="split"),u.classList.toggle("table",T.kind==="table");for(const[O,L]of[["--split-start",T.start],["--split-end",T.end]])L==null?u.style.removeProperty(O):u.style.setProperty(O,`${Math.round(L)}px`);F&&(o.relayout(),A())}ai.setFold=T=>{g=T||null,m()},window.addEventListener("house3d:layout",m),window.addEventListener("resize",m),m();const y=n.levels.length>1?44:0,R=n.hideRoomList===!0;u.classList.toggle("no-list",R);const M=n.scenesDock;u.dataset.dock=M;function A(){const T=Zn?50+ic():nc[0],I=innerWidth<600;R&&I?s.setInsets(ic()+104,y+86):R&&M==="top"?s.setInsets(T+84,y):R&&M==="bottomRight"?s.setInsets(T,y+90):R?s.setInsets(T,y,M==="rail"?84:112):Zn?s.setInsets(50+ic(),(v?.kind==="stack"?36:0)+y):s.setInsets(nc[0],nc[1]+y)}A(),new ResizeObserver(()=>Zn?A():s.resize()).observe(o.canvas);const P=()=>{s.setRunning(!0),s.intro()},B=()=>{s.setRunning(!1)};if(ai.shown=P,ai.hidden=()=>{B(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ai.setNotch=T=>o.setNotch(T),Zn){let T=null;window.addEventListener("pointerdown",I=>{const F=v?.kind==="split"?v.end:0;T=I.clientX>=F&&I.clientX-F<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const F=T&&I.clientX-T.x>56&&Math.abs(I.clientY-T.y)<80;T=null,F&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{T=null},!0)}ai.applyRemote=T=>t.applyRemote(T),t.onSettled=qp,Yp(T=>t.applyRemote(T)),ai.adopt=T=>t.adopt(T),ai.share=()=>t.share(),ai.widget=T=>{t.source="Widget";try{for(const I of[].concat(T))x2(t,n,I)}finally{t.source=null}},ai.openDevice=T=>{t.acCfg.has(T)?o.openSheet({kind:"ac",id:T}):t.lightCfg.has(T)?o.openSheet({kind:"light",id:T}):n.rooms.some(I=>I.id===T)&&(o.closeSheet(),o.selectRoom(T))};const b=f2({store:t,config:n,raw:e,render:T=>A2(n,t,T),onAction:({client:T,summary:I})=>{I&&o.toast(I,T||"AI")}});ai.agent=async T=>{t.source=T.client||"AI";try{return JSON.stringify(await b.handle(T))}finally{t.source=null}},ai.agentLive=T=>o.setAgentLive(!!T),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ai.openAtLogin=T=>{},t.onDeviceError=(T,I)=>{const F=t.lightCfg.get(T)?.name||t.acCfg.get(T)?.name||T;o.toast(`${F}: ${I}`)};const x=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?B():x());for(const T of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(T,x,{passive:!0});const S=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(S)?o.openSheet({kind:"ac",id:S}):t.lightCfg.has(S)&&o.openSheet({kind:"light",id:S}),P(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const Ap=n=>`house.level:${n.name}`;function T2(n){try{return localStorage.getItem(Ap(n))}catch{return null}}async function A2(n,e,t){const i=_("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=_("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=hp(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}b2();const ra=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";ra==="editor"?(document.documentElement.classList.add("mode-editor"),mr(()=>import("./editor-BRQgUTTn.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(lo)).catch(n=>Jo("Editor failed to start",n))):ra==="scan"?(document.documentElement.classList.add("mode-scan"),mr(()=>import("./scan-BnW0R6L5.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(lo)).catch(n=>Jo("Scan page failed to start",n))):ra==="agent"?mr(()=>import("./console-D-OgeTet.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(lo)).catch(n=>Jo("AI Access failed to start",n)):ra==="island"?(document.documentElement.classList.add("mode-island"),mr(()=>import("./island-CF2rD0LN.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(lo)).catch(n=>console.error(n))):E2();export{g0 as A,ma as B,et as C,Aa as F,R2 as L,$n as M,Ts as Q,nd as R,P2 as S,n0 as W,h0 as a,D2 as b,pf as c,hu as d,du as e,Zn as f,ln as g,_ as h,Re as i,ri as j,hp as k,u0 as l,Ey as m,fu as n,s0 as o,Xn as p,ai as q,o0 as r,c0 as s,I2 as t,U2 as u,fM as v,pM as w,Bo as x,lc as y,L2 as z};

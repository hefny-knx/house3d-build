const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-wmfeP7h_.js","./editor-j_BiE2LQ.css","./scan-Cf8svmrz.js","./scan-DrPONqNR.css","./console-DxkGLzI3.js","./console-keppEKOa.css","./island-C_B_u8hn.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Yf="modulepreload",Kf=function(n,e){return new URL(n,e).href},bh={},eo=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");s=o(t.map(l=>{if(l=Kf(l,i),l in bh)return;bh[l]=!0;const d=l.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===l&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Yf,d||(g.as="script"),g.crossOrigin="",g.href=l,h&&g.setAttribute("nonce",h),document.head.appendChild(g),d)return new Promise((_,p)=>{g.addEventListener("load",_),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Oc="homeassistant";function Dn(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Vo=(n,e,t)=>Math.min(t,Math.max(e,n)),Zf=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Vo(i,0,255)).toString(16).padStart(2,"0")).join(""),Jf=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},da=n=>!n||n.state==="unavailable"||n.state==="unknown";function Id(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(e[t]=s)}return e}const jf=["auto","low","medium","high","turbo"],Qf={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Ud(n=[]){const e={};for(const[t,i]of Object.entries(Qf)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(e[t]=s)}return e}function ep(n){if(da(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Vo(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Vo(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Vo(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Zf(...e.rgb_color)),t}function tp(n){if(da(n))return null;const e=n.attributes||{},t=Id(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,l])=>l===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const r=Ud(e.fan_modes),o=Object.entries(r).find(([,l])=>l===e.fan_mode)?.[0];o&&(i.fan=o);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const c=e.preset_modes||[];c.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),c.includes("eco")&&(i.eco=e.preset_mode==="eco");const h={modes:["cool","heat","dry","fan","auto"].filter(l=>t[l]),fans:jf.filter(l=>r[l]),swing:a.includes("off")&&a.length>1,sleep:c.includes("sleep"),eco:c.includes("eco")};return{ac:i,features:h}}function np(n){if(da(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const wh="script.light_soft_fade",ip=.6;function sp([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,r=i-s,[o,a,c]=[n/255,e/255,t/255];let h=0;return r>0&&(h=i===o?(60*(a-c)/r+360)%360:i===a?60*(c-o)/r+120:60*(o-a)/r+240),[Math.round(h*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function rp(n,e,t,i){const s=e?.attributes||{},r={};if(t)r.hs=sp(t);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function op(n,e,t,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(u,f={},g=r)=>[g,u,{...o,...f}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(r==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(r==="light"){if(e.on===!1)return[a("turn_off")];const u={};Number.isFinite(e.brightness)&&(u.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(u.color_temp_kelvin=Math.round(e.temp));const f=Jf(e.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&e.on!==!0)return[];const g=Object.keys(u).length&&s?.[wh]?rp(e,i,f,t):null;return g?[["script","turn_on",{entity_id:wh,variables:{lights:n,to:g,seconds:ip}}]]:[a("turn_on",u)]}if(r!=="climate")return[];const c=i?.attributes||{},h=Id(c.hvac_modes),l=Ud(c.fan_modes),d=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const u=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",g=e.mode||(u?f:t?.mode)||f,_=h[g]||Object.values(h)[0];_&&d.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(e.target)&&d.push(a("set_temperature",{temperature:e.target})),e.fan&&l[e.fan]&&d.push(a("set_fan_mode",{fan_mode:l[e.fan]})),e.swing&&d.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof e[u]=="boolean"&&d.push(a("set_preset_mode",{preset_mode:e[u]?u:"none"}));return d}const Lr=new Map;function ap(n){Lr.clear();const e=t=>t?.service===Oc&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Lr.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Lr.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function lp({id:n,patch:e,state:t}){const i=Lr.get(n),s=Dn();if(!i?.entity||!s)return;const r=op(i.entity,e,t,s.states[i.entity],s.states);for(const[o,a,c]of r){const{entity_id:h,...l}=c;await s.callService(o,a,l,{entity_id:h})}}const Nd=new Set,cp=n=>{Nd.add(n)};function hp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const o=Dn();if(!o)return;const a={lights:{},acs:{},features:{}};let c=!1;for(const[h,l]of Lr){const d=l.entity?o.states[l.entity]:null,u=l.sensor?o.states[l.sensor]:null,f=t.get(h);if(Nd.delete(h)||i||!f||f.s!==d||f.t!==u)if(t.set(h,{s:d,t:u}),l.kind==="light"){const p=ep(d);p&&(a.lights[h]=p,c=!0)}else{const p=d?tp(d):null,m=p?{...p.ac}:{},y=np(u);y!=null&&(m.roomTemp=y),Object.keys(m).length&&(a.acs[h]=m,c=!0),p&&(a.features[h]=p.features)}}i=!1,c&&n(a)};s();const r=setInterval(s,e);return()=>clearInterval(r)}function up(){const n=Dn();if(!n)return[];const e=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},t=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},c={service:Oc,id:i,name:a.friendly_name||i,room:e(i),online:!da(s)};if(o==="light"){const h=a.supported_color_modes||[],l=[];h.some(d=>d!=="onoff")&&l.push("brightness"),h.includes("color_temp")&&l.push("temp"),h.some(d=>["hs","xy","rgb","rgbw","rgbww"].includes(d))&&l.push("color"),t.push({...c,kind:"light",capabilities:l,detail:`light · ${h.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(o))t.push({...c,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`});else if(o==="cover"){const h=a.supported_features&4?["brightness"]:[];t.push({...c,kind:"light",capabilities:h,detail:`cover · ${a.device_class||"cover"}${h.length?" · position":""}`})}else o==="media_player"?t.push({...c,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?t.push({...c,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...c,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Dl="house3d-data";async function Fd(){const n=Dn();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Dl}))?.house3d_plan||null}catch{return null}}async function Il(n){const e=Dn();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:Dl}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:Dl,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function dp(n){const e=Dn();if(!e)return[];const t=new Map;for(const r of n.lights)r.link?.service===Oc&&r.link.id&&t.set(r.link.id,[...t.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=e.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(c=>i(c,o)):[r]},s=[];for(const[r,o]of Object.entries(e.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(c=>t.get(c)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function fp(n,e){const t=Dn();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function pp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const r=Dn()?.states?.["sun.sun"];!r||r===t||(t=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const an=n=>Dn()?.states?.[n]||null;function Eh(n){const e=Dn();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function to(n,e,t={}){const i=Dn();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function qi(n,e,t={},i=null){const s=Dn();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function mp(n,e,{interval:t=500}={}){const i=n.lights.filter(c=>c.type==="presence"&&(c.presence||c.inBed));if(!i.length)return()=>{};const s=new Map,r=c=>c?.state==="on",o=()=>{const c=Dn()?.states;if(c)for(const h of i){const l=c[h.distance];let d=l?Number(l.state):NaN;const u=l?.attributes?.unit_of_measurement;u==="cm"?d/=100:u==="mm"?d/=1e3:u==="ft"&&(d*=.3048);const f={present:r(c[h.presence]),moving:r(c[h.moving]),distance:Number.isFinite(d)?Math.round(d*20)/20:null,inBed:r(c[h.inBed])},g=JSON.stringify(f);s.get(h.id)!==g&&(s.set(h.id,g),e(h.id,f))}};o();const a=setInterval(o,t);return()=>clearInterval(a)}const Ul=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],gp=["switch","outlet"],_p=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],Cb=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],vp=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],xp=["curtain","shutter"],Mp=n=>_p.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),yp=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Th=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],Sp={switch:1.2,outlet:.3},no={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},bp={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},wp={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Ah={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Ep([n,e],t=[],i=null){let s=null;for(const r of t){if(!(r.type in no)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??wp[r.type])+.04,a=bp[r.type]+.04,c=(r.rot||0)*Math.PI/180,h=n-r.pos[0],l=e-r.pos[1],d=h*Math.cos(c)-l*Math.sin(c),u=h*Math.sin(c)+l*Math.cos(c);if(Math.abs(d)>o/2||Math.abs(u)>a/2)continue;const f=typeof no[r.type]=="function"?no[r.type](r):no[r.type];(!s||f>s.top)&&(s={type:r.type,top:f})}return s}function Ch([n,e],t,i=[]){const s=(c,h)=>t.some(l=>c>l.x&&c<l.x+l.w&&h>l.z&&h<l.z+l.d),r=(c,h)=>i.some(l=>(l.type==="open"||l.type==="door")&&c>=Math.min(l.from[0],l.to[0])-.01&&c<=Math.max(l.from[0],l.to[0])+.01&&h>=Math.min(l.from[1],l.to[1])-.01&&h<=Math.max(l.from[1],l.to[1])+.01);let o=null;const a=.05;for(const c of t){const h=[[c.x,c.x+c.w,c.z,"x",[0,-1],0],[c.x,c.x+c.w,c.z+c.d,"x",[0,1],180],[c.z,c.z+c.d,c.x,"z",[-1,0],90],[c.z,c.z+c.d,c.x+c.w,"z",[1,0],-90]];for(const[l,d,u,f,[g,_],p]of h)for(let m=l+.1;m<=d-.1+1e-6;m+=a){const[y,N]=f==="x"?[m,u]:[u,m];if(s(y+g*.06,N+_*.06)||r(y,N))continue;const E=Math.hypot(n-y,e-N);(!o||E<o.d)&&(o={d:E,pos:[Math.round(y*1e3)/1e3,Math.round(N*1e3)/1e3],rot:p})}}return o}const Rh=["north","south","east","west"];class Nl extends Error{}const Fl=Ul,kr=["tuya","link","sensor"];function Tp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ii=n=>!!Tp(n),Rb={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Ar=["oak","walnut","tile","stone","paving","grass"],Qo=.3;function Bc(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function kc(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Fd();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Nl(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Nl(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function Pb(){return zc(await kc())}function fn(n,e){if(!n)throw new Nl(e)}const io=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function zc(n){fn(n&&typeof n=="object","Plan must be a JSON object"),fn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(v,M)=>{fn(typeof v=="string"&&v,`${M} is missing an "id"`),fn(!e.has(v),`Duplicate id "${v}"`),e.add(v)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Bc(n).map(v=>{fn(!s.has(v.id),`Duplicate floor id "${v.id}"`),s.add(v.id);const M=Number.isFinite(v.wallHeight)&&v.wallHeight>0?v.wallHeight:i,T={id:v.id,name:v.name||v.id,wallHeight:M,elevation:r};return r+=M+Qo,T}),a=o[0].id,c=(v,M)=>v.level==null?a:(fn(s.has(v.level),`${M} is on unknown floor "${v.level}"`),v.level),h=[],l=n.rooms.map(v=>{t(v.id,"A room"),fn(Array.isArray(v.rect)&&v.rect.length===4&&v.rect.every(Number.isFinite),`Room "${v.id}" needs "rect": [x, z, width, depth]`);const[M,T,D,I]=v.rect;return fn(D>0&&I>0,`Room "${v.id}" has an empty rect`),{id:v.id,partOf:v.partOf||null,name:v.name||v.id,x:M,z:T,w:D,d:I,floor:v.floor||"oak",level:c(v,`Room "${v.id}"`),hidden:v.hidden===!0,active:v.active!==!1,showHuman:v.showHuman!==!1,outdoor:v.outdoor===!0}}),d=new Map(l.filter(v=>!v.partOf).map(v=>[v.id,v]));for(const v of l){const M=v.partOf?d.get(v.partOf):v;fn(M,`Room "${v.id}" is part of unknown room "${v.partOf}"`),h.push({id:M.id,part:v.id,name:M.name,x:v.x,z:v.z,w:v.w,d:v.d,floor:v.partOf?M.floor:v.floor,level:M.level,active:M.active,outdoor:M.outdoor})}const u=[...d.values()].map(v=>{const M=h.filter(C=>C.id===v.id),T=Math.min(...M.map(C=>C.x)),D=Math.min(...M.map(C=>C.z)),I=Math.max(...M.map(C=>C.x+C.w)),U=Math.max(...M.map(C=>C.z+C.d));return{id:v.id,name:v.name,x:T,z:D,w:I-T,d:U-D,floor:v.floor,level:v.level,hidden:v.hidden,active:v.active,showHuman:v.showHuman}}),f=new Set(u.map(v=>v.id)),g=new Map(l.map(v=>[v.id,v.partOf||v.id])),_=new Map(u.map(v=>[v.id,v.level])),p=(n.openings||[]).map((v,M)=>(fn(io(v.from)&&io(v.to),`Opening #${M+1} needs "from" and "to" points`),fn(v.from[0]===v.to[0]||v.from[1]===v.to[1],`Opening #${M+1} must be axis-aligned`),{type:v.type||"door",from:v.from,to:v.to,sill:v.sill??.85,head:v.head??2.1,level:c(v,`Opening #${M+1}`)})),m=(n.lights||[]).map(v=>{const M={...v,room:g.get(v.room)??v.room};return t(M.id,"A light"),fn(f.has(M.room),`Light "${M.id}" refers to unknown room "${M.room}"`),fn(Ul.includes(M.type),`Light "${M.id}" has unknown type "${M.type}" (use ${Ul.join(", ")})`),fn(io(M.pos),`Light "${M.id}" needs "pos": [x, z]`),{...M,name:M.name||M.id,rot:M.rot||0,capabilities:M.capabilities||[],level:_.get(M.room),...N(M)}}),y=new Set(m.map(v=>v.id));for(const v of m)fn(!v.poweredBy||y.has(v.poweredBy),`"${v.id}" is powered by unknown "${v.poweredBy}"`),fn(v.poweredBy!==v.id,`"${v.id}" cannot power itself`);function N(v){const M=gp.includes(v.type),T=!!(v.link?.id||v.tuya?.deviceId),D=xp.includes(v.type),I={plate:M,dumb:!M&&!D&&!T&&(!!v.poweredBy||Th.includes(v.type)),device:Th.includes(v.type),poweredBy:v.poweredBy||null};if(M){I.capabilities=[];const U=Ch(v.pos,h.filter(C=>C.id===v.room),p);U&&U.d<.6&&(I.pos=U.pos,I.rot=U.rot),I.y=v.y??Sp[v.type]}if(vp.includes(v.type)){const U=Ch(v.pos,h.filter(C=>C.id===v.room),p);U&&U.d<.6&&(I.pos=U.pos,I.rot=U.rot)}if((I.dumb||I.device)&&!D&&(I.capabilities=[]),D&&(I.cover=!0),v.type==="tv"&&(I.color=v.color||"#7fb0ff"),v.type==="washer"&&(I.color=v.color||"#9cc8ff"),v.type==="dryer"&&(I.color=v.color||"#ffb27a"),v.type==="bike"&&(I.color=v.color||"#5dff9a"),(v.type==="car"||v.type==="evCharger")&&(I.color=v.color||"#4dff9a"),Ah[v.type]&&v.ySnap!==!1){const U=Ep(v.pos,n.furniture||[],v.level);U&&(I.surface=U,I.y=Math.round((U.top+Ah[v.type](v))*1e3)/1e3)}return I}const E=(n.acs||[]).map(v=>{const M={...v,room:g.get(v.room)??v.room};t(M.id,"An AC"),fn(f.has(M.room),`AC "${M.id}" refers to unknown room "${M.room}"`),fn(io(M.pos),`AC "${M.id}" needs "pos": [x, z]`),fn(Rh.includes(M.wall),`AC "${M.id}" needs "wall": one of ${Rh.join(", ")}`);const T=["thermostat","cassette","ducted","floor"].includes(M.type)?M.type:"ac",D=n.wallHeight??2.6,I={thermostat:1.5,cassette:D,ducted:D,floor:0,ac:2.2}[T];return{...M,name:M.name||M.id,type:T,y:M.y??I,min:M.min??16,max:M.max??30,level:_.get(M.room)}}),A=(n.scenes||[]).map(v=>(fn(typeof v.id=="string"&&v.id,'A scene is missing an "id"'),{id:v.id,name:v.name||v.id,icon:v.icon||"sun",lights:v.lights||{},acs:v.acs||{},toggle:v.toggle===!0,routine:v.routine||null})),R=(n.furniture||[]).map((v,M)=>{const T=c(v,`Furniture #${M+1}`),D=o.find(I=>I.id===T).wallHeight;return v.type==="stairs"&&v.height==null?{...v,level:T,height:D+Qo}:{...v,level:T}}),O=v=>({minX:Math.min(...v.map(M=>M.x)),minZ:Math.min(...v.map(M=>M.z)),maxX:Math.max(...v.map(M=>M.x+M.w)),maxZ:Math.max(...v.map(M=>M.z+M.d))}),x=O(u);for(const v of o){const M=u.filter(T=>T.level===v.id);v.bounds=M.length?O(M):x}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:u,roomParts:h,openings:p,furniture:R,lights:m,acs:E,scenes:A,bounds:x}}const Lb=!1,Ph=new URLSearchParams(location.search),Ap=Ph.get("platform")||(Ph.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),qn=Ap==="ios",Od=()=>!!Dn();function Db(){}function Ib(){}const si=window.house=window.house||{};async function Cp(n,e={}){if(n==="command")return lp(e);if(n==="services.info")return{homeassistant:{connected:Od(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:up(),errors:{}};if(n==="savePlan")return await Il(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Lh="house-control:state:v1",Bd=["cool","heat","dry","fan","auto"],kd=["auto","low","medium","high","turbo"],Rp=["swing","l1","l2","l3","l4","l5","off"],Ra=(n,e,t)=>Math.min(t,Math.max(e,n));function Pp(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const zd=n=>!n.plate&&!n.dumb&&!n.device,Pa=n=>zd(n)&&!n.critical;function Lp(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function Dp(n){const e=new Set,t=new Map(n.lights.map(C=>[C.id,C])),i=new Map(n.acs.map(C=>[C.id,C])),s={lights:{},acs:{},scene:null};for(const C of n.lights)s.lights[C.id]=Pp(C);for(const C of n.acs)s.acs[C.id]=Lp(C,n.outdoorTemp);const r={};let o=!1;try{const C=JSON.parse(localStorage.getItem(Lh)||"null");if(C&&C.home===n.name){for(const[F,b]of Object.entries(C.lights||{}))s.lights[F]&&Object.assign(s.lights[F],b);for(const[F,b]of Object.entries(C.acs||{}))s.acs[F]&&Object.assign(s.acs[F],b);for(const[F,b]of Object.entries(C.features||{}))s.acs[F]&&(r[F]=b);s.scene=C.scene||null,o=!0}}catch{}for(const C of n.lights)Mp(C)&&Object.assign(s.lights[C.id],yp(C));let a=0;function c(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Lh,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const h=n.lights.filter(C=>C.dumb&&C.poweredBy);function l(){for(const C of h)s.lights[C.id].on=!!s.lights[C.poweredBy]?.on}function d(C){l();for(const F of e)F(C);C.type!=="tick"&&(c(),I(),C.adopted||(s.lights,s.acs,s.scene,C.source??U.source,void 0))}const u={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,p=C=>typeof C=="string"&&/^#[0-9a-f]{6}$/i.test(C)?[1,3,5].map(F=>parseInt(C.slice(F,F+2),16)):null,m=(C,F,b)=>{if(C===F)return!0;if(typeof C=="number"&&typeof F=="number")return Math.abs(C-F)<(b==="temp"?60:b==="target"?.5:.015);const B=p(C),k=p(F);return!!(B&&k&&B.every((V,z)=>Math.abs(V-k[z])<=8))};function y(C,F){const b=_.get(C)||{want:{},timer:0};Object.assign(b.want,F),clearTimeout(b.timer),b.timer=0,_.set(C,b)}function N(C,F){const b=_.get(F);b&&(clearTimeout(b.timer),b.timer=setTimeout(()=>{_.get(F)===b&&_.delete(F),U.onSettled?.(F)},g[C]))}function E(C,F){const b=_.get(C);if(!b)return F;const B={};for(const[k,V]of Object.entries(F))k in b.want?m(V,b.want[k],k)&&(delete b.want[k],B[k]=V):B[k]=V;return B}function A(C,F,b){if(!Od())return Promise.resolve();const B=C==="light"?s.lights[F]:s.acs[F],k=Cp("command",{id:F,patch:b,state:{...B}});return Promise.race([k,new Promise(V=>setTimeout(V,2e4))])}function R(C,F,b,B){const k=f.get(F);if(k){k.pending={...k.pending,...b},k.before={...B,...k.before};return}const V={pending:null,before:null};f.set(F,V),O(C,F,b,B,V)}function O(C,F,b,B,k){const V=performance.now();A(C,F,b).catch(z=>x(C,F,b,B,k,z)).then(()=>setTimeout(()=>{if(!k.pending){f.delete(F),N(C,F);return}const[z,oe]=[k.pending,k.before];k.pending=k.before=null,O(C,F,z,oe,k)},Math.max(0,u[C]-(performance.now()-V))))}function x(C,F,b,B,k,V){const z=C==="light"?s.lights[F]:s.acs[F];let oe=!1;for(const ae of V.detail?.failed||Object.keys(b))if(ae in b){if(k.pending&&ae in k.pending){k.before[ae]=B[ae];continue}z[ae]===b[ae]&&(z[ae]=B[ae],oe=!0)}oe&&d({type:C,id:F,reverted:!0}),U.onDeviceError?.(F,V.message)}function v(C,F){const b=t.get(C).capabilities,B={};return"on"in F&&(B.on=!!F.on),"brightness"in F&&b.includes("brightness")&&(B.brightness=Ra(F.brightness,.05,1)),"temp"in F&&b.includes("temp")&&(B.temp=Ra(F.temp,2200,6500),B.color=null),"color"in F&&b.includes("color")&&(B.color=F.color),B}function M(C,F,{remote:b=!1}={}){const B=s.lights[C];if(!B)return!1;const k=v(C,F),V=Object.fromEntries(Object.entries(k).filter(([oe,ae])=>B[oe]!==ae));if(!b&&t.get(C).tuya?.sceneSwitch&&"on"in k&&(V.on=k.on),!Object.keys(V).length)return!1;const z=Object.fromEntries(Object.keys(V).map(oe=>[oe,B[oe]]));return Object.assign(B,k),b||(y(C,V),R("light",C,V,z)),!0}function T(C,F,{remote:b=!1}={}){const B=s.acs[C],k=i.get(C);if(!B)return!1;const V={...F};"target"in V&&(V.target=Ra(Math.round(V.target),k.min,k.max)),!b&&V.on===!0&&!B.on&&(V.idle=!1);const z=Object.fromEntries(Object.entries(V).filter(([We,q])=>B[We]!==q));if(!Object.keys(z).length)return!1;const oe=Object.fromEntries(Object.keys(z).map(We=>[We,B[We]]));Object.assign(B,V);const{roomTemp:ae,idle:Le,...Fe}=z;return!b&&Object.keys(Fe).length&&(y(C,Fe),R("ac",C,Fe,oe)),!0}function D(C,F="lights"){const b=C[F]||{},B=Object.keys(F==="lights"?s.lights:s.acs),k=V=>F==="lights"?Pa(t.get(V))?b["*"]?.on:void 0:i.get(V)?.critical?void 0:b["*"]?.on;return B.filter(V=>(b[V]?.on??k(V))===!0)}function I(){const C=Object.entries(s.lights).filter(([b])=>zd(t.get(b))).map(([,b])=>b),F=Object.entries(s.acs).filter(([,b])=>b.on);return{lightsOn:C.filter(b=>b.on).length,lightsTotal:C.length,acOn:F.length,acTarget:F.length?F[0][1].target:null,acMode:F.length?F[0][1].mode:null}}const U={state:s,config:n,restored:o,lightCfg:t,acCfg:i,summary:I,onDeviceError:null,source:null,acFeatures(C){return r[C]||{modes:Bd,fans:kd,sleep:!0,eco:!0,swing:!0}},on(C){return e.add(C),()=>e.delete(C)},setLight(C,F){const b=t.get(C);if(b?.dumb){b.poweredBy&&"on"in F&&U.setLight(b.poweredBy,{on:F.on});return}M(C,F)&&(s.scene=null,d({type:"light",id:C}))},toggleLight(C){U.setLight(C,{on:!s.lights[C].on})},setAllLights(C){let F=!1;for(const b of Object.keys(s.lights))Pa(t.get(b))&&(F=M(b,{on:C})||F);F&&(s.scene=null,d({type:"bulk"}))},setAC(C,F){T(C,F)&&d({type:"ac",id:C})},sceneActive(C){const F=n.scenes.find(b=>b.id===C);return F?.toggle?D(F).some(b=>s.lights[b]?.on):s.scene===C},applyScene(C){const F=n.scenes.find(b=>b.id===C);if(F){if(F.toggle&&U.sceneActive(C)){for(const b of D(F))M(b,{on:!1});for(const b of D(F,"acs"))T(b,{on:!1});s.scene===C&&(s.scene=null),d({type:"bulk"});return}for(const b of Object.keys(s.lights)){if(t.get(b).dumb)continue;const B={...Pa(t.get(b))?F.lights["*"]||{}:{},...F.lights[b]||{}};!("color"in B)&&"temp"in B&&(B.color=null),M(b,B)}for(const b of Object.keys(s.acs)){const B={...i.get(b).critical?{}:F.acs["*"]||{},...F.acs[b]||{}};Object.keys(B).length&&T(b,B)}s.scene=C,d({type:"bulk",scene:C})}},share(){s.lights,s.acs,s.scene},adopt(C){let F=!1;for(const[B,k]of Object.entries(C.lights||{}))F=M(B,k,{remote:!0})||F;for(const[B,k]of Object.entries(C.acs||{}))F=T(B,k,{remote:!0})||F;const b=C.scene??null;b!==s.scene&&(s.scene=b,F=!0),F&&d({type:"bulk",remote:!0,adopted:!0,source:C.source||null})},applyRemote(C){let F=!1;for(const[b,B]of Object.entries(C.lights||{}))F=M(b,E(b,B),{remote:!0})||F;for(const[b,B]of Object.entries(C.acs||{}))F=T(b,E(b,B),{remote:!0})||F;for(const[b,B]of Object.entries(C.features||{}))!s.acs[b]||JSON.stringify(r[b])===JSON.stringify(B)||(r[b]=B,F=!0);F&&d({type:"bulk",remote:!0})}};return setInterval(()=>{let C=!1;for(const[F,b]of Object.entries(s.acs)){const B=i.get(F);if(B.tuya?.sensorId||B.sensor?.id||B.link?.id)continue;const k=Math.min(n.outdoorTemp-2,27),V=b.on&&b.mode!=="fan"?b.target:k,z=b.on?.2:.1,oe=Math.abs(V-b.roomTemp)<=z?V:b.roomTemp+Math.sign(V-b.roomTemp)*z;oe!==b.roomTemp&&(b.roomTemp=Math.round(oe*10)/10,C=!0)}if(C){for(const F of e)F({type:"tick"});c()}},3e3),U}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hc="186",Ip=0,Dh=1,Up=2,Dr=1,Np=2,Cr=3,vs=0,Jn=1,ai=2,Pi=0,Ir=1,ea=2,Ih=3,Uh=4,Fp=5,Ys=100,Op=101,Bp=102,kp=103,zp=104,Hp=200,Gp=201,Vp=202,Wp=203,Hd=204,Gd=205,$p=206,Xp=207,qp=208,Yp=209,Kp=210,Zp=211,Jp=212,jp=213,Qp=214,Ol=0,Bl=1,kl=2,zr=3,zl=4,Hl=5,Gl=6,Vl=7,Vd=0,e0=1,t0=2,Li=0,Gc=1,Vc=2,Wc=3,fa=4,$c=5,Xc=6,qc=7,Wd=300,xs=301,er=302,La=303,Da=304,pa=306,ta=1e3,Hi=1001,Wl=1002,Rn=1003,n0=1004,so=1005,_n=1006,Ia=1007,ps=1008,ni=1009,$d=1010,Xd=1011,Hr=1012,Yc=1013,Di=1014,Ai=1015,On=1016,Kc=1017,Zc=1018,Gr=1020,qd=35902,Yd=35899,Kd=1021,Zd=1022,gi=1023,Wi=1026,ms=1027,Jd=1028,Jc=1029,Ms=1030,jc=1031,Qc=1033,Wo=33776,$o=33777,Xo=33778,qo=33779,$l=35840,Xl=35841,ql=35842,Yl=35843,Kl=36196,Zl=37492,Jl=37496,jl=37488,Ql=37489,na=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,_c=36495,vc=36283,xc=36284,ia=36285,Mc=36286,i0=3200,yc=0,s0=1,ts="",gn="srgb",sa="srgb-linear",ra="linear",$t="srgb",Ua=7680,r0=519,o0=512,a0=513,l0=514,eh=515,c0=516,h0=517,th=518,u0=519,jd=35044,Nh=35048,Fh="300 es",Ci=2e3,Vr=2001;function d0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f0(){const n=oa("canvas");return n.style.display="block",n}const Oh={};function aa(...n){const e="THREE."+n.shift();console.log(e,...n)}function Qd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=Qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ot(...n){n=Qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function js(...n){const e=n.join(" ");e in Oh||(Oh[e]=!0,_t(...n))}function p0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const m0={[Ol]:Bl,[kl]:Gl,[zl]:Vl,[zr]:Hl,[Bl]:Ol,[Gl]:kl,[Vl]:zl,[Hl]:zr};class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bh=1234567;const Ur=Math.PI/180,tr=180/Math.PI;function Gi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function nh(n,e){return(n%e+e)%e}function g0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _0(n,e,t){return n!==e?(t-n)/(e-n):0}function Nr(n,e,t){return(1-t)*n+t*e}function v0(n,e,t,i){return Nr(n,e,1-Math.exp(-t*i))}function x0(n,e=1){return e-Math.abs(nh(n,e*2)-e)}function M0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function S0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function b0(n,e){return n+Math.random()*(e-n)}function w0(n){return n*(.5-Math.random())}function E0(n){n!==void 0&&(Bh=n);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(n){return n*Ur}function A0(n){return n*tr}function C0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function R0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function P0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+i)/2),l=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*l,c*d,c*u,a*h);break;case"YZY":n.set(c*u,a*l,c*d,a*h);break;case"ZXZ":n.set(c*d,c*u,a*l,a*h);break;case"XZX":n.set(a*l,c*g,c*f,a*h);break;case"YXY":n.set(c*f,a*l,c*g,a*h);break;case"ZYZ":n.set(c*g,c*f,a*l,a*h);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const $i={DEG2RAD:Ur,RAD2DEG:tr,generateUUID:Gi,clamp:wt,euclideanModulo:nh,mapLinear:g0,inverseLerp:_0,lerp:Nr,damp:v0,pingpong:x0,smoothstep:M0,smootherstep:y0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:E0,degToRad:T0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:L0,normalize:Yt,denormalize:mi};class tt{static{tt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||c!==u||h!==f||l!==g){let p=c*u+h*f+l*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const y=Math.acos(p),N=Math.sin(y);m=Math.sin(m*y)/N,a=Math.sin(a*y)/N,c=c*m+u*a,h=h*m+f*a,l=l*m+g*a,d=d*m+_*a}else{c=c*m+u*a,h=h*m+f*a,l=l*m+g*a,d=d*m+_*a;const y=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=y,h*=y,l*=y,d*=y}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+l*d+c*f-h*u,e[t+1]=c*g+l*u+h*d-a*f,e[t+2]=h*g+l*f+a*u-c*d,e[t+3]=l*g-a*d-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*l*d+h*f*g,this._y=h*f*d-u*l*g,this._z=h*l*g+u*f*d,this._w=h*l*d-u*f*g;break;case"YXZ":this._x=u*l*d+h*f*g,this._y=h*f*d-u*l*g,this._z=h*l*g-u*f*d,this._w=h*l*d+u*f*g;break;case"ZXY":this._x=u*l*d-h*f*g,this._y=h*f*d+u*l*g,this._z=h*l*g+u*f*d,this._w=h*l*d-u*f*g;break;case"ZYX":this._x=u*l*d-h*f*g,this._y=h*f*d+u*l*g,this._z=h*l*g-u*f*d,this._w=h*l*d+u*f*g;break;case"YZX":this._x=u*l*d+h*f*g,this._y=h*f*d+u*l*g,this._z=h*l*g-u*f*d,this._w=h*l*d-u*f*g;break;case"XZY":this._x=u*l*d-h*f*g,this._y=h*f*d-u*l*g,this._z=h*l*g+u*f*d,this._w=h*l*d+u*f*g;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],d=t[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const h=Math.acos(a),l=Math.sin(h);c=Math.sin(c*h)/l,t=Math.sin(t*h)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${static{$.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),l=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*h+o*d-a*l,this.y=i+c*l+a*h-r*d,this.z=s+c*d+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new $,kh=new rr;class yt{static{yt.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],y=s[1],N=s[4],E=s[7],A=s[2],R=s[5],O=s[8];return r[0]=o*_+a*y+c*A,r[3]=o*p+a*N+c*R,r[6]=o*m+a*E+c*O,r[1]=h*_+l*y+d*A,r[4]=h*p+l*N+d*R,r[7]=h*m+l*E+d*O,r[2]=u*_+f*y+g*A,r[5]=u*p+f*N+g*R,r[8]=u*m+f*E+g*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],d=l*o-a*h,u=a*c-l*r,f=h*r-o*c,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*h-l*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-h*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new yt,zh=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const n={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sa]:{primaries:e,whitePoint:i,transfer:ra,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const Dt=D0();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ts;class I0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=oa("canvas")),Ts.width=e.width,Ts.height=e.height;const s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let U0=0;class ih{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?I0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let N0=0;const Ba=new $;class Pn extends Ss{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=Hi,s=Hi,r=_n,o=ps,a=gi,c=ni,h=Pn.DEFAULT_ANISOTROPY,l=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Gi(),this.name="",this.source=new ih(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Wd;Pn.DEFAULT_ANISOTROPY=1;class Jt{static{Jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,h=c[0],l=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(l-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(h+1)/2,E=(f+1)/2,A=(m+1)/2,R=(l+u)/4,O=(d+_)/4,x=(g+p)/4;return N>E&&N>A?N<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(N),s=R/i,r=O/i):E>A?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=x/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=O/r,s=x/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-l)*(u-l));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(u-l)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F0 extends Ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ih(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends F0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ef extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class en{static{en.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,h,l,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,l,d,u,f,g,_,p)}set(e,t,i,s,r,o,a,c,h,l,d,u,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*l,f=o*d,g=a*l,_=a*d;t[0]=c*l,t[4]=-c*d,t[8]=h,t[1]=f+g*h,t[5]=u-_*h,t[9]=-a*c,t[2]=_-u*h,t[6]=g+f*h,t[10]=o*c}else if(e.order==="YXZ"){const u=c*l,f=c*d,g=h*l,_=h*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*l,f=c*d,g=h*l,_=h*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*l,t[9]=_-u*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*l,f=o*d,g=a*l,_=a*d;t[0]=c*l,t[4]=g*h-f,t[8]=u*h+_,t[1]=c*d,t[5]=_*h+u,t[9]=f*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*c,f=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=-d,t[8]=h*l,t[1]=u*d+_,t[5]=o*l,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*l,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,k0)}lookAt(e,t,i){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Yi.crossVectors(i,Qn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Yi.crossVectors(i,Qn)),Yi.normalize(),ro.crossVectors(Qn,Yi),s[0]=Yi.x,s[4]=ro.x,s[8]=Qn.x,s[1]=Yi.y,s[5]=ro.y,s[9]=Qn.y,s[2]=Yi.z,s[6]=ro.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],y=i[3],N=i[7],E=i[11],A=i[15],R=s[0],O=s[4],x=s[8],v=s[12],M=s[1],T=s[5],D=s[9],I=s[13],U=s[2],C=s[6],F=s[10],b=s[14],B=s[3],k=s[7],V=s[11],z=s[15];return r[0]=o*R+a*M+c*U+h*B,r[4]=o*O+a*T+c*C+h*k,r[8]=o*x+a*D+c*F+h*V,r[12]=o*v+a*I+c*b+h*z,r[1]=l*R+d*M+u*U+f*B,r[5]=l*O+d*T+u*C+f*k,r[9]=l*x+d*D+u*F+f*V,r[13]=l*v+d*I+u*b+f*z,r[2]=g*R+_*M+p*U+m*B,r[6]=g*O+_*T+p*C+m*k,r[10]=g*x+_*D+p*F+m*V,r[14]=g*v+_*I+p*b+m*z,r[3]=y*R+N*M+E*U+A*B,r[7]=y*O+N*T+E*C+A*k,r[11]=y*x+N*D+E*F+A*V,r[15]=y*v+N*I+E*b+A*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=c*f-h*u,N=a*f-h*d,E=a*u-c*d,A=o*f-h*l,R=o*u-c*l,O=o*d-a*l;return t*(_*y-p*N+m*E)-i*(g*y-p*A+m*R)+s*(g*N-_*A+m*O)-r*(g*E-_*R+p*O)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],l=e[10];return t*(o*l-a*h)-i*(r*l-a*c)+s*(r*h-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*a-i*o,N=t*c-s*o,E=t*h-r*o,A=i*c-s*a,R=i*h-r*a,O=s*h-r*c,x=l*_-d*g,v=l*p-u*g,M=l*m-f*g,T=d*p-u*_,D=d*m-f*_,I=u*m-f*p,U=y*I-N*D+E*T+A*M-R*v+O*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/U;return e[0]=(a*I-c*D+h*T)*C,e[1]=(s*D-i*I-r*T)*C,e[2]=(_*O-p*R+m*A)*C,e[3]=(u*R-d*O-f*A)*C,e[4]=(c*M-o*I-h*v)*C,e[5]=(t*I-s*M+r*v)*C,e[6]=(p*E-g*O-m*N)*C,e[7]=(l*O-u*E+f*N)*C,e[8]=(o*D-a*M+h*x)*C,e[9]=(i*M-t*D-r*x)*C,e[10]=(g*R-_*E+m*y)*C,e[11]=(d*E-l*R-f*y)*C,e[12]=(a*v-o*T-c*x)*C,e[13]=(t*T-i*v+s*x)*C,e[14]=(_*N-g*A-p*y)*C,e[15]=(l*A-d*N+u*y)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,d=a+a,u=r*h,f=r*l,g=r*d,_=o*l,p=o*d,m=a*d,y=c*h,N=c*l,E=c*d,A=i.x,R=i.y,O=i.z;return s[0]=(1-(_+m))*A,s[1]=(f+E)*A,s[2]=(g-N)*A,s[3]=0,s[4]=(f-E)*R,s[5]=(1-(u+m))*R,s[6]=(p+y)*R,s[7]=0,s[8]=(g+N)*O,s[9]=(p-y)*O,s[10]=(1-(u+_))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=As.set(s[0],s[1],s[2]).length();const a=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);const h=1/o,l=1/a,d=1/c;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,t.setFromRotationMatrix(ui),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Ci,c=!1){const h=this.elements,l=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ci)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ci,c=!1){const h=this.elements,l=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ci)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const As=new $,ui=new en,B0=new $(0,0,0),k0=new $(1,1,1),Yi=new $,ro=new $,Qn=new $,Gh=new en,Vh=new rr;class is{constructor(e=0,t=0,i=0,s=is.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";let sh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0;const Wh=new $,Cs=new rr,Ui=new en,oo=new $,ur=new $,H0=new $,G0=new rr,$h=new $(1,0,0),Xh=new $(0,1,0),qh=new $(0,0,1),Yh={type:"added"},V0={type:"removed"},Rs={type:"childadded",child:null},ka={type:"childremoved",child:null};class xn extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new $,t=new is,i=new rr,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new yt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ur,oo,this.up):Ui.lookAt(oo,ur,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),ka.child=e,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const h in a){const l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new $(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bt extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const W0={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),m=this._getHandJoint(h,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=nh(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Dt.workingToColorSpace(Un.copy(this),e),Math.round(wt(Un.r*255,0,255))*65536+Math.round(wt(Un.g*255,0,255))*256+Math.round(wt(Un.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,h;const l=(a+o)/2;if(a===o)c=0,h=0;else{const d=o-a;switch(h=l<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=gn){Dt.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,s=Un.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ao);const i=Nr(Ki.h,ao.h,t),s=Nr(Ki.s,ao.s,t),r=Nr(Ki.l,ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Je;Je.NAMES=tf;class $0 extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const di=new $,Ni=new $,Ga=new $,Fi=new $,Ps=new $,Ls=new $,Kh=new $,Va=new $,Wa=new $,$a=new $,Xa=new Jt,qa=new Jt,Ya=new Jt;class li{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Ni.subVectors(i,t),Ga.subVectors(e,t);const o=di.dot(di),a=di.dot(Ni),c=di.dot(Ga),h=Ni.dot(Ni),l=Ni.dot(Ga),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(h*c-a*l)*u,g=(o*l-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,i),Ya.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Ni.subVectors(e,t),di.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),di.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return li.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,i),Ls.subVectors(r,i),Va.subVectors(e,i);const c=Ps.dot(Va),h=Ls.dot(Va);if(c<=0&&h<=0)return t.copy(i);Wa.subVectors(e,s);const l=Ps.dot(Wa),d=Ls.dot(Wa);if(l>=0&&d<=l)return t.copy(s);const u=c*d-l*h;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Ps,o);$a.subVectors(e,r);const f=Ps.dot($a),g=Ls.dot($a);if(g>=0&&f<=g)return t.copy(r);const _=f*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(Ls,a);const p=l*g-f*d;if(p<=0&&d-l>=0&&f-g>=0)return Kh.subVectors(r,s),a=(d-l)/(d-l+(f-g)),t.copy(s).addScaledVector(Kh,a);const m=1/(p+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _i{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),co.subVectors(this.max,dr),Ds.subVectors(e.a,dr),Is.subVectors(e.b,dr),Us.subVectors(e.c,dr),Zi.subVectors(Is,Ds),Ji.subVectors(Us,Is),rs.subVectors(Ds,Us);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-rs.z,rs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,rs.z,0,-rs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-rs.y,rs.x,0];return!Ka(t,Ds,Is,Us,co)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Ds,Is,Us,co))?!1:(ho.crossVectors(Zi,Ji),t=[ho.x,ho.y,ho.z],Ka(t,Ds,Is,Us,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new $,new $,new $,new $,new $,new $,new $,new $],fi=new $,lo=new _i,Ds=new $,Is=new $,Us=new $,Zi=new $,Ji=new $,rs=new $,dr=new $,co=new $,ho=new $,os=new $;function Ka(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);const a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=e.dot(os),h=t.dot(os),l=i.dot(os);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}const pn=new $,uo=new tt;let X0=0;class Zn extends Ss{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class nf extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class sf extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const q0=new _i,fr=new $,Za=new $;class Xr{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):q0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);const t=fr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Za)),this.expandByPoint(fr.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Y0=0;const ri=new en,Ja=new xn,Ns=new $,ei=new _i,pr=new _i,Sn=new $;class hn extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?sf:nf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new yt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ei.min,pr.min),ei.expandByPoint(Sn),Sn.addVectors(ei.max,pr.max),ei.expandByPoint(Sn)):(ei.expandByPoint(pr.min),ei.expandByPoint(pr.max))}ei.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Sn.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(e,h),Sn.add(Ns)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[];for(let x=0;x<i.count;x++)a[x]=new $,c[x]=new $;const h=new $,l=new $,d=new $,u=new tt,f=new tt,g=new tt,_=new $,p=new $;function m(x,v,M){h.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),d.fromBufferAttribute(i,M),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),l.sub(h),d.sub(h),f.sub(u),g.sub(u);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(T),p.copy(d).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(T),a[x].add(_),a[v].add(_),a[M].add(_),c[x].add(p),c[v].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,v=y.length;x<v;++x){const M=y[x],T=M.start,D=M.count;for(let I=T,U=T+D;I<U;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const N=new $,E=new $,A=new $,R=new $;function O(x){A.fromBufferAttribute(s,x),R.copy(A);const v=a[x];N.copy(v),N.sub(A.multiplyScalar(A.dot(v))).normalize(),E.crossVectors(R,v);const T=E.dot(c[x])<0?-1:1;o.setXYZW(x,N.x,N.y,N.z,T)}for(let x=0,v=y.length;x<v;++x){const M=y[x],T=M.start,D=M.count;for(let I=T,U=T+D;I<U;I+=3)O(e.getX(I+0)),O(e.getX(I+1)),O(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new $,r=new $,o=new $,a=new $,c=new $,h=new $,l=new $,d=new $;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),a.add(l),c.add(l),h.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){const h=a.array,l=a.itemSize,d=a.normalized,u=new h.constructor(c.length*l);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*l;for(let m=0;m<l;m++)u[g++]=h[f++]}return new Zn(u,l,d)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],h=e(c,i);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let l=0,d=h.length;l<d;l++){const u=h[l],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const h in s){const l=s[h];this.setAttribute(h,l.clone(t))}const r=e.morphAttributes;for(const h in r){const l=[],d=r[h];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,l=o.length;h<l;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const zn=new $;class Ri{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ri(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ja=new $,K0=new $,Z0=new yt;class es{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ja.subVectors(i,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Z0.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let J0=0;class or extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ir,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Gd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new es().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wr extends or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const mr=new $,Os=new $,Bs=new $,ks=new tt,gr=new tt,of=new en,fo=new $,_r=new $,po=new $,Zh=new tt,Qa=new tt,Jh=new tt;class la extends xn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rf(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Ri(i,3,0,!1)),Fs.setAttribute("uv",new Ri(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;mo(fo.set(-.5,-.5,0),Bs,o,Os,s,r),mo(_r.set(.5,-.5,0),Bs,o,Os,s,r),mo(po.set(.5,.5,0),Bs,o,Os,s,r),Zh.set(0,0),Qa.set(1,0),Jh.set(1,1);let a=e.ray.intersectTriangle(fo,_r,po,!1,mr);if(a===null&&(mo(_r.set(-.5,.5,0),Bs,o,Os,s,r),Qa.set(0,1),a=e.ray.intersectTriangle(fo,po,_r,!1,mr),a===null))return;const c=e.ray.origin.distanceTo(mr);c<e.near||c>e.far||t.push({distance:c,point:mr.clone(),uv:li.getInterpolation(mr,fo,_r,po,Zh,Qa,Jh,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mo(n,e,t,i,s,r){ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(gr.x=r*ks.x-s*ks.y,gr.y=s*ks.x+r*ks.y):gr.copy(ks),n.copy(e),n.x+=gr.x,n.y+=gr.y,n.applyMatrix4(of)}const Bi=new $,el=new $,go=new $,_o=new $;class af{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){el.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(el);const r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=_o.dot(this.direction),c=-_o.dot(go),h=_o.lengthSq(),l=Math.abs(1-o*o);let d,u,f,g;if(l>0)if(d=o*c-a,u=o*a-c,g=r*l,d>=0)if(u>=-g)if(u<=g){const _=1/l;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(el).addScaledVector(go,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),l>=0?(r=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,c=a.x,h=a.y,l=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,y=i.y-o.y,N=i.z-o.z,E=Math.abs(c),A=Math.abs(h),R=Math.abs(l);let O,x,v,M,T,D,I,U,C,F,b,B;if(E>=A&&E>=R?(v=c,D=d,C=g,B=m,c>=0?(O=h,x=l,M=u,T=f,I=_,U=p,F=y,b=N):(O=l,x=h,M=f,T=u,I=p,U=_,F=N,b=y)):A>=R?(v=h,D=u,C=_,B=y,h>=0?(O=l,x=c,M=f,T=d,I=p,U=g,F=N,b=m):(O=c,x=l,M=d,T=f,I=g,U=p,F=m,b=N)):(v=l,D=f,C=p,B=N,l>=0?(O=c,x=h,M=d,T=u,I=g,U=_,F=m,b=y):(O=h,x=c,M=u,T=d,I=_,U=g,F=y,b=m)),v===0)return null;const k=O/v,V=x/v,z=1/v,oe=M-k*D,ae=T-V*D,Le=I-k*C,Fe=U-V*C,We=F-k*B,q=b-V*B,J=We*Fe-q*Le,be=oe*q-ae*We,Ke=Le*ae-Fe*oe;if(s){if(J<0||be<0||Ke<0)return null}else if((J<0||be<0||Ke<0)&&(J>0||be>0||Ke>0))return null;const Ie=J+be+Ke;if(Ie===0)return null;const vt=z*(J*D+be*C+Ke*B);return(Ie>0?vt<0:vt>0)?null:this.at(vt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ci extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jh=new en,as=new af,vo=new Xr,Qh=new $,xo=new $,Mo=new $,yo=new $,tl=new $,So=new $,eu=new $,bo=new $;class ut extends xn{constructor(e=new hn,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=a[c],d=r[c];l!==0&&(tl.fromBufferAttribute(d,e),o?So.addScaledVector(tl,l):So.addScaledVector(tl.sub(t),l))}t.add(So)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(vo.containsPoint(as.origin)===!1&&(as.intersectSphere(vo,Qh)===null||as.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),as.copy(e.ray).applyMatrix4(jh),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),N=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=y,A=N;E<A;E+=3){const R=a.getX(E),O=a.getX(E+1),x=a.getX(E+2);s=wo(this,m,e,i,h,l,d,R,O,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),N=a.getX(p+1),E=a.getX(p+2);s=wo(this,o,e,i,h,l,d,y,N,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),N=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=y,A=N;E<A;E+=3){const R=E,O=E+1,x=E+2;s=wo(this,m,e,i,h,l,d,R,O,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,N=p+1,E=p+2;s=wo(this,o,e,i,h,l,d,y,N,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function j0(n,e,t,i,s,r,o,a){let c;if(e.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vs,a),c===null)return null;bo.copy(a),bo.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(bo);return h<t.near||h>t.far?null:{distance:h,point:bo.clone(),object:n}}function wo(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,xo),n.getVertexPosition(c,Mo),n.getVertexPosition(h,yo);const l=j0(n,e,t,i,xo,Mo,yo,eu);if(l){const d=new $;li.getBarycoord(eu,xo,Mo,yo,d),s&&(l.uv=li.getInterpolatedAttribute(s,a,c,h,d,new tt)),r&&(l.uv1=li.getInterpolatedAttribute(r,a,c,h,d,new tt)),o&&(l.normal=li.getInterpolatedAttribute(o,a,c,h,d,new $),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const u={a,b:c,c:h,normal:new $,materialIndex:0};li.getNormal(xo,Mo,yo,u.normal),l.face=u,l.barycoord=d}return l}class Q0 extends Pn{constructor(e=null,t=1,i=1,s,r,o,a,c,h=Rn,l=Rn,d,u){super(null,o,a,c,h,l,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ls=new Xr,em=new tt(.5,.5),Eo=new $;class rh{constructor(e=new es,t=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],l=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],N=r[13],E=r[14],A=r[15];if(s[0].setComponents(h-o,f-l,m-g,A-y).normalize(),s[1].setComponents(h+o,f+l,m+g,A+y).normalize(),s[2].setComponents(h+a,f+d,m+_,A+N).normalize(),s[3].setComponents(h-a,f-d,m-_,A-N).normalize(),i)s[4].setComponents(c,u,p,E).normalize(),s[5].setComponents(h-c,f-u,m-p,A-E).normalize();else if(s[4].setComponents(h-c,f-u,m-p,A-E).normalize(),t===Ci)s[5].setComponents(h+c,f+u,m+p,A+E).normalize();else if(t===Vr)s[5].setComponents(c,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=em.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tm extends Pn{constructor(e,t,i,s,r=_n,o=_n,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const l=this;function d(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class lf extends Pn{constructor(e=[],t=xs,i,s,r,o,a,c,h,l){super(e,t,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bs extends Pn{constructor(e,t,i,s,r,o,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $r extends Pn{constructor(e,t,i=Di,s,r,o,a=Rn,c=Rn,h,l=Wi,d=1){if(l!==Wi&&l!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ih(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class nm extends $r{constructor(e,t=Di,i=xs,s,r,o=Rn,a=Rn,c,h=Wi){const l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,i,s,r,o,a,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cf extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends hn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],l=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(d,2));function g(_,p,m,y,N,E,A,R,O,x,v){const M=E/O,T=A/x,D=E/2,I=A/2,U=R/2,C=O+1,F=x+1;let b=0,B=0;const k=new $;for(let V=0;V<F;V++){const z=V*T-I;for(let oe=0;oe<C;oe++){const ae=oe*M-D;k[_]=ae*y,k[p]=z*N,k[m]=U,h.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[m]=R>0?1:-1,l.push(k.x,k.y,k.z),d.push(oe/O),d.push(1-V/x),b+=1}}for(let V=0;V<x;V++)for(let z=0;z<O;z++){const oe=u+z+C*V,ae=u+z+C*(V+1),Le=u+(z+1)+C*(V+1),Fe=u+(z+1)+C*V;c.push(oe,ae,Fe),c.push(ae,Le,Fe),B+=6}a.addGroup(f,B,v),f+=B,u+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class oh extends hn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],h=[],l=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=i*2+r,_=s+1,p=new $,m=new $;for(let y=0;y<=g;y++){let N=0,E=0,A=0,R=0;if(y<=i){const v=y/i,M=v*Math.PI/2;E=-l-e*Math.cos(M),A=e*Math.sin(M),R=-e*Math.cos(M),N=v*d}else if(y<=i+r){const v=(y-i)/r;E=-l+v*t,A=e,R=0,N=d+v*u}else{const v=(y-i-r)/i,M=v*Math.PI/2;E=l+e*Math.sin(M),A=e*Math.cos(M),R=e*Math.sin(M),N=d+u+v*d}const O=Math.max(0,Math.min(1,N/f));let x=0;y===0?x=.5/s:y===g&&(x=-.5/s);for(let v=0;v<=s;v++){const M=v/s,T=M*Math.PI*2,D=Math.sin(T),I=Math.cos(T);m.x=-A*I,m.y=E,m.z=A*D,a.push(m.x,m.y,m.z),p.set(-A*I,R,A*D),p.normalize(),c.push(p.x,p.y,p.z),h.push(M+x,O)}if(y>0){const v=(y-1)*_;for(let M=0;M<s;M++){const T=v+M,D=v+M+1,I=y*_+M,U=y*_+M+1;o.push(T,D,I),o.push(D,U,I)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ah extends hn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],h=new $,l=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[u]/e+1)/2,l.y=(o[u+1]/e+1)/2,c.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ah(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xn extends hn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const l=[],d=[],u=[],f=[];let g=0;const _=[],p=i/2;let m=0;y(),o===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(l),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function y(){const E=new $,A=new $;let R=0;const O=(t-e)/i;for(let x=0;x<=r;x++){const v=[],M=x/r,T=M*(t-e)+e;for(let D=0;D<=s;D++){const I=D/s,U=I*c+a,C=Math.sin(U),F=Math.cos(U);A.x=T*C,A.y=-M*i+p,A.z=T*F,d.push(A.x,A.y,A.z),E.set(C,O,F).normalize(),u.push(E.x,E.y,E.z),f.push(I,1-M),v.push(g++)}_.push(v)}for(let x=0;x<s;x++)for(let v=0;v<r;v++){const M=_[v][x],T=_[v+1][x],D=_[v+1][x+1],I=_[v][x+1];(e>0||v!==0)&&(l.push(M,T,I),R+=3),(t>0||v!==r-1)&&(l.push(T,D,I),R+=3)}h.addGroup(m,R,0),m+=R}function N(E){const A=g,R=new tt,O=new $;let x=0;const v=E===!0?e:t,M=E===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),g++;const T=g;for(let D=0;D<=s;D++){const U=D/s*c+a,C=Math.cos(U),F=Math.sin(U);O.x=v*F,O.y=p*M,O.z=v*C,d.push(O.x,O.y,O.z),u.push(0,M,0),R.x=C*.5+.5,R.y=F*.5*M+.5,f.push(R.x,R.y),g++}for(let D=0;D<s;D++){const I=A+D,U=T+D;E===!0?l.push(U,U+1,I):l.push(U+1,U,I),x+=3}h.addGroup(m,x,E===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ma extends hn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const N=new $,E=new $,A=new $;for(let R=0;R<t.length;R+=3)f(t[R+0],N),f(t[R+1],E),f(t[R+2],A),c(N,E,A,y)}function c(y,N,E,A){const R=A+1,O=[];for(let x=0;x<=R;x++){O[x]=[];const v=y.clone().lerp(E,x/R),M=N.clone().lerp(E,x/R),T=R-x;for(let D=0;D<=T;D++)D===0&&x===R?O[x][D]=v:O[x][D]=v.clone().lerp(M,D/T)}for(let x=0;x<R;x++)for(let v=0;v<2*(R-x)-1;v++){const M=Math.floor(v/2);v%2===0?(u(O[x][M+1]),u(O[x+1][M]),u(O[x][M])):(u(O[x][M+1]),u(O[x+1][M+1]),u(O[x+1][M]))}}function h(y){const N=new $;for(let E=0;E<r.length;E+=3)N.x=r[E+0],N.y=r[E+1],N.z=r[E+2],N.normalize().multiplyScalar(y),r[E+0]=N.x,r[E+1]=N.y,r[E+2]=N.z}function l(){const y=new $;for(let N=0;N<r.length;N+=3){y.x=r[N+0],y.y=r[N+1],y.z=r[N+2];const E=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(E,1-A)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const N=o[y+0],E=o[y+2],A=o[y+4],R=Math.max(N,E,A),O=Math.min(N,E,A);R>.9&&O<.1&&(N<.2&&(o[y+0]+=1),E<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,N){const E=y*3;N.x=e[E+0],N.y=e[E+1],N.z=e[E+2]}function g(){const y=new $,N=new $,E=new $,A=new $,R=new tt,O=new tt,x=new tt;for(let v=0,M=0;v<r.length;v+=9,M+=6){y.set(r[v+0],r[v+1],r[v+2]),N.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),R.set(o[M+0],o[M+1]),O.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),A.copy(y).add(N).add(E).divideScalar(3);const T=p(A);_(R,M+0,y,T),_(O,M+2,N,T),_(x,M+4,E,T)}}function _(y,N,E,A){A<0&&y.x===1&&(o[N]=y.x-1),E.x===0&&E.z===0&&(o[N]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.vertices,e.indices,e.radius,e.detail)}}class lh extends ma{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lh(e.radius,e.detail)}}class ch extends ma{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ch(e.radius,e.detail)}}class Ii extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,d=e/a,u=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<l;m++){const y=m*u-o;for(let N=0;N<h;N++){const E=N*d-r;g.push(E,-y,0),_.push(0,0,1),p.push(N/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const N=y+h*m,E=y+h*(m+1),A=y+1+h*(m+1),R=y+1+h*m;f.push(N,E,R),f.push(E,A,R)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class hh extends hn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],h=[],l=[];let d=e;const u=(t-e)/s,f=new $,g=new tt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,l.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const y=m+p,N=y,E=y+i+1,A=y+i+2,R=y+1;a.push(N,E,R),a.push(E,A,R)}}this.setIndex(a),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ns extends hn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let h=0;const l=[],d=new $,u=new $,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const y=[],N=m/i,E=o+N*a,A=e*Math.cos(E),R=Math.sqrt(e*e-A*A);let O=0;m===0&&o===0?O=.5/t:m===i&&c===Math.PI&&(O=-.5/t);for(let x=0;x<=t;x++){const v=x/t,M=s+v*r;d.x=-R*Math.cos(M),d.y=A,d.z=R*Math.sin(M),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(v+O,1-N),y.push(h++)}l.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const N=l[m][y+1],E=l[m][y],A=l[m+1][y],R=l[m+1][y+1];(m!==0||o>0)&&f.push(N,E,R),(m!==i-1||c<Math.PI)&&f.push(E,A,R)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends hn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],h=[],l=[],d=[],u=new $,f=new $,g=new $;for(let _=0;_<=i;_++){const p=o+_/i*a;for(let m=0;m<=s;m++){const y=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),h.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),l.push(g.x,g.y,g.z),d.push(m/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,N=(s+1)*(_-1)+p,E=(s+1)*_+p;c.push(m,y,E),c.push(y,N,E)}this.setIndex(c),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class im extends hn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new $,r=new $;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,l=c.length;h<l;++h){const d=c[h],u=d.start,f=d.count;for(let g=u,_=u+f;g<_;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),y=a.getX(g+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,y),tu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){const l=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,l),r.fromBufferAttribute(o,d),tu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Nt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function tu(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function nr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(nu(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(nu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=nr(n[t]);for(const s in i)e[s]=i[s]}return e}function nu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const ys={clone:nr,merge:Gn};var rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uf extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vi extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class am extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lm extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ga extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cm extends ga{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const nl=new en,iu=new $,su=new $;class uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rh,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const To=new $,Ao=new rr,Mi=new $;let df=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,Ao,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(To,Ao,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ji=new $,ru=new tt,ou=new tt;class Yn extends df{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hm extends uh{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ff extends ga{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class um extends uh{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class _a extends ga{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class va extends df{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dm extends uh{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class au extends ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new dm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class fm extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const zs=-90,Hs=1;class pm extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(zs,Hs,e,t);s.layers=this.layers,this.add(s);const r=new Yn(zs,Hs,e,t);r.layers=this.layers,this.add(r);const o=new Yn(zs,Hs,e,t);o.layers=this.layers,this.add(o);const a=new Yn(zs,Hs,e,t);a.layers=this.layers,this.add(a);const c=new Yn(zs,Hs,e,t);c.layers=this.layers,this.add(c);const h=new Yn(zs,Hs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const h of t)this.remove(h);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,l]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mm extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_m.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _m(){this._document.hidden===!1&&this.reset()}class Sc extends rf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const lu=new en;class vm{constructor(e,t,i=0,s=1/0){this.ray=new af(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,i=[]){return bc(e,this,i,t),i.sort(cu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bc(e[s],this,i,t);return i.sort(cu),i}}function cu(n,e){return n.distance-e.distance}function bc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)bc(r[o],e,t,!0)}}class pf{static{pf.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}}const hu=new $,Co=new $,Gs=new $,Vs=new $,il=new $,xm=new $,Mm=new $;class ym{constructor(e=new $,t=new $){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){hu.subVectors(e,this.start),Co.subVectors(this.end,this.start);const i=Co.dot(Co);if(i===0)return 0;let r=Co.dot(hu)/i;return t&&(r=wt(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=xm,i=Mm){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,h=this.end,l=e.end;Gs.subVectors(h,a),Vs.subVectors(l,c),il.subVectors(a,c);const d=Gs.dot(Gs),u=Vs.dot(Vs),f=Vs.dot(il);if(d<=s&&u<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(d<=s)r=0,o=f/u,o=wt(o,0,1);else{const g=Gs.dot(il);if(u<=s)o=0,r=wt(-g/d,0,1);else{const _=Gs.dot(Vs),p=d*u-_*_;p!==0?r=wt((_*f-g*u)/p,0,1):r=0,o=(_*r+f)/u,o<0?(o=0,r=wt(-g/d,0,1)):o>1&&(o=1,r=wt((_-g)/d,0,1))}}return t.copy(a).addScaledVector(Gs,r),i.copy(c).addScaledVector(Vs,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function uu(n,e,t,i){const s=Sm(i);switch(t){case Kd:return n*e;case Jd:return n*e/s.components*s.byteLength;case Jc:return n*e/s.components*s.byteLength;case Ms:return n*e*2/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case Zd:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case Wo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(e,8)/4;case $l:case ql:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case Zl:case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:case na:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ia:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(n){switch(n){case ni:case $d:return{byteLength:1,components:1};case Hr:case Xd:case On:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case Di:case Yc:case Ai:return{byteLength:4,components:1};case qd:case Yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mf(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bm(n){const e=new WeakMap;function t(a,c){const h=a.array,l=a.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,l),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){const l=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,l);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,B_=`#include <common>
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:wm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Im,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Bm,clipping_planes_fragment:km,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:$m,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Km,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:og,fog_vertex:ag,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:_g,lights_toon_pars_fragment:vg,lights_phong_fragment:xg,lights_phong_pars_fragment:Mg,lights_physical_fragment:yg,lights_physical_pars_fragment:Sg,lights_fragment_begin:bg,lights_fragment_maps:wg,lights_fragment_end:Eg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ig,map_particle_pars_fragment:Ug,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:zg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:$g,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:x_,uv_pars_fragment:M_,uv_pars_vertex:y_,uv_vertex:S_,worldpos_vertex:b_,background_vert:w_,background_frag:E_,backgroundCube_vert:T_,backgroundCube_frag:A_,cube_vert:C_,cube_frag:R_,depth_vert:P_,depth_frag:L_,distance_vert:D_,distance_frag:I_,equirect_vert:U_,equirect_frag:N_,linedashed_vert:F_,linedashed_frag:O_,meshbasic_vert:B_,meshbasic_frag:k_,meshlambert_vert:z_,meshlambert_frag:H_,meshmatcap_vert:G_,meshmatcap_frag:V_,meshnormal_vert:W_,meshnormal_frag:$_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:K_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:j_,points_frag:Q_,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},ze={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Kn={basic:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Gn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Gn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Gn([ze.points,ze.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Gn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Gn([ze.common,ze.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Gn([ze.sprite,ze.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Gn([ze.common,ze.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Gn([ze.lights,ze.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Kn.physical={uniforms:Gn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Ro={r:0,b:0,g:0},sv=new en,gf=new yt;gf.set(-1,0,0,0,1,0,0,0,1);function rv(n,e,t,i,s,r){const o=new Je(0);let a=s===!0?0:1,c,h,l=null,d=0,u=null;function f(y){let N=y.isScene===!0?y.background:null;if(N&&N.isTexture){const E=y.backgroundBlurriness>0;N=e.get(N,E)}return N}function g(y){let N=!1;const E=f(y);E===null?p(o,a):E&&E.isColor&&(p(E,1),N=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,N){const E=f(N);E&&(E.isCubeTexture||E.mapping===pa)?(h===void 0&&(h=new ut(new $n(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:nr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=E,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(N.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(gf),h.material.toneMapped=Dt.getTransfer(E.colorSpace)!==$t,(l!==E||d!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,l=E,d=E.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ut(new Ii(2,2),new vn({name:"BackgroundMaterial",uniforms:nr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(E.colorSpace)!==$t,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(l!==E||d!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=E,d=E.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,N){y.getRGB(Ro,hf(n)),t.buffers.color.setClear(Ro.r,Ro.g,Ro.b,N,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,N=1){o.set(y),a=N,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:g,addToRenderList:_,dispose:m}}function ov(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(T,D,I,U,C){let F=!1;const b=d(T,U,I,D);r!==b&&(r=b,h(r.object)),F=f(T,U,I,C),F&&g(T,U,I,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,E(T,D,I,U),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return n.createVertexArray()}function h(T){return n.bindVertexArray(T)}function l(T){return n.deleteVertexArray(T)}function d(T,D,I,U){const C=U.wireframe===!0;let F=i[D.id];F===void 0&&(F={},i[D.id]=F);const b=T.isInstancedMesh===!0?T.id:0;let B=F[b];B===void 0&&(B={},F[b]=B);let k=B[I.id];k===void 0&&(k={},B[I.id]=k);let V=k[C];return V===void 0&&(V=u(c()),k[C]=V),V}function u(T){const D=[],I=[],U=[];for(let C=0;C<t;C++)D[C]=0,I[C]=0,U[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:U,object:T,attributes:{},index:null}}function f(T,D,I,U){const C=r.attributes,F=D.attributes;let b=0;const B=I.getAttributes();for(const k in B)if(B[k].location>=0){const z=C[k];let oe=F[k];if(oe===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor)),z===void 0||z.attribute!==oe||oe&&z.data!==oe.data)return!0;b++}return r.attributesNum!==b||r.index!==U}function g(T,D,I,U){const C={},F=D.attributes;let b=0;const B=I.getAttributes();for(const k in B)if(B[k].location>=0){let z=F[k];z===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const oe={};oe.attribute=z,z&&z.data&&(oe.data=z.data),C[k]=oe,b++}r.attributes=C,r.attributesNum=b,r.index=U}function _(){const T=r.newAttributes;for(let D=0,I=T.length;D<I;D++)T[D]=0}function p(T){m(T,0)}function m(T,D){const I=r.newAttributes,U=r.enabledAttributes,C=r.attributeDivisors;I[T]=1,U[T]===0&&(n.enableVertexAttribArray(T),U[T]=1),C[T]!==D&&(n.vertexAttribDivisor(T,D),C[T]=D)}function y(){const T=r.newAttributes,D=r.enabledAttributes;for(let I=0,U=D.length;I<U;I++)D[I]!==T[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function N(T,D,I,U,C,F,b){b===!0?n.vertexAttribIPointer(T,D,I,C,F):n.vertexAttribPointer(T,D,I,U,C,F)}function E(T,D,I,U){_();const C=U.attributes,F=I.getAttributes(),b=D.defaultAttributeValues;for(const B in F){const k=F[B];if(k.location>=0){let V=C[B];if(V===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),V!==void 0){const z=V.normalized,oe=V.itemSize,ae=e.get(V);if(ae===void 0)continue;const Le=ae.buffer,Fe=ae.type,We=ae.bytesPerElement,q=Fe===n.INT||Fe===n.UNSIGNED_INT||V.gpuType===Yc;if(V.isInterleavedBufferAttribute){const J=V.data,be=J.stride,Ke=V.offset;if(J.isInstancedInterleavedBuffer){for(let Ie=0;Ie<k.locationSize;Ie++)m(k.location+Ie,J.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ie=0;Ie<k.locationSize;Ie++)p(k.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let Ie=0;Ie<k.locationSize;Ie++)N(k.location+Ie,oe/k.locationSize,Fe,z,be*We,(Ke+oe/k.locationSize*Ie)*We,q)}else{if(V.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)m(k.location+J,V.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let J=0;J<k.locationSize;J++)p(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let J=0;J<k.locationSize;J++)N(k.location+J,oe/k.locationSize,Fe,z,oe*We,oe/k.locationSize*J*We,q)}}else if(b!==void 0){const z=b[B];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(k.location,z);break;case 3:n.vertexAttrib3fv(k.location,z);break;case 4:n.vertexAttrib4fv(k.location,z);break;default:n.vertexAttrib1fv(k.location,z)}}}}y()}function A(){v();for(const T in i){const D=i[T];for(const I in D){const U=D[I];for(const C in U){const F=U[C];for(const b in F)l(F[b].object),delete F[b];delete U[C]}}delete i[T]}}function R(T){if(i[T.id]===void 0)return;const D=i[T.id];for(const I in D){const U=D[I];for(const C in U){const F=U[C];for(const b in F)l(F[b].object),delete F[b];delete U[C]}}delete i[T.id]}function O(T){for(const D in i){const I=i[D];for(const U in I){const C=I[U];if(C[T.id]===void 0)continue;const F=C[T.id];for(const b in F)l(F[b].object),delete F[b];delete C[T.id]}}}function x(T){for(const D in i){const I=i[D],U=T.isInstancedMesh===!0?T.id:0,C=I[U];if(C!==void 0){for(const F in C){const b=C[F];for(const B in b)l(b[B].object),delete b[B];delete C[F]}delete I[U],Object.keys(I).length===0&&delete i[D]}}}function v(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:x,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function av(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,l){l!==0&&(n.drawArraysInstanced(i,c,h,l),t.update(h,i,l))}function a(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,l);let u=0;for(let f=0;f<l;f++)u+=h[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==gi&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const x=O===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ni&&O!==Ai&&!x&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const l=c(h);l!==h&&(_t("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:N,maxFragmentUniforms:E,maxSamples:A,samples:R}}function cv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new es,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=l(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?l(null):h();else{const y=r?0:i,N=y*4;let E=m.clippingState||null;c.value=E,E=l(g,u,N,f);for(let A=0;A!==N;++A)E[A]=t[A];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let N=0,E=f;N!==_;++N,E+=4)o.copy(d[N]).applyMatrix4(y,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}const Zs=4,hv=6,uv=20,dv=256,vr=new va,du=new Je;let sl=null,rl=0,ol=0,al=!1;const fv=new $,cs=new $;class fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=fv}=r;sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sl,rl,ol),this._renderer.xr.enabled=al,e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:On,format:gi,colorSpace:sa,depthBuffer:!1},s=pu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=pv(r)),this._blurMaterial=gv(r,e,t),this._ggxMaterial=mv(r,e,t)}return s}_compileMaterial(e){const t=new ut(new hn,e);this._renderer.compile(t,vr)}_sceneToCubeUV(e,t,i,s,r){const c=new Yn(90,1,t,i),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(du),d.toneMapping=Li,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new $n,new ci({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(du),m=!0);for(let N=0;N<6;N++){const E=N%3;E===0?(c.up.set(0,h[N],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[N],r.y,r.z)):E===1?(c.up.set(0,0,h[N]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[N],r.z)):(c.up.set(0,h[N],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[N]));const A=this._cubeSize;Ws(s,E*A,N>2?A:0,A,A),d.setRenderTarget(s),m&&d.render(_,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===xs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ws(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,h=i/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-l*l),u=h*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-Zs?i-g+Zs:0),m=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ws(r,p,m,3*_,2*_),s.setRenderTarget(r),s.render(a,vr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,Ws(e,p,m,3*_,2*_),s.setRenderTarget(e),s.render(a,vr)}_blur(e,t,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){const o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const h=a.uniforms;h.envMap.value=e.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-i;const l=this._sizeLods[s],d=3*l*(s>this._lodMax-Zs?s-this._lodMax+Zs:0),u=4*(this._cubeSize-l);Ws(t,d,u,3*l,2*l),o.setRenderTarget(t),o.render(c,vr)}}function pv(n){const e=[],t=[];let i=n;const s=n-Zs+1+hv;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),c=-a,h=1+a,l=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let m=0;m<d;m++){const y=m%3*2/3-1,N=m>2?0:-1,E=[y,N,0,y+2/3,N,0,y+2/3,N+1,0,y,N,0,y+2/3,N+1,0,y,N+1,0];g.set(E,f*u*m);for(let A=0;A<u;A++){const R=l[A*2]*2-1,O=l[A*2+1]*2-1;m===0?cs.set(1,O,R):m===1?cs.set(-R,1,-O):m===2?cs.set(-R,O,1):m===3?cs.set(-1,O,-R):m===4?cs.set(-R,-1,O):cs.set(R,O,-1),cs.toArray(_,(m*u+A)*f)}}const p=new hn;p.setAttribute("position",new Zn(g,f)),p.setAttribute("outputDirection",new Zn(_,f)),t.push(new ut(p,null)),i>Zs&&i--}return{lodMeshes:t,sizeLods:e}}function pu(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ws(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function mv(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function gv(n,e,t){return new vn({name:"SphericalGaussianBlur",defines:{SAMPLES:uv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function mu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function gu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class _f extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new lf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Pi});r.uniforms.tEquirect.value=t;const o=new ut(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=_n),new pm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function _v(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===La||f===Da)if(e.has(u)){const g=e.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new _f(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",h),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const f=u.mapping,g=f===La||f===Da,_=f===xs||f===er;if(g||_){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new fu(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return g&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new fu(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function a(u,f){return f===La?u.mapping=xs:f===Da&&(u.mapping=er),u}function c(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function vv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&js("WebGLRenderer: "+i+" extension not supported."),s}}}function xv(n,e,t,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],n.ARRAY_BUFFER)}function h(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const y=f.array;_=f.version;for(let N=0,E=y.length;N<E;N+=3){const A=y[N+0],R=y[N+1],O=y[N+2];u.push(A,R,R,O,O,A)}}else{const y=g.array;_=g.version;for(let N=0,E=y.length/3-1;N<E;N+=3){const A=N+0,R=N+1,O=N+2;u.push(A,R,R,O,O,A)}}const p=new(g.count>=65535?sf:nf)(u,1);p.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function l(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function Mv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function h(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function l(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function yv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sv(n,e,t){const i=new WeakMap,s=new Jt;function r(o,a,c){const h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let v=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let N=0;f===!0&&(N=1),g===!0&&(N=2),_===!0&&(N=3);let E=a.attributes.position.count*N,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const R=new Float32Array(E*A*4*d),O=new ef(R,E,A,d);O.type=Ai,O.needsUpdate=!0;const x=N*4;for(let M=0;M<d;M++){const T=p[M],D=m[M],I=y[M],U=E*A*4*M;for(let C=0;C<T.count;C++){const F=C*x;f===!0&&(s.fromBufferAttribute(T,C),R[U+F+0]=s.x,R[U+F+1]=s.y,R[U+F+2]=s.z,R[U+F+3]=0),g===!0&&(s.fromBufferAttribute(D,C),R[U+F+4]=s.x,R[U+F+5]=s.y,R[U+F+6]=s.z,R[U+F+7]=0),_===!0&&(s.fromBufferAttribute(I,C),R[U+F+8]=s.x,R[U+F+9]=s.y,R[U+F+10]=s.z,R[U+F+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:O,size:new tt(E,A)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function bv(n,e,t,i,s){let r=new WeakMap;function o(h){const l=s.render.frame,d=h.geometry,u=e.get(h,d);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){const f=h.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function c(h){const l=h.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const wv={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function Ev(n,e,t,i,s,r){const o=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const h=new hn;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const l=new uf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,l),u=new va(-1,1,1,-1,0,1);let f=null,g=null,_=!1,p,m=null,y=[],N=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),c!==null&&c.setSize(E,A);for(let R=0;R<y.length;R++){const O=y[R];O.setSize&&O.setSize(E,A)}},this.setEffects=function(E){y=E,N=y.length>0&&y[0].isRenderPass===!0;const A=o.width,R=o.height;y.length>0&&a===null&&(a=new Ln(A,R,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(A,R,{type:On,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<y.length;O++){const x=y[O];x.setSize&&x.setSize(A,R)}},this.begin=function(E,A){if(_||E.toneMapping===Li&&y.length===0)return!1;if(m=A,A!==null){const R=A.width,O=A.height;(o.width!==R||o.height!==O)&&this.setSize(R,O)}return N===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Li,!0},this.hasRenderPass=function(){return N},this.end=function(E,A){E.toneMapping=p,_=!0;let R=o,O=a;for(let x=0;x<y.length;x++){const v=y[x];v.enabled!==!1&&(v.render(E,O,R,A),v.needsSwap!==!1&&(R=O,O=O===a?c:a))}if(f!==E.outputColorSpace||g!==E.toneMapping){f=E.outputColorSpace,g=E.toneMapping,l.defines={},Dt.getTransfer(f)===$t&&(l.defines.SRGB_TRANSFER="");const x=wv[g];x&&(l.defines[x]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(m),E.render(d,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),l.dispose()}}const vf=new Pn,wc=new $r(1,1),xf=new ef,Mf=new O0,yf=new lf,_u=[],vu=[],xu=new Float32Array(16),Mu=new Float32Array(9),yu=new Float32Array(4);function ar(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ma(n,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;yu.set(i),n.uniformMatrix2fv(this.addr,!1,yu),yn(t,i)}}function Lv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;Mu.set(i),n.uniformMatrix3fv(this.addr,!1,Mu),yn(t,i)}}function Dv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;xu.set(i),n.uniformMatrix4fv(this.addr,!1,xu),yn(t,i)}}function Iv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function Ov(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function Hv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wc.compareFunction=t.isReversedDepthBuffer()?th:eh,r=wc):r=vf,t.setTexture2D(e||r,s)}function Gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mf,s)}function Vv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yf,s)}function Wv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xf,s)}function $v(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Iv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){const t=ar(e,this.size,2);n.uniform2fv(this.addr,t)}function Yv(n,e){const t=ar(e,this.size,3);n.uniform3fv(this.addr,t)}function Kv(n,e){const t=ar(e,this.size,4);n.uniform4fv(this.addr,t)}function Zv(n,e){const t=ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jv(n,e){const t=ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jv(n,e){const t=ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qv(n,e){n.uniform1iv(this.addr,e)}function e1(n,e){n.uniform2iv(this.addr,e)}function t1(n,e){n.uniform3iv(this.addr,e)}function n1(n,e){n.uniform4iv(this.addr,e)}function i1(n,e){n.uniform1uiv(this.addr,e)}function s1(n,e){n.uniform2uiv(this.addr,e)}function r1(n,e){n.uniform3uiv(this.addr,e)}function o1(n,e){n.uniform4uiv(this.addr,e)}function a1(n,e,t){const i=this.cache,s=e.length,r=Ma(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=wc:o=vf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function l1(n,e,t){const i=this.cache,s=e.length,r=Ma(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mf,r[o])}function c1(n,e,t){const i=this.cache,s=e.length,r=Ma(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yf,r[o])}function h1(n,e,t){const i=this.cache,s=e.length,r=Ma(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xf,r[o])}function u1(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Kv;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}class d1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}}class f1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}}class p1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function Su(n,e){n.seq.push(e),n.map[e.id]=e}function m1(n,e,t){const i=n.name,s=i.length;for(ll.lastIndex=0;;){const r=ll.exec(i),o=ll.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Su(t,h===void 0?new d1(a,n,e):new f1(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new p1(a),Su(t,d)),t=d}}}class Yo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);m1(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function bu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const g1=37297;let _1=0;function v1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const wu=new yt;function x1(n){Dt._getMatrix(wu,Dt.workingColorSpace,n);const e=`mat3( ${wu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v1(n.getShaderSource(e),a)}else return r}function M1(n,e){const t=x1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const y1={[Gc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[fa]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[$c]:"Custom"};function S1(n,e){const t=y1[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Po=new $;function b1(){Dt.getLuminanceCoefficients(Po);const n=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function E1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Rr(n){return n!==""}function Tu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(A1,R1)}const C1=new Map;function R1(n,e){let t=Tt[e];if(t===void 0){const i=C1.get(e);if(i!==void 0)t=Tt[i],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ec(t)}const P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(n){return n.replace(P1,L1)}function L1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const D1={[Dr]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function I1(n){return D1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U1={[xs]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function N1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":U1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const F1={[er]:"ENVMAP_MODE_REFRACTION"};function O1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":F1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const B1={[Vd]:"ENVMAP_BLENDING_MULTIPLY",[e0]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function k1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":B1[n.combine]||"ENVMAP_BLENDING_NONE"}function z1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function H1(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=I1(t),h=N1(t),l=O1(t),d=k1(t),u=z1(t),f=w1(t),g=E1(r),_=s.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(p=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Li?S1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,M1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Ec(o),o=Tu(o,t),o=Au(o,t),a=Ec(a),a=Tu(a,t),a=Au(a,t),o=Cu(o),a=Cu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const N=y+p+o,E=y+m+a,A=bu(s,s.VERTEX_SHADER,N),R=bu(s,s.FRAGMENT_SHADER,E);s.attachShader(_,A),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function O(T){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(R)||"",C=D.trim(),F=I.trim(),b=U.trim();let B=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,R);else{const V=Eu(s,A,"vertex"),z=Eu(s,R,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+V+`
`+z)}else C!==""?_t("WebGLProgram: Program Info Log:",C):(F===""||b==="")&&(k=!1);k&&(T.diagnostics={runnable:B,programLog:C,vertexShader:{log:F,prefix:p},fragmentShader:{log:b,prefix:m}})}s.deleteShader(A),s.deleteShader(R),x=new Yo(s,_),v=T1(s,_)}let x;this.getUniforms=function(){return x===void 0&&O(this),x};let v;this.getAttributes=function(){return v===void 0&&O(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,g1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let G1=0;class V1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new W1(e),t.set(e,i)),i}}class W1{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}}function $1(n){return n===Ms||n===na||n===ia}function X1(n,e,t,i,s,r){const o=new sh,a=new V1,c=new Set,h=[],l=new Map,d=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,v,M,T,D,I){const U=T.fog,C=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,b=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||F,b),k=B&&B.mapping===pa?B.image.height:null,V=f[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&_t("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,oe=z!==void 0?z.length:0;let ae=0;C.morphAttributes.position!==void 0&&(ae=1),C.morphAttributes.normal!==void 0&&(ae=2),C.morphAttributes.color!==void 0&&(ae=3);let Le,Fe,We,q;if(V){const Ht=Kn[V];Le=Ht.vertexShader,Fe=Ht.fragmentShader}else{Le=x.vertexShader,Fe=x.fragmentShader;const Ht=a.getVertexShaderStage(x),Pt=a.getFragmentShaderStage(x);a.update(x,Ht,Pt),We=Ht.id,q=Pt.id}const J=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ke=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,vt=!!x.map,zt=!!x.matcap,ft=!!B,dt=!!x.aoMap,Ft=!!x.lightMap,xt=!!x.bumpMap&&x.wireframe===!1,Gt=!!x.normalMap,rn=!!x.displacementMap,Vt=!!x.emissiveMap,kt=!!x.metalnessMap,Kt=!!x.roughnessMap,Q=x.anisotropy>0,sn=x.clearcoat>0,pt=x.dispersion>0,G=x.retroreflectivity>0,w=x.iridescence>0,ee=x.sheen>0,ce=x.transmission>0,ue=Q&&!!x.anisotropyMap,De=sn&&!!x.clearcoatMap,Ue=sn&&!!x.clearcoatNormalMap,fe=sn&&!!x.clearcoatRoughnessMap,me=w&&!!x.iridescenceMap,Ee=w&&!!x.iridescenceThicknessMap,Ye=ee&&!!x.sheenColorMap,Oe=ee&&!!x.sheenRoughnessMap,Ce=!!x.specularMap,Ze=!!x.specularColorMap,ht=!!x.specularIntensityMap,Mt=ce&&!!x.transmissionMap,Z=ce&&!!x.thicknessMap,Be=!!x.gradientMap,pe=!!x.alphaMap,ke=x.alphaTest>0,He=!!x.alphaHash,Se=!!x.extensions;let ot=Li;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ot=n.toneMapping);const $e={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:Fe,defines:x.defines,customVertexShaderID:We,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&D.instanceColor!==null,instancingMorph:Ke&&D.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:zt,envMap:ft,envMapMode:ft&&B.mapping,envMapCubeUVHeight:k,aoMap:dt,lightMap:Ft,bumpMap:xt,normalMap:Gt,displacementMap:rn,emissiveMap:Vt,normalMapObjectSpace:Gt&&x.normalMapType===s0,normalMapTangentSpace:Gt&&x.normalMapType===yc,packedNormalMap:Gt&&x.normalMapType===yc&&$1(x.normalMap.format),metalnessMap:kt,roughnessMap:Kt,anisotropy:Q,anisotropyMap:ue,clearcoat:sn,clearcoatMap:De,clearcoatNormalMap:Ue,clearcoatRoughnessMap:fe,dispersion:pt,retroreflection:G,iridescence:w,iridescenceMap:me,iridescenceThicknessMap:Ee,sheen:ee,sheenColorMap:Ye,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:Ze,specularIntensityMap:ht,transmission:ce,transmissionMap:Mt,thicknessMap:Z,gradientMap:Be,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:ke,alphaHash:He,combine:x.combine,mapUv:vt&&g(x.map.channel),aoMapUv:dt&&g(x.aoMap.channel),lightMapUv:Ft&&g(x.lightMap.channel),bumpMapUv:xt&&g(x.bumpMap.channel),normalMapUv:Gt&&g(x.normalMap.channel),displacementMapUv:rn&&g(x.displacementMap.channel),emissiveMapUv:Vt&&g(x.emissiveMap.channel),metalnessMapUv:kt&&g(x.metalnessMap.channel),roughnessMapUv:Kt&&g(x.roughnessMap.channel),anisotropyMapUv:ue&&g(x.anisotropyMap.channel),clearcoatMapUv:De&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(x.sheenRoughnessMap.channel),specularMapUv:Ce&&g(x.specularMap.channel),specularColorMapUv:Ze&&g(x.specularColorMap.channel),specularIntensityMapUv:ht&&g(x.specularIntensityMap.channel),transmissionMapUv:Mt&&g(x.transmissionMap.channel),thicknessMapUv:Z&&g(x.thicknessMap.channel),alphaMapUv:pe&&g(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Gt||Q),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(vt||pe),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&Dt.getTransfer(x.map.colorSpace)===$t,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(x.emissiveMap.colorSpace)===$t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===Jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Se&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const M in x.defines)v.push(M),v.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(m(v,x),y(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function y(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function N(x){const v=f[x.type];let M;if(v){const T=Kn[v];M=ys.clone(T.uniforms)}else M=x.uniforms;return M}function E(x,v){let M=l.get(v);return M!==void 0?++M.usedTimes:(M=new H1(n,v,x,s),h.push(M),l.set(v,M)),M}function A(x){if(--x.usedTimes===0){const v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),l.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function O(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:N,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:O}}function q1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function c(u,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);const N=a(u,f,g,_,p,m);g.transmission>0?i.push(N):g.transparent===!0?s.push(N):t.push(N)}function h(u,f,g,_,p,m){const y=a(u,f,g,_,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function l(u,f){t.length>1&&t.sort(u||Y1),i.length>1&&i.sort(f||Pu),s.length>1&&s.sort(f||Pu)}function d(){for(let u=e,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:d,sort:l}}function K1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Lu,n.set(i,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Z1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Je};break;case"SpotLight":t={position:new $,direction:new $,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function J1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let j1=0;function Q1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ex(n){const e=new Z1,t=J1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new $);const s=new $,r=new en,o=new en;function a(h){let l=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,N=0,E=0,A=0,R=0,O=0,x=0,v=0,M=0;h.sort(Q1);for(let D=0,I=h.length;D<I;D++){const U=h[D],C=U.color,F=U.intensity,b=U.distance;let B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ms?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)l+=C.r*F,d+=C.g*F,u+=C.b*F;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],F);M++}else if(U.isSunLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const V=U.shadow,z=t.get(U);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=B;const oe=V.getViewportCount();for(let ae=0;ae<oe;ae++)i.sunShadowMatrix[_+ae]=V.getMatrix(ae),i.sunShadowCascade[_+ae]=V._cascadeData[ae];_+=oe,g++}i.sun[f]=k,f++}else if(U.isDirectionalLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const V=U.shadow,z=t.get(U);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=U.shadow.matrix,A++}i.directional[p]=k,p++}else if(U.isSpotLight){const k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(C).multiplyScalar(F),k.distance=b,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[y]=k;const V=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,V.updateMatrices(U),U.castShadow&&v++),i.spotLightMatrix[y]=V.matrix,U.castShadow){const z=t.get(U);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=B,O++}y++}else if(U.isRectAreaLight){const k=e.get(U);k.color.copy(C).multiplyScalar(F),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[N]=k,N++}else if(U.isPointLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){const V=U.shadow,z=t.get(U);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=U.shadow.matrix,R++}i.point[m]=k,m++}else if(U.isHemisphereLight){const k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(F),k.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[E]=k,E++}}N>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;const T=i.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==N||T.hemiLength!==E||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==R||T.numSpotShadows!==O||T.numSpotMaps!==x||T.numLightProbes!==M)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=N,i.point.length=m,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=O,i.spotShadowMap.length=O,i.spotLightMatrix.length=O+x-v,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=M,T.sunLength=f,T.directionalLength=p,T.pointLength=m,T.spotLength=y,T.rectAreaLength=N,T.hemiLength=E,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=R,T.numSpotShadows=O,T.numSpotMaps=x,T.numLightProbes=M,i.version=j1++)}function c(h,l){let d=0,u=0,f=0,g=0,_=0,p=0;const m=l.matrixWorldInverse;for(let y=0,N=h.length;y<N;y++){const E=h[y];if(E.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),d++}else if(E.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(E.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(E.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function Du(n){const e=new ex(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function c(u){s.push(u)}function h(){e.setup(t)}function l(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function tx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Du(n),e.set(s,[a])):r>=o.length?(a=new Du(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],rx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Iu=new en,xr=new $,cl=new $;function ox(n,e,t){let i=new rh;const s=new tt,r=new tt,o=new Jt,a=new am,c=new lm,h={},l=t.maxTextureSize,d={[vs]:Jn,[Jn]:vs,[ai]:ai},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ut(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(R,O,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Np&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const v=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=m!==this.type;I&&O.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(C=>C.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,C=R.length;U<C;U++){const F=R[U],b=F.shadow;if(b===void 0){_t("WebGLShadowMap:",F,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);const B=b.getFrameExtents();s.multiply(B),r.copy(b.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/B.x),s.x=r.x*B.x,b.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/B.y),s.y=r.y*B.y,b.mapSize.y=r.y));const k=n.state.buffers.depth.getReversed();if(b.camera._reversedDepth=k,b.map===null||I===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===Cr){if(F.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Ln(s.x,s.y,{format:Ms,type:On,minFilter:_n,magFilter:_n,generateMipmaps:!1}),b.map.texture.name=F.name+".shadowMap",b.map.depthTexture=new $r(s.x,s.y,Ai),b.map.depthTexture.name=F.name+".shadowMapDepth",b.map.depthTexture.format=Wi,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Rn,b.map.depthTexture.magFilter=Rn}else F.isPointLight?(b.map=new _f(s.x),b.map.depthTexture=new nm(s.x,Di)):(b.map=new Ln(s.x,s.y),b.map.depthTexture=new $r(s.x,s.y,Di)),b.map.depthTexture.name=F.name+".shadowMap",b.map.depthTexture.format=Wi,this.type===Dr?(b.map.depthTexture.compareFunction=k?th:eh,b.map.depthTexture.minFilter=_n,b.map.depthTexture.magFilter=_n):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Rn,b.map.depthTexture.magFilter=Rn);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);const V=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();F.isPointLight!==!0&&b.updateMatrices(F,x);for(let z=0;z<V;z++){const oe=b.getCamera(z);if(F.isPointLight){const ae=b.camera,Le=b.matrix,Fe=F.distance||ae.far;Fe!==ae.far&&(ae.far=Fe,ae.updateProjectionMatrix()),xr.setFromMatrixPosition(F.matrixWorld),ae.position.copy(xr),cl.copy(ae.position),cl.add(sx[z]),ae.up.copy(rx[z]),ae.lookAt(cl),ae.updateMatrixWorld(),Le.makeTranslation(-xr.x,-xr.y,-xr.z),Iu.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Iu,ae.coordinateSystem,ae.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)n.setRenderTarget(b.map,z),n.clear();else{z===0&&(n.setRenderTarget(b.map),n.clear());const ae=b.getViewport(z);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),D.viewport(o)}i=b.getFrustum(z),E(O,x,oe,F,this.type)}b.isPointLightShadow!==!0&&this.type===Cr&&y(b,x),b.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,M,T)};function y(R,O){const x=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ln(s.x,s.y,{format:Ms,type:On}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(O,null,x,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(O,null,x,f,_,null)}function N(R,O,x,v){let M=null;const T=x.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)M=T;else if(M=x.isPointLight===!0?c:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const D=M.uuid,I=O.uuid;let U=h[D];U===void 0&&(U={},h[D]=U);let C=U[I];C===void 0&&(C=M.clone(),U[I]=C,O.addEventListener("dispose",A)),M=C}if(M.visible=O.visible,M.wireframe=O.wireframe,v===Cr?M.side=O.shadowSide!==null?O.shadowSide:O.side:M.side=O.shadowSide!==null?O.shadowSide:d[O.side],M.alphaMap=O.alphaMap,M.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,M.map=O.map,M.clipShadows=O.clipShadows,M.clippingPlanes=O.clippingPlanes,M.clipIntersection=O.clipIntersection,M.displacementMap=O.displacementMap,M.displacementScale=O.displacementScale,M.displacementBias=O.displacementBias,M.wireframeLinewidth=O.wireframeLinewidth,M.linewidth=O.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=n.properties.get(M);D.light=x}return M}function E(R,O,x,v,M){if(R.visible===!1)return;if(R.layers.test(O.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Cr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,R.matrixWorld);const I=e.update(R),U=R.material;if(Array.isArray(U)){const C=I.groups;for(let F=0,b=C.length;F<b;F++){const B=C[F],k=U[B.materialIndex];if(k&&k.visible){const V=N(R,k,v,M);R.onBeforeShadow(n,R,O,x,I,V,B),n.renderBufferDirect(x,null,I,V,R,B),R.onAfterShadow(n,R,O,x,I,V,B)}}}else if(U.visible){const C=N(R,U,v,M);R.onBeforeShadow(n,R,O,x,I,C,null),n.renderBufferDirect(x,null,I,C,R,null),R.onAfterShadow(n,R,O,x,I,C,null)}}const D=R.children;for(let I=0,U=D.length;I<U;I++)E(D[I],O,x,v,M)}function A(R){R.target.removeEventListener("dispose",A);for(const x in h){const v=h[x],M=R.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}function ax(n,e){function t(){let Z=!1;const Be=new Jt;let pe=null;const ke=new Jt(0,0,0,0);return{setMask:function(He){pe!==He&&!Z&&(n.colorMask(He,He,He,He),pe=He)},setLocked:function(He){Z=He},setClear:function(He,Se,ot,$e,Ht){Ht===!0&&(He*=$e,Se*=$e,ot*=$e),Be.set(He,Se,ot,$e),ke.equals(Be)===!1&&(n.clearColor(He,Se,ot,$e),ke.copy(Be))},reset:function(){Z=!1,pe=null,ke.set(-1,0,0,0)}}}function i(){let Z=!1,Be=!1,pe=null,ke=null,He=null;return{setReversed:function(Se){if(Be!==Se){const ot=e.get("EXT_clip_control");Se?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),Be=Se;const $e=He;He=null,this.setClear($e)}},getReversed:function(){return Be},setTest:function(Se){Se?J(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Se){pe!==Se&&!Z&&(n.depthMask(Se),pe=Se)},setFunc:function(Se){if(Be&&(Se=m0[Se]),ke!==Se){switch(Se){case Ol:n.depthFunc(n.NEVER);break;case Bl:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case zl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=Se}},setLocked:function(Se){Z=Se},setClear:function(Se){He!==Se&&(He=Se,Be&&(Se=1-Se),n.clearDepth(Se))},reset:function(){Z=!1,pe=null,ke=null,He=null,Be=!1}}}function s(){let Z=!1,Be=null,pe=null,ke=null,He=null,Se=null,ot=null,$e=null,Ht=null;return{setTest:function(Pt){Z||(Pt?J(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(Pt){Be!==Pt&&!Z&&(n.stencilMask(Pt),Be=Pt)},setFunc:function(Pt,un,wn){(pe!==Pt||ke!==un||He!==wn)&&(n.stencilFunc(Pt,un,wn),pe=Pt,ke=un,He=wn)},setOp:function(Pt,un,wn){(Se!==Pt||ot!==un||$e!==wn)&&(n.stencilOp(Pt,un,wn),Se=Pt,ot=un,$e=wn)},setLocked:function(Pt){Z=Pt},setClear:function(Pt){Ht!==Pt&&(n.clearStencil(Pt),Ht=Pt)},reset:function(){Z=!1,Be=null,pe=null,ke=null,He=null,Se=null,ot=null,$e=null,Ht=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap;let l={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,N=null,E=null,A=null,R=null,O=null,x=new Je(0,0,0),v=0,M=!1,T=null,D=null,I=null,U=null,C=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,B=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),b=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),b=B>=2);let V=null,z={};const oe=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),Le=new Jt().fromArray(oe),Fe=new Jt().fromArray(ae);function We(Z,Be,pe,ke){const He=new Uint8Array(4),Se=n.createTexture();n.bindTexture(Z,Se),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<pe;ot++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(Be+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return Se}const q={};q[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(zr),xt(!1),Gt(Dh),J(n.CULL_FACE),dt(Pi);function J(Z){l[Z]!==!0&&(n.enable(Z),l[Z]=!0)}function be(Z){l[Z]!==!1&&(n.disable(Z),l[Z]=!1)}function Ke(Z,Be){return u[Z]!==Be?(n.bindFramebuffer(Z,Be),u[Z]=Be,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Be),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ie(Z,Be){let pe=g,ke=!1;if(Z){pe=f.get(Be),pe===void 0&&(pe=[],f.set(Be,pe));const He=Z.textures;if(pe.length!==He.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,ot=He.length;Se<ot;Se++)pe[Se]=n.COLOR_ATTACHMENT0+Se;pe.length=He.length,ke=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,ke=!0);ke&&n.drawBuffers(pe)}function vt(Z){return _!==Z?(n.useProgram(Z),_=Z,!0):!1}const zt={[Ys]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[Bp]:n.FUNC_REVERSE_SUBTRACT};zt[kp]=n.MIN,zt[zp]=n.MAX;const ft={[Hp]:n.ZERO,[Gp]:n.ONE,[Vp]:n.SRC_COLOR,[Hd]:n.SRC_ALPHA,[Kp]:n.SRC_ALPHA_SATURATE,[qp]:n.DST_COLOR,[$p]:n.DST_ALPHA,[Wp]:n.ONE_MINUS_SRC_COLOR,[Gd]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Xp]:n.ONE_MINUS_DST_ALPHA,[Zp]:n.CONSTANT_COLOR,[Jp]:n.ONE_MINUS_CONSTANT_COLOR,[jp]:n.CONSTANT_ALPHA,[Qp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(Z,Be,pe,ke,He,Se,ot,$e,Ht,Pt){if(Z===Pi){p===!0&&(be(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),Z!==Fp){if(Z!==m||Pt!==M){if((y!==Ys||A!==Ys)&&(n.blendEquation(n.FUNC_ADD),y=Ys,A=Ys),Pt)switch(Z){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",Z);break}N=null,E=null,R=null,O=null,x.set(0,0,0),v=0,m=Z,M=Pt}return}He=He||Be,Se=Se||pe,ot=ot||ke,(Be!==y||He!==A)&&(n.blendEquationSeparate(zt[Be],zt[He]),y=Be,A=He),(pe!==N||ke!==E||Se!==R||ot!==O)&&(n.blendFuncSeparate(ft[pe],ft[ke],ft[Se],ft[ot]),N=pe,E=ke,R=Se,O=ot),($e.equals(x)===!1||Ht!==v)&&(n.blendColor($e.r,$e.g,$e.b,Ht),x.copy($e),v=Ht),m=Z,M=!1}function Ft(Z,Be){Z.side===ai?be(n.CULL_FACE):J(n.CULL_FACE);let pe=Z.side===Jn;Be&&(pe=!pe),xt(pe),Z.blending===Ir&&Z.transparent===!1?dt(Pi):dt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const ke=Z.stencilWrite;a.setTest(ke),ke&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Vt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(Z){T!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),T=Z)}function Gt(Z){Z!==Ip?(J(n.CULL_FACE),Z!==D&&(Z===Dh?n.cullFace(n.BACK):Z===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),D=Z}function rn(Z){Z!==I&&(b&&n.lineWidth(Z),I=Z)}function Vt(Z,Be,pe){Z?(J(n.POLYGON_OFFSET_FILL),(U!==Be||C!==pe)&&(U=Be,C=pe,o.getReversed()&&(Be=-Be),n.polygonOffset(Be,pe))):be(n.POLYGON_OFFSET_FILL)}function kt(Z){Z?J(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Kt(Z){Z===void 0&&(Z=n.TEXTURE0+F-1),V!==Z&&(n.activeTexture(Z),V=Z)}function Q(Z,Be,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+F-1:pe=V);let ke=z[pe];ke===void 0&&(ke={type:void 0,texture:void 0},z[pe]=ke),(ke.type!==Z||ke.texture!==Be)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(Z,Be||q[Z]),ke.type=Z,ke.texture=Be)}function sn(){const Z=z[V];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function w(){try{n.texSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function ee(){try{n.texSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function De(){try{n.texStorage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Ue(){try{n.texStorage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function fe(){try{n.texImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function me(){try{n.texImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Ee(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function Ye(Z,Be){d[Z]!==Be&&(n.pixelStorei(Z,Be),d[Z]=Be)}function Oe(Z){Le.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),Le.copy(Z))}function Ce(Z){Fe.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),Fe.copy(Z))}function Ze(Z,Be){let pe=h.get(Be);pe===void 0&&(pe=new WeakMap,h.set(Be,pe));let ke=pe.get(Z);ke===void 0&&(ke=n.getUniformBlockIndex(Be,Z.name),pe.set(Z,ke))}function ht(Z,Be){const ke=h.get(Be).get(Z);c.get(Be)!==ke&&(n.uniformBlockBinding(Be,ke,Z.__bindingPointIndex),c.set(Be,ke))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},d={},V=null,z={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,N=null,E=null,A=null,R=null,O=null,x=new Je(0,0,0),v=0,M=!1,T=null,D=null,I=null,U=null,C=null,Le.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:be,bindFramebuffer:Ke,drawBuffers:Ie,useProgram:vt,setBlending:dt,setMaterial:Ft,setFlipSided:xt,setCullFace:Gt,setLineWidth:rn,setPolygonOffset:Vt,setScissorTest:kt,activeTexture:Kt,bindTexture:Q,unbindTexture:sn,compressedTexImage2D:pt,compressedTexImage3D:G,texImage2D:fe,texImage3D:me,pixelStorei:Ye,getParameter:Ee,updateUBOMapping:Ze,uniformBlockBinding:ht,texStorage2D:De,texStorage3D:Ue,texSubImage2D:w,texSubImage3D:ee,compressedTexSubImage2D:ce,compressedTexSubImage3D:ue,scissor:Oe,viewport:Ce,reset:Mt}}function lx(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,l=new WeakMap,d=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,w){return g?new OffscreenCanvas(G,w):oa("canvas")}function p(G,w,ee){let ce=1;const ue=pt(G);if((ue.width>ee||ue.height>ee)&&(ce=ee/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const De=Math.floor(ce*ue.width),Ue=Math.floor(ce*ue.height);u===void 0&&(u=_(De,Ue));const fe=w?_(De,Ue):u;return fe.width=De,fe.height=Ue,fe.getContext("2d").drawImage(G,0,0,De,Ue),_t("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+De+"x"+Ue+")."),fe}else return"data"in G&&_t("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),G;return G}function m(G){return G.generateMipmaps}function y(G){n.generateMipmap(G)}function N(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(G,w,ee,ce,ue,De=!1){if(G!==null){if(n[G]!==void 0)return n[G];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ue;ce&&(Ue=e.get("EXT_texture_norm16"),Ue||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===n.RED&&(ee===n.FLOAT&&(fe=n.R32F),ee===n.HALF_FLOAT&&(fe=n.R16F),ee===n.UNSIGNED_BYTE&&(fe=n.R8),ee===n.UNSIGNED_SHORT&&Ue&&(fe=Ue.R16_EXT),ee===n.SHORT&&Ue&&(fe=Ue.R16_SNORM_EXT)),w===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.R8UI),ee===n.UNSIGNED_SHORT&&(fe=n.R16UI),ee===n.UNSIGNED_INT&&(fe=n.R32UI),ee===n.BYTE&&(fe=n.R8I),ee===n.SHORT&&(fe=n.R16I),ee===n.INT&&(fe=n.R32I)),w===n.RG&&(ee===n.FLOAT&&(fe=n.RG32F),ee===n.HALF_FLOAT&&(fe=n.RG16F),ee===n.UNSIGNED_BYTE&&(fe=n.RG8),ee===n.UNSIGNED_SHORT&&Ue&&(fe=Ue.RG16_EXT),ee===n.SHORT&&Ue&&(fe=Ue.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RG8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RG16UI),ee===n.UNSIGNED_INT&&(fe=n.RG32UI),ee===n.BYTE&&(fe=n.RG8I),ee===n.SHORT&&(fe=n.RG16I),ee===n.INT&&(fe=n.RG32I)),w===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),ee===n.UNSIGNED_INT&&(fe=n.RGB32UI),ee===n.BYTE&&(fe=n.RGB8I),ee===n.SHORT&&(fe=n.RGB16I),ee===n.INT&&(fe=n.RGB32I)),w===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),ee===n.UNSIGNED_INT&&(fe=n.RGBA32UI),ee===n.BYTE&&(fe=n.RGBA8I),ee===n.SHORT&&(fe=n.RGBA16I),ee===n.INT&&(fe=n.RGBA32I)),w===n.RGB&&(ee===n.UNSIGNED_SHORT&&Ue&&(fe=Ue.RGB16_EXT),ee===n.SHORT&&Ue&&(fe=Ue.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),w===n.RGBA){const me=De?ra:Dt.getTransfer(ue);ee===n.FLOAT&&(fe=n.RGBA32F),ee===n.HALF_FLOAT&&(fe=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(fe=me===$t?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Ue&&(fe=Ue.RGBA16_EXT),ee===n.SHORT&&Ue&&(fe=Ue.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function A(G,w){let ee;return G?w===null||w===Di||w===Gr?ee=n.DEPTH24_STENCIL8:w===Ai?ee=n.DEPTH32F_STENCIL8:w===Hr&&(ee=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===Gr?ee=n.DEPTH_COMPONENT24:w===Ai?ee=n.DEPTH_COMPONENT32F:w===Hr&&(ee=n.DEPTH_COMPONENT16),ee}function R(G,w){return m(G)===!0||G.isFramebufferTexture&&G.minFilter!==Rn&&G.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?w.mipmaps.length:1}function O(G){const w=G.target;w.removeEventListener("dispose",O),v(w),w.isVideoTexture&&l.delete(w),w.isHTMLTexture&&d.delete(w)}function x(G){const w=G.target;w.removeEventListener("dispose",x),T(w)}function v(G){const w=i.get(G);if(w.__webglInit===void 0)return;const ee=G.source,ce=f.get(ee);if(ce){const ue=ce[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(G),Object.keys(ce).length===0&&f.delete(ee)}i.remove(G)}function M(G){const w=i.get(G);n.deleteTexture(w.__webglTexture);const ee=G.source,ce=f.get(ee);delete ce[w.__cacheKey],o.memory.textures--}function T(G){const w=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let ue=0;ue<w.__webglFramebuffer[ce].length;ue++)n.deleteFramebuffer(w.__webglFramebuffer[ce][ue]);else n.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[ce]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ee=G.textures;for(let ce=0,ue=ee.length;ce<ue;ce++){const De=i.get(ee[ce]);De.__webglTexture&&(n.deleteTexture(De.__webglTexture),o.memory.textures--),i.remove(ee[ce])}i.remove(G)}let D=0;function I(){D=0}function U(){return D}function C(G){D=G}function F(){const G=D;return G>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,G}function b(G){const w=[];return w.push(G.wrapS),w.push(G.wrapT),w.push(G.wrapR||0),w.push(G.magFilter),w.push(G.minFilter),w.push(G.anisotropy),w.push(G.internalFormat),w.push(G.format),w.push(G.type),w.push(G.generateMipmaps),w.push(G.premultiplyAlpha),w.push(G.flipY),w.push(G.unpackAlignment),w.push(G.colorSpace),w.join()}function B(G,w){const ee=i.get(G);if(G.isVideoTexture&&Q(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ee.__version!==G.version){const ce=G.image;if(ce===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{be(ee,G,w);return}}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+w)}function k(G,w){const ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){be(ee,G,w);return}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+w)}function V(G,w){const ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){be(ee,G,w);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+w)}function z(G,w){const ee=i.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&ee.__version!==G.version){Ke(ee,G,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+w)}const oe={[ta]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},ae={[Rn]:n.NEAREST,[n0]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Le={[o0]:n.NEVER,[u0]:n.ALWAYS,[a0]:n.LESS,[eh]:n.LEQUAL,[l0]:n.EQUAL,[th]:n.GEQUAL,[c0]:n.GREATER,[h0]:n.NOTEQUAL};function Fe(G,w){if(w.type===Ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===Ia||w.magFilter===so||w.magFilter===ps||w.minFilter===_n||w.minFilter===Ia||w.minFilter===so||w.minFilter===ps)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,oe[w.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,oe[w.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,oe[w.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,ae[w.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,ae[w.minFilter]),w.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rn||w.minFilter!==so&&w.minFilter!==ps||w.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function We(G,w){let ee=!1;G.__webglInit===void 0&&(G.__webglInit=!0,w.addEventListener("dispose",O));const ce=w.source;let ue=f.get(ce);ue===void 0&&(ue={},f.set(ce,ue));const De=b(w);if(De!==G.__cacheKey){ue[De]===void 0&&(ue[De]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[De].usedTimes++;const Ue=ue[G.__cacheKey];Ue!==void 0&&(ue[G.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(w)),G.__cacheKey=De,G.__webglTexture=ue[De].texture}return ee}function q(G,w,ee){return Math.floor(Math.floor(G/ee)/w)}function J(G,w,ee,ce){const De=G.updateRanges;if(De.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,ee,ce,w.data);else{De.sort((Ye,Oe)=>Ye.start-Oe.start);let Ue=0;for(let Ye=1;Ye<De.length;Ye++){const Oe=De[Ue],Ce=De[Ye],Ze=Oe.start+Oe.count,ht=q(Ce.start,w.width,4),Mt=q(Oe.start,w.width,4);Ce.start<=Ze+1&&ht===Mt&&q(Ce.start+Ce.count-1,w.width,4)===ht?Oe.count=Math.max(Oe.count,Ce.start+Ce.count-Oe.start):(++Ue,De[Ue]=Ce)}De.length=Ue+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ye=0,Oe=De.length;Ye<Oe;Ye++){const Ce=De[Ye],Ze=Math.floor(Ce.start/4),ht=Math.ceil(Ce.count/4),Mt=Ze%w.width,Z=Math.floor(Ze/w.width),Be=ht,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Mt,Z,Be,pe,ee,ce,w.data)}G.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function be(G,w,ee){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);const ue=We(G,w),De=w.source;t.bindTexture(ce,G.__webglTexture,n.TEXTURE0+ee);const Ue=i.get(De);if(De.version!==Ue.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const pe=Dt.getPrimaries(Dt.workingColorSpace),ke=w.colorSpace===ts?null:Dt.getPrimaries(w.colorSpace),He=w.colorSpace===ts||pe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let me=p(w.image,!1,s.maxTextureSize);me=sn(w,me);const Ee=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type);let Oe=E(w.internalFormat,Ee,Ye,w.normalized,w.colorSpace,w.isVideoTexture);Fe(ce,w);let Ce;const Ze=w.mipmaps,ht=w.isVideoTexture!==!0,Mt=Ue.__version===void 0||ue===!0,Z=De.dataReady,Be=R(w,me);if(w.isDepthTexture)Oe=A(w.format===ms,w.type),Mt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,Ee,Ye,null));else if(w.isDataTexture)if(Ze.length>0){ht&&Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,Ze[0].width,Ze[0].height);for(let pe=0,ke=Ze.length;pe<ke;pe++)Ce=Ze[pe],ht?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,Ce.width,Ce.height,0,Ee,Ye,Ce.data);w.generateMipmaps=!1}else ht?(Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,me.width,me.height),Z&&J(w,me,Ee,Ye)):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,Ee,Ye,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Oe,Ze[0].width,Ze[0].height,me.depth);for(let pe=0,ke=Ze.length;pe<ke;pe++)if(Ce=Ze[pe],w.format!==gi)if(Ee!==null)if(ht){if(Z)if(w.layerUpdates.size>0){const He=uu(Ce.width,Ce.height,w.format,w.type);for(const Se of w.layerUpdates){const ot=Ce.data.subarray(Se*He/Ce.data.BYTES_PER_ELEMENT,(Se+1)*He/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Se,Ce.width,Ce.height,1,Ee,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,me.depth,Ee,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,Ce.width,Ce.height,me.depth,0,Ce.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,me.depth,Ee,Ye,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,Ce.width,Ce.height,me.depth,0,Ee,Ye,Ce.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ht&&Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,Ze[0].width,Ze[0].height);for(let pe=0,ke=Ze.length;pe<ke;pe++)Ce=Ze[pe],w.format!==gi?Ee!==null?ht?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Oe,Ce.width,Ce.height,0,Ce.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,Ce.width,Ce.height,0,Ee,Ye,Ce.data)}else if(w.isDataArrayTexture)if(ht){if(Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Oe,me.width,me.height,me.depth),Z)if(w.layerUpdates.size>0){const pe=uu(me.width,me.height,w.format,w.type);for(const ke of w.layerUpdates){const He=me.data.subarray(ke*pe/me.data.BYTES_PER_ELEMENT,(ke+1)*pe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,me.width,me.height,1,Ee,Ye,He)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ee,Ye,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,Ee,Ye,me.data);else if(w.isData3DTexture)ht?(Mt&&t.texStorage3D(n.TEXTURE_3D,Be,Oe,me.width,me.height,me.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ee,Ye,me.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,Ee,Ye,me.data);else if(w.isFramebufferTexture){if(Mt)if(ht)t.texStorage2D(n.TEXTURE_2D,Be,Oe,me.width,me.height);else{let pe=me.width,ke=me.height;for(let He=0;He<Be;He++)t.texImage2D(n.TEXTURE_2D,He,Oe,pe,ke,0,Ee,Ye,null),pe>>=1,ke>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),me.parentNode!==pe){pe.appendChild(me),d.add(w),pe.onpaint=ke=>{const He=ke.changedElements;for(const Se of d)He.includes(Se.image)&&(Se.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{const He=n.RGBA,Se=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Se,ot,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ze.length>0){if(ht&&Mt){const pe=pt(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Be,Oe,pe.width,pe.height)}for(let pe=0,ke=Ze.length;pe<ke;pe++)Ce=Ze[pe],ht?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,Ye,Ce):t.texImage2D(n.TEXTURE_2D,pe,Oe,Ee,Ye,Ce);w.generateMipmaps=!1}else if(ht){if(Mt){const pe=pt(me);t.texStorage2D(n.TEXTURE_2D,Be,Oe,pe.width,pe.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ye,me)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ee,Ye,me);m(w)&&y(ce),Ue.__version=De.version,w.onUpdate&&w.onUpdate(w)}G.__version=w.version}function Ke(G,w,ee){if(w.image.length!==6)return;const ce=We(G,w),ue=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ee);const De=i.get(ue);if(ue.version!==De.__version||ce===!0){t.activeTexture(n.TEXTURE0+ee);const Ue=Dt.getPrimaries(Dt.workingColorSpace),fe=w.colorSpace===ts?null:Dt.getPrimaries(w.colorSpace),me=w.colorSpace===ts||Ue===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,Ye=w.image[0]&&w.image[0].isDataTexture,Oe=[];for(let Se=0;Se<6;Se++)!Ee&&!Ye?Oe[Se]=p(w.image[Se],!0,s.maxCubemapSize):Oe[Se]=Ye?w.image[Se].image:w.image[Se],Oe[Se]=sn(w,Oe[Se]);const Ce=Oe[0],Ze=r.convert(w.format,w.colorSpace),ht=r.convert(w.type),Mt=E(w.internalFormat,Ze,ht,w.normalized,w.colorSpace),Z=w.isVideoTexture!==!0,Be=De.__version===void 0||ce===!0,pe=ue.dataReady;let ke=R(w,Ce);Fe(n.TEXTURE_CUBE_MAP,w);let He;if(Ee){Z&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Mt,Ce.width,Ce.height);for(let Se=0;Se<6;Se++){He=Oe[Se].mipmaps;for(let ot=0;ot<He.length;ot++){const $e=He[ot];w.format!==gi?Ze!==null?Z?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,$e.width,$e.height,Ze,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,Mt,$e.width,$e.height,0,$e.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,$e.width,$e.height,Ze,ht,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,Mt,$e.width,$e.height,0,Ze,ht,$e.data)}}}else{if(He=w.mipmaps,Z&&Be){He.length>0&&ke++;const Se=pt(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Mt,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ye){Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Oe[Se].width,Oe[Se].height,Ze,ht,Oe[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Mt,Oe[Se].width,Oe[Se].height,0,Ze,ht,Oe[Se].data);for(let ot=0;ot<He.length;ot++){const Ht=He[ot].image[Se].image;Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,Ht.width,Ht.height,Ze,ht,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,Mt,Ht.width,Ht.height,0,Ze,ht,Ht.data)}}else{Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ze,ht,Oe[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Mt,Ze,ht,Oe[Se]);for(let ot=0;ot<He.length;ot++){const $e=He[ot];Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,Ze,ht,$e.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,Mt,Ze,ht,$e.image[Se])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),De.__version=ue.version,w.onUpdate&&w.onUpdate(w)}G.__version=w.version}function Ie(G,w,ee,ce,ue,De){const Ue=r.convert(ee.format,ee.colorSpace),fe=r.convert(ee.type),me=E(ee.internalFormat,Ue,fe,ee.normalized,ee.colorSpace),Ee=i.get(w),Ye=i.get(ee);if(Ye.__renderTarget=w,!Ee.__hasExternalTextures){const Oe=Math.max(1,w.width>>De),Ce=Math.max(1,w.height>>De);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,De,me,Oe,Ce,w.depth,0,Ue,fe,null):t.texImage2D(ue,De,me,Oe,Ce,0,Ue,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),Kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ue,Ye.__webglTexture,0,kt(w)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ue,Ye.__webglTexture,De),t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(G,w,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,G),w.depthBuffer){const ce=w.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,De=A(w.stencilBuffer,ue),Ue=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Kt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),De,w.width,w.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),De,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,De,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,G)}else{const ce=w.textures;for(let ue=0;ue<ce.length;ue++){const De=ce[ue],Ue=r.convert(De.format,De.colorSpace),fe=r.convert(De.type),me=E(De.internalFormat,Ue,fe,De.normalized,De.colorSpace);Kt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),me,w.width,w.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(G,w,ee){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(w.depthTexture);if(ue.__renderTarget=w,(!ue.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,w.depthTexture.addEventListener("dispose",O)),ue.__webglTexture===void 0){ue.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,w.depthTexture);const Ee=r.convert(w.depthTexture.format),Ye=r.convert(w.depthTexture.type);let Oe;w.depthTexture.format===Wi?Oe=n.DEPTH_COMPONENT24:w.depthTexture.format===ms&&(Oe=n.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Oe,w.width,w.height,0,Ee,Ye,null)}}else B(w.depthTexture,0);const De=ue.__webglTexture,Ue=kt(w),fe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,me=w.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wi)Kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,De,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,De,0);else if(w.depthTexture.format===ms)Kt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,De,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(G){const w=i.get(G),ee=G.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==G.depthTexture){const ce=G.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=ce}if(G.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let ce=0;ce<6;ce++)zt(w.__webglFramebuffer[ce],G,ce);else{const ce=G.texture.mipmaps;ce&&ce.length>0?zt(w.__webglFramebuffer[0],G,0):zt(w.__webglFramebuffer,G,0)}else if(ee){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),vt(w.__webglDepthbuffer[ce],G,!1);else{const ue=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,De)}}else{const ce=G.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),vt(w.__webglDepthbuffer,G,!1);else{const ue=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,De)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(G,w,ee){const ce=i.get(G);w!==void 0&&Ie(ce.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ft(G)}function Ft(G){const w=G.texture,ee=i.get(G),ce=i.get(w);G.addEventListener("dispose",x);const ue=G.textures,De=G.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,o.memory.textures++),De){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let me=0;me<w.mipmaps.length;me++)ee.__webglFramebuffer[fe][me]=n.createFramebuffer()}else ee.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let fe=0,me=ue.length;fe<me;fe++){const Ee=i.get(ue[fe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Kt(G)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){const me=ue[fe];ee.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Ee=r.convert(me.format,me.colorSpace),Ye=r.convert(me.type),Oe=E(me.internalFormat,Ee,Ye,me.normalized,me.colorSpace,G.isXRRenderTarget===!0),Ce=kt(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Oe,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(ee.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(De){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)Ie(ee.__webglFramebuffer[fe][me],G,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else Ie(ee.__webglFramebuffer[fe],G,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let fe=0,me=ue.length;fe<me;fe++){const Ee=ue[fe],Ye=i.get(Ee);let Oe=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Oe=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Ye.__webglTexture),Fe(Oe,Ee),Ie(ee.__webglFramebuffer,G,Ee,n.COLOR_ATTACHMENT0+fe,Oe,0),m(Ee)&&y(Oe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(fe=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ce.__webglTexture),Fe(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)Ie(ee.__webglFramebuffer[me],G,w,n.COLOR_ATTACHMENT0,fe,me);else Ie(ee.__webglFramebuffer,G,w,n.COLOR_ATTACHMENT0,fe,0);m(w)&&y(fe),t.unbindTexture()}G.depthBuffer&&ft(G)}function xt(G){const w=G.textures;for(let ee=0,ce=w.length;ee<ce;ee++){const ue=w[ee];if(m(ue)){const De=N(G),Ue=i.get(ue).__webglTexture;t.bindTexture(De,Ue),y(De),t.unbindTexture()}}}const Gt=[],rn=[];function Vt(G){if(G.samples>0){if(Kt(G)===!1){const w=G.textures,ee=G.width,ce=G.height;let ue=n.COLOR_BUFFER_BIT;const De=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(G),fe=w.length>1;if(fe)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const me=G.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const Ye=i.get(w[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,ue,n.NEAREST),c===!0&&(Gt.length=0,rn.length=0,Gt.push(n.COLOR_ATTACHMENT0+Ee),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(Gt.push(De),rn.push(De),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const Ye=i.get(w[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){const w=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function kt(G){return Math.min(s.maxSamples,G.samples)}function Kt(G){const w=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Q(G){const w=o.render.frame;l.get(G)!==w&&(l.set(G,w),G.update())}function sn(G,w){const ee=G.colorSpace,ce=G.format,ue=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ee!==sa&&ee!==ts&&(Dt.getTransfer(ee)===$t?(ce!==gi||ue!==ni)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",ee)),w}function pt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(h.width=G.naturalWidth||G.width,h.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(h.width=G.displayWidth,h.height=G.displayHeight):(h.width=G.width,h.height=G.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=U,this.setTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=dt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Kt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cx(n,e){function t(i,s=ts){let r;const o=Dt.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$d)return n.BYTE;if(i===Xd)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===gi)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Jd)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Wo||i===$o||i===Xo||i===qo)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Zl||i===Jl||i===jl||i===Ql||i===na||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Zl)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===na)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===xc||i===ia||i===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`;class dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fx extends Ss{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new dx,m={},y=t.getContextAttributes();let N=null,E=null;const A=[],R=[],O=new tt;let x=null,v=null;const M=new Yn;M.viewport=new Jt;const T=new Yn;T.viewport=new Jt;const D=[M,T],I=new mm;let U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=A[q];return J===void 0&&(J=new za,A[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=A[q];return J===void 0&&(J=new za,A[q]=J),J.getGripSpace()},this.getHand=function(q){let J=A[q];return J===void 0&&(J=new za,A[q]=J),J.getHandSpace()};function F(q){const J=R.indexOf(q.inputSource);if(J===-1)return;const be=A[J];be!==void 0&&(be.update(q.inputSource,q.frame,h||o),be.dispatchEvent({type:q.type,data:q.inputSource}))}function b(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",B);for(let q=0;q<A.length;q++){const J=R[q];J!==null&&(R[q]=null,A[q].disconnect(J))}U=null,C=null,p.reset();for(const q in m)delete m[q];if(e.setRenderTarget(N),f=null,u=null,d=null,s=null,E=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(O.width,O.height,!1),v!==null){const q=v.camera;q.fov=v.fov,q.zoom=v.zoom,q.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",b),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(O),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ke=null,Ie=null;y.depth&&(Ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?ms:Wi,Ke=y.stencil?Gr:Di);const vt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ln(u.textureWidth,u.textureHeight,{format:gi,type:ni,depthTexture:new $r(u.textureWidth,u.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ln(f.framebufferWidth,f.framebufferHeight,{format:gi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(q){for(let J=0;J<q.removed.length;J++){const be=q.removed[J],Ke=R.indexOf(be);Ke>=0&&(R[Ke]=null,A[Ke].disconnect(be))}for(let J=0;J<q.added.length;J++){const be=q.added[J];let Ke=R.indexOf(be);if(Ke===-1){for(let vt=0;vt<A.length;vt++)if(vt>=R.length){R.push(be),Ke=vt;break}else if(R[vt]===null){R[vt]=be,Ke=vt;break}if(Ke===-1)break}const Ie=A[Ke];Ie&&Ie.connect(be)}}const k=new $,V=new $;function z(q,J,be){k.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(be.matrixWorld);const Ke=k.distanceTo(V),Ie=J.projectionMatrix.elements,vt=be.projectionMatrix.elements,zt=Ie[14]/(Ie[10]-1),ft=Ie[14]/(Ie[10]+1),dt=(Ie[9]+1)/Ie[5],Ft=(Ie[9]-1)/Ie[5],xt=(Ie[8]-1)/Ie[0],Gt=(vt[8]+1)/vt[0],rn=zt*xt,Vt=zt*Gt,kt=Ke/(-xt+Gt),Kt=kt*-xt;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Kt),q.translateZ(kt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ie[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Q=zt+kt,sn=ft+kt,pt=rn-Kt,G=Vt+(Ke-Kt),w=dt*ft/sn*Q,ee=Ft*ft/sn*Q;q.projectionMatrix.makePerspective(pt,G,w,ee,Q,sn),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,be=q.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(be=p.depthFar)),I.near=T.near=M.near=J,I.far=T.far=M.far=be,(U!==I.near||C!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,C=I.far),I.layers.mask=q.layers.mask|6,M.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;const Ke=q.parent,Ie=I.cameras;oe(I,Ke);for(let vt=0;vt<Ie.length;vt++)oe(Ie[vt],Ke);Ie.length===2?z(I,M,T):I.projectionMatrix.copy(M.projectionMatrix),v===null&&q.isPerspectiveCamera&&(v={camera:q,fov:q.fov,zoom:q.zoom}),ae(q,I,Ke)};function ae(q,J,be){be===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(be.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=tr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(q){return m[q]};let Le=null;function Fe(q,J){if(l=J.getViewerPose(h||o),g=J,l!==null){const be=l.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ke=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ke=!0);for(let ft=0;ft<be.length;ft++){const dt=be[ft];let Ft=null;if(f!==null)Ft=f.getViewport(dt);else{const Gt=d.getViewSubImage(u,dt);Ft=Gt.viewport,ft===0&&(e.setRenderTargetTextures(E,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(E))}let xt=D[ft];xt===void 0&&(xt=new Yn,xt.layers.enable(ft),xt.viewport=new Jt,D[ft]=xt),xt.matrix.fromArray(dt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(dt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),ft===0&&(I.matrix.copy(xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ke===!0&&I.cameras.push(xt)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const ft=d.getDepthInformation(be[0]);ft&&ft.isValid&&ft.texture&&p.init(ft,s.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ft=0;ft<be.length;ft++){const dt=be[ft].camera;if(dt){let Ft=m[dt];Ft||(Ft=new cf,m[dt]=Ft);const xt=d.getCameraImage(dt);Ft.sourceTexture=xt}}}}for(let be=0;be<A.length;be++){const Ke=R[be],Ie=A[be];Ke!==null&&Ie!==void 0&&Ie.update(Ke,J,h||o)}Le&&Le(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const We=new mf;We.setAnimationLoop(Fe),this.setAnimationLoop=function(q){Le=q},this.dispose=function(){}}}const px=new en,Sf=new yt;Sf.set(-1,0,0,0,1,0,0,0,1);function mx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,hf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,N,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,N):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),N=y.envMap,E=y.envMapRotation;N&&(p.envMap.value=N,p.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(E)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,N){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=N*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gx(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,A){const R=A.program;i.uniformBlockBinding(E,R)}function h(E,A){let R=s[E.id];R===void 0&&(p(E),R=l(E),s[E.id]=R,E.addEventListener("dispose",y));const O=A.program;i.updateUBOMapping(E,O);const x=e.render.frame;r[E.id]!==x&&(u(E),r[E.id]=x)}function l(E){const A=d();E.__bindingPointIndex=A;const R=n.createBuffer(),O=E.__size,x=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,O,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,R),R}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const A=s[E.id],R=E.uniforms,O=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let x=0,v=R.length;x<v;x++){const M=R[x];if(Array.isArray(M))for(let T=0,D=M.length;T<D;T++)f(M[T],x,T,O);else f(M,x,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,A,R,O){if(_(E,A,R,O)===!0){const x=E.__offset,v=E.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){const D=v[T],I=m(D);g(D,E.__data,M),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(M+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(v,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,E.__data)}}function g(E,A,R){typeof E=="number"||typeof E=="boolean"?A[0]=E:E.isMatrix3?(A[0]=E.elements[0],A[1]=E.elements[1],A[2]=E.elements[2],A[3]=0,A[4]=E.elements[3],A[5]=E.elements[4],A[6]=E.elements[5],A[7]=0,A[8]=E.elements[6],A[9]=E.elements[7],A[10]=E.elements[8],A[11]=0):ArrayBuffer.isView(E)?A.set(new E.constructor(E.buffer,E.byteOffset,A.length)):E.toArray(A,R)}function _(E,A,R,O){const x=E.value,v=A+"_"+R;if(O[v]===void 0)return typeof x=="number"||typeof x=="boolean"?O[v]=x:ArrayBuffer.isView(x)?O[v]=x.slice():O[v]=x.clone(),!0;{const M=O[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return O[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(E){const A=E.uniforms;let R=0;const O=16;for(let v=0,M=A.length;v<M;v++){const T=Array.isArray(A[v])?A[v]:[A[v]];for(let D=0,I=T.length;D<I;D++){const U=T[D],C=Array.isArray(U.value)?U.value:[U.value];for(let F=0,b=C.length;F<b;F++){const B=C[F],k=m(B),V=R%O,z=V%k.boundary,oe=V+z;R+=z,oe!==0&&O-oe<k.storage&&(R+=O-oe),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=R,R+=k.storage}}}const x=R%O;return x>0&&(R+=O-x),E.__size=R,E.__cache={},this}function m(E){const A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",E),A}function y(E){const A=E.target;A.removeEventListener("dispose",y);const R=o.indexOf(A.__bindingPointIndex);o.splice(R,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function N(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:h,dispose:N}}const _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function vx(){return yi===null&&(yi=new Q0(_x,16,16,Ms,On),yi.name="DFG_LUT",yi.minFilter=_n,yi.magFilter=_n,yi.wrapS=Hi,yi.wrapT=Hi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class xx{constructor(e={}){const{canvas:t=f0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=f,p=new Set([Qc,jc,Jc]),m=new Set([ni,Di,Hr,Gr,Kc,Zc]),y=new Uint32Array(4),N=new Int32Array(4),E=new $;let A=null,R=null;const O=[],x=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1,D=null,I=null,U=null,C=null;this._outputColorSpace=gn;let F=0,b=0,B=null,k=-1,V=null;const z=new Jt,oe=new Jt;let ae=null;const Le=new Je(0);let Fe=0,We=t.width,q=t.height,J=1,be=null,Ke=null;const Ie=new Jt(0,0,We,q),vt=new Jt(0,0,We,q);let zt=!1;const ft=new rh;let dt=!1,Ft=!1;const xt=new en,Gt=new $,rn=new Jt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Kt(){return B===null?J:1}let Q=i;function sn(S,X){return t.getContext(S,X)}let pt,G,w,ee,ce,ue,De,Ue,fe,me,Ee,Ye,Oe,Ce,Ze,ht,Mt,Z,Be,pe,ke,He,Se;try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hc}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",un,!1),Q===null){const X="webgl2";if(Q=sn(X,S),Q===null)throw sn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(S){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",un,!1),Ot("WebGLRenderer: "+S.message),S}function ot(){pt=new vv(Q),pt.init(),ke=new cx(Q,pt),G=new lv(Q,pt,e,ke),w=new ax(Q,pt),G.reversedDepthBuffer&&u&&w.buffers.depth.setReversed(!0),I=Q.createFramebuffer(),U=Q.createFramebuffer(),C=Q.createFramebuffer(),ee=new yv(Q),ce=new q1,ue=new lx(Q,pt,w,ce,G,ke,ee),De=new _v(M),Ue=new bm(Q),He=new ov(Q,Ue),fe=new xv(Q,Ue,ee,He),me=new bv(Q,fe,Ue,He,ee),Z=new Sv(Q,G,ue),Ze=new cv(ce),Ee=new X1(M,De,pt,G,He,Ze),Ye=new mx(M,ce),Oe=new K1,Ce=new tx(pt),Mt=new rv(M,De,w,me,g,c),ht=new ox(M,me,G),Se=new gx(Q,ee,G,w),Be=new av(Q,pt,ee),pe=new Mv(Q,pt,ee),ee.programs=Ee.programs,M.capabilities=G,M.extensions=pt,M.properties=ce,M.renderLists=Oe,M.shadowMap=ht,M.state=w,M.info=ee}_!==ni&&(v=new Ev(_,t.width,t.height,a,s,r));const $e=new fx(M,Q);this.xr=$e,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const S=pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(We,q,!1))},this.getSize=function(S){return S.set(We,q)},this.setSize=function(S,X,ie=!0){if($e.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}We=S,q=X,t.width=Math.floor(S*J),t.height=Math.floor(X*J),ie===!0&&(t.style.width=S+"px",t.style.height=X+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,S,X)},this.getDrawingBufferSize=function(S){return S.set(We*J,q*J).floor()},this.setDrawingBufferSize=function(S,X,ie){We=S,q=X,J=ie,t.width=Math.floor(S*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,S,X)},this.setEffects=function(S){if(_===ni){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let X=0;X<S.length;X++)if(S[X].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(Ie)},this.setViewport=function(S,X,ie,te){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,X,ie,te),w.viewport(z.copy(Ie).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,X,ie,te){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,X,ie,te),w.scissor(oe.copy(vt).multiplyScalar(J).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(S){w.setScissorTest(zt=S)},this.setOpaqueSort=function(S){be=S},this.setTransparentSort=function(S){Ke=S},this.getClearColor=function(S){return S.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(S=!0,X=!0,ie=!0){let te=0;if(S){let K=!1;if(B!==null){const xe=B.texture.format;K=p.has(xe)}if(K){const xe=B.texture.type,he=m.has(xe),Me=Mt.getClearColor(),ye=Mt.getClearAlpha(),Pe=Me.r,lt=Me.g,it=Me.b;he?(y[0]=Pe,y[1]=lt,y[2]=it,y[3]=ye,Q.clearBufferuiv(Q.COLOR,0,y)):(N[0]=Pe,N[1]=lt,N[2]=it,N[3]=ye,Q.clearBufferiv(Q.COLOR,0,N))}else te|=Q.COLOR_BUFFER_BIT}X&&(te|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(te|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Q.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",un,!1),Mt.dispose(),Oe.dispose(),Ce.dispose(),ce.dispose(),De.dispose(),me.dispose(),He.dispose(),Se.dispose(),Ee.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",ge),$e.removeEventListener("sessionend",Ne),j.stop()};function Ht(S){S.preventDefault(),aa("WebGLRenderer: Context Lost."),T=!0}function Pt(){aa("WebGLRenderer: Context Restored."),T=!1;const S=ee.autoReset,X=ht.enabled,ie=ht.autoUpdate,te=ht.needsUpdate,K=ht.type;ot(),ee.autoReset=S,ht.enabled=X,ht.autoUpdate=ie,ht.needsUpdate=te,ht.type=K}function un(S){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wn(S){const X=S.target;X.removeEventListener("dispose",wn),Xi(X)}function Xi(S){ss(S),ce.remove(S)}function ss(S){const X=ce.get(S).programs;X!==void 0&&(X.forEach(function(ie){Ee.releaseProgram(ie)}),S.isShaderMaterial&&Ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,X,ie,te,K,xe){X===null&&(X=Vt);const he=K.isMesh&&K.matrixWorld.determinantAffine()<0,Me=Xt(S,X,ie,te,K);w.setMaterial(te,he);let ye=ie.index,Pe=1;if(te.wireframe===!0){if(ye=fe.getWireframeAttribute(ie),ye===void 0)return;Pe=2}const lt=ie.drawRange,it=ie.attributes.position;let _e=lt.start*Pe,et=(lt.start+lt.count)*Pe;xe!==null&&(_e=Math.max(_e,xe.start*Pe),et=Math.min(et,(xe.start+xe.count)*Pe)),ye!==null?(_e=Math.max(_e,0),et=Math.min(et,ye.count)):it!=null&&(_e=Math.max(_e,0),et=Math.min(et,it.count));const Et=et-_e;if(Et<0||Et===1/0)return;He.setup(K,te,Me,ie,ye);let Ct,St=Be;if(ye!==null&&(Ct=Ue.get(ye),St=pe,St.setIndex(Ct)),K.isMesh)te.wireframe===!0?(w.setLineWidth(te.wireframeLinewidth*Kt()),St.setMode(Q.LINES)):St.setMode(Q.TRIANGLES);else if(K.isLine){let qt=te.linewidth;qt===void 0&&(qt=1),w.setLineWidth(qt*Kt()),K.isLineSegments?St.setMode(Q.LINES):K.isLineLoop?St.setMode(Q.LINE_LOOP):St.setMode(Q.LINE_STRIP)}else K.isPoints?St.setMode(Q.POINTS):K.isSprite&&St.setMode(Q.TRIANGLES);if(K.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))St.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const qt=K._multiDrawStarts,Ge=K._multiDrawCounts,tn=K._multiDrawCount,ct=ye?Ue.get(ye).bytesPerElement:1,Wt=ce.get(te).currentProgram.getUniforms();for(let dn=0;dn<tn;dn++)Wt.setValue(Q,"_gl_DrawID",dn),St.render(qt[dn]/ct,Ge[dn])}else if(K.isInstancedMesh)St.renderInstances(_e,Et,K.count);else if(ie.isInstancedBufferGeometry){const qt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ge=Math.min(ie.instanceCount,qt);St.renderInstances(_e,Et,Ge)}else St.render(_e,Et)};function jn(S,X,ie,te){D!==null&&S.isNodeMaterial&&D.setObject(te,S),dt===!0&&Ze.setState(S,ie,!1),S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=Jn,S.needsUpdate=!0,je(S,X,te),S.side=vs,S.needsUpdate=!0,je(S,X,te),S.side=ai):je(S,X,te)}this.compile=function(S,X,ie=null){ie===null&&(ie=S),D!==null&&D.renderStart(S,X,ie),R=Ce.get(ie),R.init(X),x.push(R),ie.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),S!==ie&&S.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),Ft=this.localClippingEnabled,dt=Ze.init(this.clippingPlanes,Ft),dt===!0&&Ze.setGlobalState(this.clippingPlanes,X),D!==null&&ht.render(R.state.shadowsArray,ie,X);const te=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let he=0;he<xe.length;he++){const Me=xe[he];jn(Me,ie,X,K),te.add(Me)}else jn(xe,ie,X,K),te.add(xe)}),R=x.pop(),D!==null&&D.renderEnd(),te},this.compileAsync=function(S,X,ie=null){const te=this.compile(S,X,ie);return new Promise(K=>{function xe(){if(te.forEach(function(he){const ye=ce.get(he).currentProgram;(ye===void 0||ye.isReady())&&te.delete(he)}),te.size===0){K(S);return}setTimeout(xe,10)}pt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let H=null;function le(S){H&&H(S)}function ge(){j.stop()}function Ne(){j.start()}const j=new mf;j.setAnimationLoop(le),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(S){H=S,$e.setAnimationLoop(S),S===null?j.stop():j.start()},$e.addEventListener("sessionstart",ge),$e.addEventListener("sessionend",Ne),this.render=function(S,X){if(X!==void 0&&X.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;D!==null&&D.renderStart(S,X);const ie=$e.enabled===!0&&$e.isPresenting===!0,te=v!==null&&(B===null||ie)&&v.begin(M,B);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(X),X=$e.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,X,B),R=Ce.get(S,x.length),R.init(X),R.state.textureUnits=ue.getTextureUnits(),x.push(R),xt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ft.setFromProjectionMatrix(xt,Ci,X.reversedDepth),Ft=this.localClippingEnabled,dt=Ze.init(this.clippingPlanes,Ft),A=Oe.get(S,O.length),A.init(),O.push(A),$e.enabled===!0&&$e.isPresenting===!0){const he=M.xr.getDepthSensingMesh();he!==null&&Te(he,X,-1/0,M.sortObjects)}Te(S,X,0,M.sortObjects),A.finish(),D!==null&&D.updateLights(R.state.lightsArray),M.sortObjects===!0&&A.sort(be,Ke),kt=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,kt&&Mt.addToRenderList(A,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&Ze.beginShadows();const K=R.state.shadowsArray;if(ht.render(K,S,X),dt===!0&&Ze.endShadows(),(te&&v.hasRenderPass())===!1){const he=A.opaque,Me=A.transmissive;if(R.setupLights(),X.isArrayCamera){const ye=X.cameras;if(Me.length>0)for(let Pe=0,lt=ye.length;Pe<lt;Pe++){const it=ye[Pe];Ae(he,Me,S,it)}kt&&Mt.render(S);for(let Pe=0,lt=ye.length;Pe<lt;Pe++){const it=ye[Pe];Re(A,S,it,it.viewport)}}else Me.length>0&&Ae(he,Me,S,X),kt&&Mt.render(S),Re(A,S,X)}B!==null&&b===0&&(ue.updateMultisampleRenderTarget(B),ue.updateRenderTargetMipmap(B)),te&&v.end(M),S.isScene===!0&&S.onAfterRender(M,S,X),He.resetDefaultState(),k=-1,V=null,x.pop(),x.length>0?(R=x[x.length-1],ue.setTextureUnits(R.state.textureUnits),dt===!0&&Ze.setGlobalState(M.clippingPlanes,R.state.camera)):R=null,O.pop(),O.length>0?A=O[O.length-1]:A=null,D!==null&&D.renderEnd()};function Te(S,X,ie,te){if(S.visible===!1)return;if(S.layers.test(X.layers)){if(S.isGroup)ie=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(X);else if(S.isLightProbeGrid)R.pushLightProbeGrid(S);else if(S.isLight)R.pushLight(S),S.castShadow&&R.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(ft)){te&&rn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xt);const he=me.update(S),Me=S.material;Me.visible&&A.push(S,he,Me,ie,rn.z,null,X)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(ft))){const he=me.update(S),Me=S.material;if(te&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),rn.copy(S.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),rn.copy(he.boundingSphere.center)),rn.applyMatrix4(S.matrixWorld).applyMatrix4(xt)),Array.isArray(Me)){const ye=he.groups;for(let Pe=0,lt=ye.length;Pe<lt;Pe++){const it=ye[Pe],_e=Me[it.materialIndex];_e&&_e.visible&&A.push(S,he,_e,ie,rn.z,it,X)}}else Me.visible&&A.push(S,he,Me,ie,rn.z,null,X)}}const xe=S.children;for(let he=0,Me=xe.length;he<Me;he++)Te(xe[he],X,ie,te)}function Re(S,X,ie,te){const{opaque:K,transmissive:xe,transparent:he}=S;R.setupLightsView(ie),dt===!0&&Ze.setGlobalState(M.clippingPlanes,ie),te&&w.viewport(z.copy(te)),K.length>0&&we(K,X,ie),xe.length>0&&we(xe,X,ie),he.length>0&&we(he,X,ie),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ae(S,X,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[te.id]===void 0){const _e=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[te.id]=new Ln(1,1,{generateMipmaps:!0,type:_e?On:ni,minFilter:ps,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const xe=R.state.transmissionRenderTarget[te.id],he=te.viewport||z;xe.setSize(he.z*M.transmissionResolutionScale,he.w*M.transmissionResolutionScale);const Me=M.getRenderTarget(),ye=M.getActiveCubeFace(),Pe=M.getActiveMipmapLevel();M.setRenderTarget(xe),M.getClearColor(Le),Fe=M.getClearAlpha(),Fe<1&&M.setClearColor(16777215,.5),M.clear(),kt&&Mt.render(ie);const lt=M.toneMapping;M.toneMapping=Li;const it=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),R.setupLightsView(te),dt===!0&&Ze.setGlobalState(M.clippingPlanes,te),we(S,ie,te),ue.updateMultisampleRenderTarget(xe),ue.updateRenderTargetMipmap(xe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let et=0,Et=X.length;et<Et;et++){const Ct=X[et],{object:St,geometry:qt,material:Ge,group:tn}=Ct;if(Ge.side===ai&&St.layers.test(te.layers)){const ct=Ge.side;Ge.side=Jn,Ge.needsUpdate=!0,st(St,ie,te,qt,Ge,tn),Ge.side=ct,Ge.needsUpdate=!0,_e=!0}}_e===!0&&(ue.updateMultisampleRenderTarget(xe),ue.updateRenderTargetMipmap(xe))}M.setRenderTarget(Me,ye,Pe),M.setClearColor(Le,Fe),it!==void 0&&(te.viewport=it),M.toneMapping=lt}function we(S,X,ie){const te=X.isScene===!0?X.overrideMaterial:null;for(let K=0,xe=S.length;K<xe;K++){const he=S[K],{object:Me,geometry:ye,group:Pe}=he;let lt=he.material;lt.allowOverride===!0&&te!==null&&(lt=te),Me.layers.test(ie.layers)&&st(Me,X,ie,ye,lt,Pe)}}function st(S,X,ie,te,K,xe){D!==null&&K.isNodeMaterial&&D.setObject(S,K),S.onBeforeRender(M,X,ie,te,K,xe),S.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(M,X,ie,te,S,xe),K.transparent===!0&&K.side===ai&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,M.renderBufferDirect(ie,X,te,K,S,xe),K.side=vs,K.needsUpdate=!0,M.renderBufferDirect(ie,X,te,K,S,xe),K.side=ai):M.renderBufferDirect(ie,X,te,K,S,xe),S.onAfterRender(M,X,ie,te,K,xe)}function je(S,X,ie){X.isScene!==!0&&(X=Vt);const te=ce.get(S),K=R.state.lights,xe=R.state.shadowsArray,he=K.state.version,Me=Ee.getParameters(S,K.state,xe,X,ie,R.state.lightProbeGridArray),ye=Ee.getProgramCacheKey(Me);let Pe=te.programs;te.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?X.environment:null,te.fog=X.fog;const lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;te.envMap=De.get(S.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&S.envMap===null?X.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",wn),Pe=new Map,te.programs=Pe);let it=Pe.get(ye);if(it!==void 0){if(te.currentProgram===it&&te.lightsStateVersion===he)return mt(S,Me),it}else Me.uniforms=Ee.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,ie,Me),S.onBeforeCompile(Me,M),it=Ee.acquireProgram(Me,ye),Pe.set(ye,it),te.uniforms=Me.uniforms;const _e=te.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(_e.clippingPlanes=Ze.uniform),mt(S,Me),te.needsLights=on(S),te.lightsStateVersion=he,te.needsLights&&(_e.ambientLightColor.value=K.state.ambient,_e.lightProbe.value=K.state.probe,_e.sunLights.value=K.state.sun,_e.sunLightShadows.value=K.state.sunShadow,_e.directionalLights.value=K.state.directional,_e.directionalLightShadows.value=K.state.directionalShadow,_e.spotLights.value=K.state.spot,_e.spotLightShadows.value=K.state.spotShadow,_e.rectAreaLights.value=K.state.rectArea,_e.ltc_1.value=K.state.rectAreaLTC1,_e.ltc_2.value=K.state.rectAreaLTC2,_e.pointLights.value=K.state.point,_e.pointLightShadows.value=K.state.pointShadow,_e.hemisphereLights.value=K.state.hemi,_e.sunShadowMatrix.value=K.state.sunShadowMatrix,_e.sunShadowCascade.value=K.state.sunShadowCascade,_e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,_e.spotLightMatrix.value=K.state.spotLightMatrix,_e.spotLightMap.value=K.state.spotLightMap,_e.pointShadowMatrix.value=K.state.pointShadowMatrix),te.lightProbeGrid=R.state.lightProbeGridArray.length>0,te.currentProgram=it,te.uniformsList=null,it}function nt(S){if(S.uniformsList===null){const X=S.currentProgram.getUniforms();S.uniformsList=Yo.seqWithValue(X.seq,S.uniforms)}return S.uniformsList}function mt(S,X){const ie=ce.get(S);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Lt(S,X){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;E.setFromMatrixPosition(X.matrixWorld);for(let ie=0,te=S.length;ie<te;ie++){const K=S[ie];if(K.texture!==null&&K.boundingBox.containsPoint(E))return K}return null}function Xt(S,X,ie,te,K){X.isScene!==!0&&(X=Vt),ue.resetTextureUnits();const xe=X.fog,he=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?X.environment:null,Me=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Dt.workingColorSpace,ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Pe=De.get(te.envMap||he,ye),lt=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,it=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),_e=!!ie.morphAttributes.position,et=!!ie.morphAttributes.normal,Et=!!ie.morphAttributes.color;let Ct=Li;te.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ct=M.toneMapping);const St=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,qt=St!==void 0?St.length:0,Ge=ce.get(te),tn=R.state.lights;if(dt===!0&&(Ft===!0||S!==V)){const It=S===V&&te.id===k;Ze.setState(te,S,It)}let ct=!1;te.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==tn.state.version||Ge.outputColorSpace!==Me||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==Pe||te.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Ze.numPlanes||Ge.numIntersection!==Ze.numIntersection)||Ge.vertexAlphas!==lt||Ge.vertexTangents!==it||Ge.morphTargets!==_e||Ge.morphNormals!==et||Ge.morphColors!==Et||Ge.toneMapping!==Ct||Ge.morphTargetsCount!==qt||!!Ge.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(ct=!0):(ct=!0,Ge.__version=te.version);let Wt=Ge.currentProgram;ct===!0&&(Wt=je(te,X,K),D&&te.isNodeMaterial&&D.onUpdateProgram(te,Wt,Ge));let dn=!1,bt=!1,Qt=!1;const At=Wt.getUniforms(),Zt=Ge.uniforms;if(w.useProgram(Wt.program)&&(dn=!0,bt=!0,Qt=!0),te.id!==k&&(k=te.id,bt=!0),Ge.needsLights){const It=Lt(R.state.lightProbeGridArray,K);Ge.lightProbeGrid!==It&&(Ge.lightProbeGrid=It,bt=!0)}if(dn||V!==S){w.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),At.setValue(Q,"projectionMatrix",S.projectionMatrix),At.setValue(Q,"viewMatrix",S.matrixWorldInverse);const kn=At.map.cameraPosition;kn!==void 0&&kn.setValue(Q,Gt.setFromMatrixPosition(S.matrixWorld)),G.logarithmicDepthBuffer&&At.setValue(Q,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(Q,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,bt=!0,Qt=!0)}if(Ge.needsLights&&(tn.state.sunShadowMap.length>0&&At.setValue(Q,"sunShadowMap",tn.state.sunShadowMap,ue),tn.state.directionalShadowMap.length>0&&At.setValue(Q,"directionalShadowMap",tn.state.directionalShadowMap,ue),tn.state.spotShadowMap.length>0&&At.setValue(Q,"spotShadowMap",tn.state.spotShadowMap,ue),tn.state.pointShadowMap.length>0&&At.setValue(Q,"pointShadowMap",tn.state.pointShadowMap,ue)),K.isSkinnedMesh){At.setOptional(Q,K,"bindMatrix"),At.setOptional(Q,K,"bindMatrixInverse");const It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),At.setValue(Q,"boneTexture",It.boneTexture,ue))}K.isBatchedMesh&&(At.setOptional(Q,K,"batchingTexture"),At.setValue(Q,"batchingTexture",K._matricesTexture,ue),At.setOptional(Q,K,"batchingIdTexture"),At.setValue(Q,"batchingIdTexture",K._indirectTexture,ue),At.setOptional(Q,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(Q,"batchingColorTexture",K._colorsTexture,ue));const Bn=ie.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Z.update(K,ie,Wt),(bt||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,At.setValue(Q,"receiveShadow",K.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&X.environment!==null&&(Zt.envMapIntensity.value=X.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=vx()),bt){if(At.setValue(Q,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&jt(Zt,Qt),xe&&te.fog===!0&&Ye.refreshFogUniforms(Zt,xe),Ye.refreshMaterialUniforms(Zt,te,J,q,R.state.transmissionRenderTarget[S.id]),Ge.needsLights&&Ge.lightProbeGrid){const It=Ge.lightProbeGrid;Zt.probesSH.value=It.texture,Zt.probesMin.value.copy(It.boundingBox.min),Zt.probesMax.value.copy(It.boundingBox.max),Zt.probesResolution.value.copy(It.resolution)}Yo.upload(Q,nt(Ge),Zt,ue)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Yo.upload(Q,nt(Ge),Zt,ue),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(Q,"center",K.center),At.setValue(Q,"modelViewMatrix",K.modelViewMatrix),At.setValue(Q,"normalMatrix",K.normalMatrix),At.setValue(Q,"modelMatrix",K.matrixWorld),te.uniformsGroups!==void 0){const It=te.uniformsGroups;for(let kn=0,xi=It.length;kn<xi;kn++){const qr=It[kn];Se.update(qr,Wt),Se.bind(qr,Wt)}}return Wt}function jt(S,X){S.ambientLightColor.needsUpdate=X,S.lightProbe.needsUpdate=X,S.sunLights.needsUpdate=X,S.sunLightShadows.needsUpdate=X,S.directionalLights.needsUpdate=X,S.directionalLightShadows.needsUpdate=X,S.pointLights.needsUpdate=X,S.pointLightShadows.needsUpdate=X,S.spotLights.needsUpdate=X,S.spotLightShadows.needsUpdate=X,S.rectAreaLights.needsUpdate=X,S.hemisphereLights.needsUpdate=X}function on(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,X,ie){const te=ce.get(S);te.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ce.get(S.texture).__webglTexture=X,ce.get(S.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ie,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,X){const ie=ce.get(S);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(S,X=0,ie=0){B=S,F=X,b=ie;let te=null,K=!1,xe=!1;if(S){const Me=ce.get(S);if(Me.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(Q.FRAMEBUFFER,Me.__webglFramebuffer),z.copy(S.viewport),oe.copy(S.scissor),ae=S.scissorTest,w.viewport(z),w.scissor(oe),w.setScissorTest(ae),k=-1;return}else if(Me.__webglFramebuffer===void 0)ue.setupRenderTarget(S);else if(Me.__hasExternalTextures)ue.rebindTextures(S,ce.get(S.texture).__webglTexture,ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const lt=S.depthTexture;if(Me.__boundDepthTexture!==lt){if(lt!==null&&ce.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(S)}}const ye=S.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(xe=!0);const Pe=ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[X])?te=Pe[X][ie]:te=Pe[X],K=!0):S.samples>0&&ue.useMultisampledRTT(S)===!1?te=ce.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?te=Pe[ie]:te=Pe,z.copy(S.viewport),oe.copy(S.scissor),ae=S.scissorTest}else z.copy(Ie).multiplyScalar(J).floor(),oe.copy(vt).multiplyScalar(J).floor(),ae=zt;if(ie!==0&&(te=I),w.bindFramebuffer(Q.FRAMEBUFFER,te)&&w.drawBuffers(S,te),w.viewport(z),w.scissor(oe),w.setScissorTest(ae),K){const Me=ce.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Me.__webglTexture,ie)}else if(xe){const Me=X;for(let ye=0;ye<S.textures.length;ye++){const Pe=ce.get(S.textures[ye]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,ie,Me)}}else if(S!==null&&ie!==0){const Me=ce.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Me.__webglTexture,ie)}k=-1};function ln(S){const X=ce.get(S);return(X.__readFormat!==S.format||X.__readType!==S.type)&&(X.__readFormat=S.format,X.__readType=S.type,X.__formatReadable=G.textureFormatReadable(S.format),X.__typeReadable=G.textureTypeReadable(S.type)),X}this.readRenderTargetPixels=function(S,X,ie,te,K,xe,he,Me=0){if(!(S&&S.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){w.bindFramebuffer(Q.FRAMEBUFFER,ye);try{const Pe=S.textures[Me],lt=Pe.format,it=Pe.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Me);const _e=ln(Pe);if(_e.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=S.width-te&&ie>=0&&ie<=S.height-K&&Q.readPixels(X,ie,te,K,ke.convert(lt),ke.convert(it),xe)}finally{const Pe=B!==null?ce.get(B).__webglFramebuffer:null;w.bindFramebuffer(Q.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,X,ie,te,K,xe,he,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye)if(X>=0&&X<=S.width-te&&ie>=0&&ie<=S.height-K){w.bindFramebuffer(Q.FRAMEBUFFER,ye);const Pe=S.textures[Me],lt=Pe.format,it=Pe.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Me);const _e=ln(Pe);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,et),Q.bufferData(Q.PIXEL_PACK_BUFFER,xe.byteLength,Q.STREAM_READ),Q.readPixels(X,ie,te,K,ke.convert(lt),ke.convert(it),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Et=B!==null?ce.get(B).__webglFramebuffer:null;w.bindFramebuffer(Q.FRAMEBUFFER,Et);const Ct=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await p0(Q,Ct,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,et),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,xe),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(et),Q.deleteSync(Ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,X=null,ie=0){const te=Math.pow(2,-ie),K=Math.floor(S.image.width*te),xe=Math.floor(S.image.height*te),he=X!==null?X.x:0,Me=X!==null?X.y:0;ue.setTexture2D(S,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ie,0,0,he,Me,K,xe),w.unbindTexture()},this.copyTextureToTexture=function(S,X,ie=null,te=null,K=0,xe=0){let he,Me,ye,Pe,lt,it,_e,et,Et;const Ct=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(ie!==null)he=ie.max.x-ie.min.x,Me=ie.max.y-ie.min.y,ye=ie.isBox3?ie.max.z-ie.min.z:1,Pe=ie.min.x,lt=ie.min.y,it=ie.isBox3?ie.min.z:0;else{const Zt=Math.pow(2,-K);he=Math.floor(Ct.width*Zt),Me=Math.floor(Ct.height*Zt),S.isDataArrayTexture?ye=Ct.depth:S.isData3DTexture?ye=Math.floor(Ct.depth*Zt):ye=1,Pe=0,lt=0,it=0}te!==null?(_e=te.x,et=te.y,Et=te.z):(_e=0,et=0,Et=0);const St=ke.convert(X.format),qt=ke.convert(X.type);let Ge;X.isData3DTexture?(ue.setTexture3D(X,0),Ge=Q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ue.setTexture2DArray(X,0),Ge=Q.TEXTURE_2D_ARRAY):(ue.setTexture2D(X,0),Ge=Q.TEXTURE_2D),w.activeTexture(Q.TEXTURE0),w.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,X.flipY),w.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),w.pixelStorei(Q.UNPACK_ALIGNMENT,X.unpackAlignment);const tn=w.getParameter(Q.UNPACK_ROW_LENGTH),ct=w.getParameter(Q.UNPACK_IMAGE_HEIGHT),Wt=w.getParameter(Q.UNPACK_SKIP_PIXELS),dn=w.getParameter(Q.UNPACK_SKIP_ROWS),bt=w.getParameter(Q.UNPACK_SKIP_IMAGES);w.pixelStorei(Q.UNPACK_ROW_LENGTH,Ct.width),w.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ct.height),w.pixelStorei(Q.UNPACK_SKIP_PIXELS,Pe),w.pixelStorei(Q.UNPACK_SKIP_ROWS,lt),w.pixelStorei(Q.UNPACK_SKIP_IMAGES,it);const Qt=S.isDataArrayTexture||S.isData3DTexture,At=X.isDataArrayTexture||X.isData3DTexture;if(S.isDepthTexture){const Zt=ce.get(S),Bn=ce.get(X),It=ce.get(Zt.__renderTarget),kn=ce.get(Bn.__renderTarget);w.bindFramebuffer(Q.READ_FRAMEBUFFER,It.__webglFramebuffer),w.bindFramebuffer(Q.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let xi=0;xi<ye;xi++)Qt&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(S).__webglTexture,K,it+xi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(X).__webglTexture,xe,Et+xi)),Q.blitFramebuffer(Pe,lt,he,Me,_e,et,he,Me,Q.DEPTH_BUFFER_BIT,Q.NEAREST);w.bindFramebuffer(Q.READ_FRAMEBUFFER,null),w.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||ce.has(S)){const Zt=ce.get(S),Bn=ce.get(X);w.bindFramebuffer(Q.READ_FRAMEBUFFER,U),w.bindFramebuffer(Q.DRAW_FRAMEBUFFER,C);for(let It=0;It<ye;It++)Qt?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Zt.__webglTexture,K,it+It):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Zt.__webglTexture,K),At?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Bn.__webglTexture,xe,Et+It):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Bn.__webglTexture,xe),K!==0?Q.blitFramebuffer(Pe,lt,he,Me,_e,et,he,Me,Q.COLOR_BUFFER_BIT,Q.NEAREST):At?Q.copyTexSubImage3D(Ge,xe,_e,et,Et+It,Pe,lt,he,Me):Q.copyTexSubImage2D(Ge,xe,_e,et,Pe,lt,he,Me);w.bindFramebuffer(Q.READ_FRAMEBUFFER,null),w.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else At?S.isDataTexture||S.isData3DTexture?Q.texSubImage3D(Ge,xe,_e,et,Et,he,Me,ye,St,qt,Ct.data):X.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ge,xe,_e,et,Et,he,Me,ye,St,Ct.data):Q.texSubImage3D(Ge,xe,_e,et,Et,he,Me,ye,St,qt,Ct):S.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,xe,_e,et,he,Me,St,qt,Ct.data):S.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,xe,_e,et,Ct.width,Ct.height,St,Ct.data):Q.texSubImage2D(Q.TEXTURE_2D,xe,_e,et,he,Me,St,qt,Ct);w.pixelStorei(Q.UNPACK_ROW_LENGTH,tn),w.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ct),w.pixelStorei(Q.UNPACK_SKIP_PIXELS,Wt),w.pixelStorei(Q.UNPACK_SKIP_ROWS,dn),w.pixelStorei(Q.UNPACK_SKIP_IMAGES,bt),xe===0&&X.generateMipmaps&&Q.generateMipmap(Ge),w.unbindTexture()},this.initRenderTarget=function(S){ce.get(S).__webglFramebuffer===void 0&&ue.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ue.setTextureCube(S,0):S.isData3DTexture?ue.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ue.setTexture2DArray(S,0):ue.setTexture2D(S,0),w.unbindTexture()},this.resetState=function(){F=0,b=0,B=null,w.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const Ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Mx=new va(-1,1,1,-1,0,1);class yx extends hn{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}}const Sx=new yx;class ya{constructor(e){this._mesh=new ut(Sx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bx extends lr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ya(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Uu extends lr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class wx extends lr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new tt);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bx(Ko),this.copyPass.material.blending=Pi,this.timer=new gm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uu!==void 0&&(o instanceof Uu?i=!0:o instanceof wx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Tx extends lr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Ax={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ir extends lr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new tt(e.x,e.y):new tt(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const d=new Ln(r,o,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+l,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Ln(r,o,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+l,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=Ax;this.highPassUniforms=ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(Ko.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,premultipliedAlpha:!0,blending:ea,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new ya(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,h=a+c;s.push((o*a+(o+1)*c)/h),r.push(h)}return new vn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ir.BlurDirectionX=new tt(1,0);ir.BlurDirectionY=new tt(0,1);const Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Cx extends lr{constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(Lo.uniforms),this.material=new uf({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new ya(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Mr=new $;function oi(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Mr.copy(e),Mr[i]=0,Mr.normalize();const h=.5*o/(o+a),l=1-Mr.angleTo(n)/c;return Math.sign(Mr[t])===1?l*h:a/(o+a)+h+h*(1-l)}class dh extends $n{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new $,h=new $,l=new $(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new $,p=.5/o;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(c.fromArray(d,m),h.copy(c),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),d[m+0]=l.x*Math.sign(c.x)+h.x*r,d[m+1]=l.y*Math.sign(c.y)+h.y*r,d[m+2]=l.z*Math.sign(c.z)+h.z*r,u[m+0]=h.x,u[m+1]=h.y,u[m+2]=h.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[y+0]=oi(_,h,"z","y",r,i),f[y+1]=1-oi(_,h,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-oi(_,h,"z","y",r,i),f[y+1]=1-oi(_,h,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-oi(_,h,"x","z",r,e),f[y+1]=oi(_,h,"z","x",r,i);break;case 3:_.set(0,-1,0),f[y+0]=1-oi(_,h,"x","z",r,e),f[y+1]=1-oi(_,h,"z","x",r,i);break;case 4:_.set(0,0,1),f[y+0]=1-oi(_,h,"x","y",r,e),f[y+1]=1-oi(_,h,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=oi(_,h,"x","y",r,e),f[y+1]=1-oi(_,h,"y","x",r,t);break}}static fromJSON(e){return new dh(e.width,e.height,e.depth,e.segments,e.radius)}}const Nu=new Map,fh=new WeakSet,Rx=n=>fh.has(n);function se(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,e,t,i,s,r].join("|");let a=Nu.get(o);return a||(a=new vi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Je(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),fh.add(a),Nu.set(o,a)),a}function re(n,e,t,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),o=r>.002?new dh(n,e,t,2,r):new $n(n,e,t);return o.translate(0,e/2,0),new ut(o,i)}function rt(n,e,t,i,s=28){const r=new Xn(n,e,t,s);return r.translate(0,t/2,0),new ut(r,i)}function W(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function sr(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Fu=2.4;function Sa(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new bs(t);return i.wrapS=i.wrapT=ta,i.colorSpace=gn,i.anisotropy=8,i}function ba(n,e){const t=new Je(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Ou(n){return Sa(1024,(e,t)=>{const i=sr(n.length*97+n.charCodeAt(3)),s=16,r=t/s;for(let o=0;o<s;o++){let a=-i()*t*.5;for(;a<t;){const c=t*(.35+i()*.35);e.fillStyle=ba(n,(i()-.5)*.09),e.fillRect(a,o*r,c,r),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,o*r,1.5,r),e.strokeStyle="rgba(0,0,0,0.05)";for(let h=0;h<3;h++){const l=o*r+i()*r;e.beginPath(),e.moveTo(a,l),e.lineTo(a+c,l+(i()-.5)*3),e.stroke()}a+=c}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,o*r,t,1.5)}})}function Bu(n,e,t){return Sa(512,(i,s)=>{const r=sr(e*31+n.charCodeAt(2)),o=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let c=0;c<e;c++)i.fillStyle=ba(n,(r()-.5)*.05),i.fillRect(a*o+2,c*o+2,o-4,o-4)})}function Px(){return Sa(512,(n,e)=>{const t=sr(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,r=e/i;for(let o=0;o<i;o++){const a=o%2?s/2:0;for(let c=-s;c<e+s;c+=s)n.fillStyle=ba("#9b958c",(t()-.5)*.08),n.fillRect(c+a+1.5,o*r+1.5,s-3,r-3)}})}function Lx(){return Sa(512,(n,e)=>{const t=sr(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=ba("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}const ku={paving:Px,grass:Lx,oak:()=>Ou("#c7a47c"),walnut:()=>Ou("#94705a"),tile:()=>Bu("#d5dade",4,"#aab0b8"),stone:()=>Bu("#a2a7ae",3,"#7c828b")},Do=new Map;function Dx(n){const e=ku[n]?n:"oak";return Do.has(e)||(Do.set(e,new vi({map:ku[e](),roughness:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"?.95:.75})),fh.add(Do.get(e))),Do.get(e)}function Ix(n,e){const t=new Ii(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Fu,i.getZ(o)/Fu);const r=new ut(t,Dx(e));return r.receiveShadow=!0,r}const Ks=.2,bf=.1,zu=.14,$s=1e-4,Hu=.15,Gu=.05,Ux=.28,yr=n=>Math.round(n*1e3);function Nx(n){const e=new Map,t=(a,c)=>{const h=`${a}:${yr(c)}`;return e.has(h)||e.set(h,{axis:a,c,edges:[],openings:[]}),e.get(h)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const c=a.from[1]===a.to[1],h=c?`x:${yr(a.from[1])}`:`z:${yr(a.from[0])}`,l=e.get(h);if(!l)continue;const d=c?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];l.openings.push({...a,a:Math.min(...d),b:Math.max(...d)})}const i=[];for(const a of e.values()){const c=[...new Set([...a.edges,...a.openings].flatMap(l=>[yr(l.a),yr(l.b)]))].sort((l,d)=>l-d).map(l=>l/1e3),h=[];for(let l=0;l<c.length-1;l++){const d=(c[l]+c[l+1])/2,u=a.edges.filter(_=>_.a<d&&d<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:c[l],b:c[l+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<d&&d<_.b)||null},g=h[h.length-1];g&&Math.abs(g.b-f.a)<$s&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:h.push(f)}h.forEach((l,d)=>{l.freeA=!(h[d-1]&&Math.abs(h[d-1].b-l.a)<$s),l.freeB=!(h[d+1]&&Math.abs(h[d+1].a-l.b)<$s)}),i.push(...h)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Ks:bf)/2,o=(a,c)=>i.filter(h=>h.axis!==a.axis&&s(h)&&Math.abs(h.c-c)<$s&&h.a-$s<=a.c&&a.c<=h.b+$s);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function Fx(n){const e=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[c,h,l,d,u,f]of a){const g=u==="h"?h:c;let _=[[u==="h"?c:h,u==="h"?l:d]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:f<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[y,N]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([E,A])=>[[E,Math.min(A,y)],[Math.max(E,N),A]].filter(([R,O])=>O-R>1e-6))}for(const[p,m]of _)e.push(u==="h"?[p,g,m,g]:[g,p,g,m])}}return e}function Ox(n,e=n.levels[0]){const t=new Bt,i=[],s=e.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(M=>M.level===e.id),a=n.openings.filter(M=>M.level===e.id),{minX:c,minZ:h,maxX:l,maxZ:d}=e.bounds;if(e.elevation===0){const M=re(l-c+.7,.3,d-h+.7,se("#141927",{rough:.9}),{r:.12});W(M,(c+l)/2,-.305,(h+d)/2),M.receiveShadow=!0,t.add(M)}else{const M=se("#1d2232",{rough:.9});for(const T of o){const D=re(T.w+Ks,Qo-.01,T.d+Ks,M,{r:0});W(D,T.x+T.w/2,-Qo,T.z+T.d/2),D.receiveShadow=!0,t.add(D)}}for(const M of o){const T=Ix(M,M.floor);T.userData={kind:"room",id:M.id},i.push(T),t.add(T)}const u=new ci({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ai}),f=r+.06;for(const M of new Set(o.filter(T=>T.active===!1).map(T=>T.id))){const T=o.filter(D=>D.id===M);for(const D of T){const I=new ut(new Ii(D.w,D.d),u);I.rotation.x=-Math.PI/2,I.position.set(D.x+D.w/2,f+.002,D.z+D.d/2),I.renderOrder=5,t.add(I)}for(const[D,I,U,C]of Fx(T)){const F=Math.hypot(U-D,C-I),b=new ut(new Ii(F,f),u);b.position.set((D+U)/2,f/2+.002,(I+C)/2),I===C?b.rotation.y=0:b.rotation.y=Math.PI/2,b.renderOrder=5,t.add(b)}}const g=se("#e7e3db",{rough:.95}),_=se("#262b3a",{rough:.8}),p=[g,g,_,g,g,g],m=new ci({colorWrite:!1,depthWrite:!1}),y=new vi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),N=se("#2c3142",{rough:.6}),E=(M,T,D,I,U,C,F=p,b=t)=>{const B=D-T,k=M.axis==="x"?new $n(B,U-I,C):new $n(C,U-I,B),V=new ut(k,F),z=(T+D)/2;return V.position.set(M.axis==="x"?z:M.c,(I+U)/2,M.axis==="x"?M.c:z),V.castShadow=V.receiveShadow=!0,b.add(V),V},A=new Map,R=(M,T)=>{const D=`${M},${T}`;if(!A.has(D)){const I={nx:M,nz:T,tall:new Bt,curb:new Bt,near:null,up:1};t.add(I.tall,I.curb),A.set(D,I)}return A.get(D)},O=o.filter(M=>!M.outdoor);for(const M of Nx({roomParts:O,openings:a})){const T=M.kind==="exterior",D=T?Ks:bf,I=M.a-M.extA,U=M.b+M.extB,C=M.opening?.type;let F=t;if(T&&C!=="open"){const B=(k,V)=>{const z=E(M,I,U,k,V,D+.02,m,t);z.receiveShadow=!1};C==="window"?(B(0,M.opening.sill),B(Math.min(M.opening.head,s),s+.05)):B(0,s+.05)}if(T){const B=R(M.axis==="z"?-M.inside:0,M.axis==="x"?-M.inside:0);C!=="door"&&E(M,I,U,0,zu,D,p,B.curb),F=B.tall}if(C==="door"||C==="open")continue;const b=T?s:r;if(C==="window"&&T){const{sill:B,head:k}=M.opening;E(M,I,U,0,B,D,p,F),E(M,I,U,Math.min(k,s),s,D,p,F);const V=E(M,I,U,B,k,.03,y,F);V.castShadow=!1;const z=.05,oe=[[I,I+z,B,k],[U-z,U,B,k],[I,U,B,B+z],[I,U,k-z,k]];U-I>1.2&&oe.push([(I+U)/2-z/2,(I+U)/2+z/2,B,k]);for(const[ae,Le,Fe,We]of oe)E(M,ae,Le,Fe,We,.07,N,F);continue}C!=="window"&&(E(M,I,U,0,b,D,p,F),!T&&r<s&&(E(M,I,U,r,s,.04,m).receiveShadow=!1))}for(const M of O){const T=new ut(new $n(M.w+Ks,.06,M.d+Ks),m);T.position.set(M.x+M.w/2,s+.03,M.z+M.d/2),T.castShadow=!0,t.add(T)}const x=zu/s,v=M=>{const T=M.up===0;M.curb.visible=T,M.tall.visible=!T,M.tall.scale.y=x+(1-x)*M.up*M.up*(3-2*M.up)};return{group:t,floors:i,glass:y,view(M,T){for(const D of A.values()){const I=D.nx*M+D.nz*T;D.near===null?(D.near=I>Hu,D.up=D.near?0:1,v(D)):D.near=I>Hu+(D.near?-Gu:Gu)}},update(M){let T=!1,D=!1;for(const I of A.values()){const U=I.near?0:1;if(I.up===U)continue;const C=M/Ux;I.up=U>I.up?Math.min(U,I.up+C):Math.max(U,I.up-C),v(I),I.up===U?D=!0:T=!0}return T?"moving":D?"stopped":null}}}const hs="#a98459",Xs="#5a4334",Qi="#eceae5",bn="#1b1c21",Sr="#9a9fa8",cn=(...n)=>{const e=new Bt;return e.add(...n.flat().filter(Boolean)),e};function Zo(n,e=.75){return`#${new Je(n).multiplyScalar(e).getHexString()}`}function wi(n,e,t,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const c of[-1,1])o.push(W(rt(r,r*.8,t,i,10),a*(n/2-s),0,c*(e/2-s)));return o}function Vu(n,e,t,i){const s=se(t,{rough:1}),r=se(Zo(t,.82),{rough:1}),o=.2,a=n-o*2,c=[...wi(n,e,.1,se(bn,{rough:.5}),.08),W(re(n,.2,e,r,{r:.05}),0,.1,0),W(re(a,.52,.24,r,{r:.09}),0,.3,-e/2+.12)];for(const l of[-1,1])c.push(W(re(o,.36,e,r,{r:.08}),l*(n/2-o/2),.3,0));const h=a/i;for(let l=0;l<i;l++){const d=-a/2+h*(l+.5);c.push(W(re(h-.02,.17,e-.3,s,{r:.06}),d,.3,.1));const u=W(re(h-.04,.36,.16,s,{r:.07}),d,.46,-e/2+.3);u.rotation.x=-.14,c.push(u)}return cn(c)}function Wu(n=bn){const e=se(n,{rough:.7}),t=W(re(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,cn(...wi(.42,.42,.44,e,.04,.015),W(re(.44,.05,.44,e,{r:.02}),0,.42,0),t)}function us(n,e,t,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(W(re(.008,e,.006,r,{r:0}),-n/2+n/s*a,t,i));return o}const wf={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=cn(W(re(n[0],.016,n[1],se(e,{rough:1}),{r:.006}),0,0,0),W(re(n[0]-.24,.018,n[1]-.24,se(Zo(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Vu(n,.95,e,n>2?3:2),i=W(re(.36,.36,.12,se("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Vu(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=se(hs,{rough:.6});return cn(W(re(n,.04,.58,e,{r:.015}),0,.36,0),W(re(n-.16,.02,.44,se(bn,{rough:.5}),{r:.008}),0,.14,0),...wi(n,.58,.36,se(bn,{rough:.5}),.07,.015),W(re(.24,.035,.17,se("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),W(rt(.05,.04,.09,se(Qi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new vi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return cn(W(re(n,.36,.4,se(Xs,{rough:.6}),{r:.015}),0,.1,0),...wi(n,.4,.1,se(bn),.08,.015),...us(n,.3,.13,.2,3,se(bn)),W(re(e+.03,t+.03,.035,se(bn,{rough:.4}),{r:.008}),0,.72,-.15),W(re(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),W(re(.5,.07,.09,se("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return cn(W(re(n,.36,.4,se(Xs,{rough:.6}),{r:.015}),0,.1,0),...wi(n,.4,.1,se(bn),.08,.015),...us(n,.3,.13,.2,3,se(bn)))},sideboard({width:n=1.6}){return cn(...wi(n,.42,.16,se(bn),.07,.015),W(re(n,.6,.42,se(hs,{rough:.6}),{r:.015}),0,.16,0),...us(n,.54,.19,.21,4,se(Xs)),W(rt(.07,.05,.26,se("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),W(re(.3,.05,.2,se("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=se("#b48d63",{rough:.55}),s=cn(W(re(n,.05,.95,i,{r:.02}),0,.71,0),...wi(n,.95,.71,se(bn,{rough:.5}),.1,.028),W(rt(.16,.1,.07,se(Qi,{rough:.4})),0,.76,0)),r=Math.ceil(e/2);for(let o=0;o<e;o++){const a=o<r?1:-1,c=o<r?o:o-r,h=o<r?r:e-r,l=Wu("#2b2e37");l.position.set(-n/2+n/h*(c+.5),0,a*(.95/2+.12)),l.rotation.y=a>0?Math.PI:0,s.add(l)}return s},island({width:n=2,stools:e=3}){const t=cn(W(re(n-.12,.88,.62,se("#39424f",{rough:.7}),{r:.015}),0,0,-.04),W(re(n,.05,.86,se("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(cn(W(rt(.16,.16,.012,se(bn,{rough:.4})),s,0,.62),W(rt(.015,.015,.64,se(Sr,{rough:.3,metal:.8}),10),s,0,.62),W(rt(.17,.15,.05,se("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=se("#e4e1da",{rough:.6}),i=se("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=cn(W(re(n,.86,.6,t,{r:.008}),0,0,0),...us(n,.78,.06,.3,s,i),W(re(n+.02,.04,.63,se("#33363d",{rough:.35}),{r:.008}),0,.86,.005),W(re(.58,.012,.5,se("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),W(re(.5,.012,.38,se(Sr,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),W(rt(.015,.015,.24,se(Sr,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&r.add(W(re(n,.72,.35,t,{r:.008}),0,1.48,-.125),...us(n,.66,1.51,.05,s,i),W(re(.7,.1,.42,se("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=se("#c5c9d0",{rough:.35,metal:.5});return cn(W(re(.7,1.92,.68,n,{r:.025}),0,0,0),W(re(.66,.008,.005,se("#7c8088"),{r:0}),0,1.25,.34),W(re(.02,.5,.03,se("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),W(re(.02,.4,.03,se("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=se("#f1efea",{rough:1}),s=cn(W(re(n+.1,.26,2.1+.04,se(Xs,{rough:.7}),{r:.03}),0,.04,0),W(re(n+.16,1.02,.1,se(Zo(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),W(re(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),W(re(n+.05,.13,2.1*.63,se(e,{rough:1}),{r:.06}),0,.4,2.1*.17),W(re(n+.06,.05,.3,se(Zo(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=W(re(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return cn(W(re(.46,.44,.4,se(hs,{rough:.6}),{r:.015}),0,.06,0),...wi(.46,.4,.06,se(bn),.06,.014),W(re(.4,.006,.005,se(Xs),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=cn(...wi(n,.45,.1,se(bn),.06,.015),W(re(n,.74,.45,se(Qi,{rough:.6}),{r:.015}),0,.1,0),W(rt(.09,.07,.18,se("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(W(re(n-.06,.006,.005,se("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=sr(Math.round(n*1e3)),t=[se("#3f7d52",{rough:.9}),se("#4f9462",{rough:.9}),se("#35694a",{rough:.9})],i=cn(W(rt(.17,.12,.3,se("#d7d0c4",{rough:.8})),0,0,0),W(rt(.15,.15,.02,se("#3a2c22",{rough:1})),0,.285,0),W(rt(.015,.02,n*.55,se("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),c=.28*Math.sin(Math.PI*(.25+o*.7)),h=e()*Math.PI*2,l=new ut(new lh(.13+e()*.1,1),t[r%3]);l.position.set(Math.cos(h)*c*e(),a,Math.sin(h)*c*e()),l.scale.y=.75+e()*.3,i.add(l)}return i},vanity({width:n=1}){const e=new vi({color:"#b9c7dc",roughness:.12,metalness:.9});return cn(W(re(n,.62,.48,se(hs,{rough:.6}),{r:.012}),0,.2,0),...us(n,.56,.23,.24,2,se(Xs)),W(re(n+.03,.04,.5,se(Qi,{rough:.25}),{r:.012}),0,.82,0),W(rt(.19,.15,.1,se(Qi,{rough:.2})),0,.86,.02),W(rt(.012,.012,.2,se(Sr,{rough:.2,metal:.9}),10),0,.86,-.18),W(re(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return cn(W(re(1.7,.56,.78,se(Qi,{rough:.25}),{r:.1}),0,0,0),W(re(1.5,.02,.58,se("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),W(rt(.014,.014,.2,se(Sr,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=se(Qi,{rough:.25}),e=W(rt(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=W(rt(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,cn(W(re(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4}){const e=Wu("#2b2e37");return e.position.z=.5,e.rotation.y=Math.PI,cn(W(re(n,.04,.65,se(hs,{rough:.55}),{r:.012}),0,.72,0),...wi(n,.65,.72,se(bn),.06,.02),W(re(.56,.34,.025,se(bn,{rough:.3}),{r:.008}),0,.86,-.18),W(re(.2,.1,.12,se(bn),{r:.008}),0,.76,-.18),e)},wardrobe({width:n=1.6,height:e=2.1}){return cn(W(re(n,e,.6,se(Qi,{rough:.6}),{r:.015}),0,0,0),...us(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),se("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=sr(Math.round(n*100+e*7)),i=se(hs,{rough:.6}),s=cn(W(re(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(W(re(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(e/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const c=(e-.03)*(a/r);if(s.add(W(re(n,.03,.32,i,{r:0}),0,c,0)),a===r)break;let h=-n/2+.06;for(;h<n/2-.12;){const l=.03+t()*.04,d=.2+t()*.1;s.add(W(re(l,d,.2,se(o[Math.floor(t()*o.length)],{rough:.9}),{r:0}),h+l/2,c+.03,0)),h+=l+.004,t()<.12&&(h+=.12)}}return s},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,r=e/i,o=se("#d9d4cb",{rough:.9}),a=se(hs,{rough:.6}),c=new Bt;for(let f=0;f<i;f++){const g=e/2-r*(f+.5);c.add(W(re(n,s*f+s-.03,r,o,{r:0}),0,0,g)),c.add(W(re(n+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const h=se(bn,{rough:.5}),l=Math.atan2(t,e),d=Math.hypot(t,e),u=W(re(.04,.04,d,h,{r:.015}),n/2-.03,t/2+.9,0);u.rotation.x=l,c.add(u);for(const f of[.1,.5,.9])c.add(W(re(.025,.9,.025,h,{r:0}),n/2-.03,t*f,e/2-e*f));return c}},ca=Object.keys(wf);function Bx(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];default:return[.6,.6]}}function kx(n){const e=new Bt;for(const t of n){const i=wf[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=$i.degToRad(t.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),e.add(s)}return e}const hl=n=>n==null?[]:Array.isArray(n)?n:[n],ul=n=>n.split(".")[1]||"",zx=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Hx={s:1,sec:1,min:60,h:3600};function $u(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Gx(n){const e=Dn(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},r=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&r.set(m.device_id,[...r.get(m.device_id)||[],p]);const o=p=>s[p]?.device_id?r.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,c=new Map,h=Object.keys(i).filter(p=>p.startsWith("automation.")),l=await Promise.all(h.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let d=null;if(l.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{d=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{d=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:d?.get(p)||null,g=p=>hl(p).map(f).filter(Boolean),_=(p,m)=>{const y=p.action??p.service;return typeof y=="string"&&/\.turn_off$/.test(y)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of l){if(!m)continue;const y=hl(m.actions??m.action).filter(N=>N&&N.enabled!==!1);for(const N of hl(m.triggers??m.trigger)){if(!N||N.enabled===!1)continue;const E=N.trigger??N.platform;if(E==="state"&&String(N.to)==="on"||E==="device"&&N.type==="turned_on")for(const R of g(N.entity_id)){const O=y.findIndex(M=>_(M,R));if(O<0)continue;const x=$u(N.for);let v=null;if(x)v={mode:"for",delay:x};else{const M=y.slice(0,O).filter(T=>T.delay!=null).reduce((T,D)=>T+($u(D.delay)??NaN),0);M>0&&(v={mode:"delay",delay:M})}v&&c.set(R,[...c.get(R)||[],{...v,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const y=o(m),N=ul(m),E=(M,T)=>y.find(D=>a(D)===M)||(i[T]?T:null),A={entity:m,autos:c.get(m)||[]},R=E("auto_off_at",`sensor.${N}_auto_off_at`);R&&(A.tplink={at:R,enabled:E("auto_off_enabled",`switch.${N}_auto_off_enabled`),minutes:E("auto_off_minutes",`number.${N}_turn_off_in`)});const O=y.filter(M=>M.startsWith("number.")&&/timer|countdown/i.test(`${M} ${s[M]?.name||""}`)),x=(M,T)=>{let D=0;for(;D<M.length&&M[D]===T[D];)D++;return D},v=O.sort((M,T)=>x(ul(T),N)-x(ul(M),N))[0];v&&(A.countdown=v),(A.tplink||A.countdown||A.autos.length)&&t.set(p.id,A)}return t}function Vx(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!zx(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const c=Date.parse(e[n.tplink.at]?.state),h=Number(e[n.tplink.minutes]?.state);c>t&&r.push({ends:c,total:Number.isFinite(h)&&h>0?h*60:0,how:"Auto-off"})}if(n.countdown){const c=e[n.countdown],h=Number(c?.state)*(Hx[c?.attributes?.unit_of_measurement]||1);if(h>0){const l=Date.parse(c.last_updated)+h*1e3,d=i.get(n.countdown),u=d&&d.since===s.last_changed?Math.max(d.total,h):h;i.set(n.countdown,{since:s.last_changed,total:u}),l>t&&r.push({ends:l,total:u,how:"Timer"})}}for(const c of n.autos){const h=e[c.automation];if(!h||h.state!=="on")continue;let l=null;if(c.mode==="for")l=Date.parse(s.last_changed)+c.delay*1e3;else if(h.attributes?.current>0){const d=Date.parse(h.attributes.last_triggered);d>=Date.parse(s.last_changed)-1e4&&(l=d+c.delay*1e3)}l>t&&r.push({ends:l,total:c.delay,how:c.name})}if(!r.length)return null;const o=r.sort((c,h)=>c.ends-h.ends)[0],a=(o.ends-t)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function Ef(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Wx(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function dl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function $x(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await Gx(n)}catch{s=new Map}o||e?.(s)};a();const c=setInterval(a,600*1e3),h=setInterval(()=>{const l=Dn()?.states;if(!l||!s.size)return;const d=new Map;for(const[u,f]of s){const g=Vx(f,l,Date.now(),r);g&&d.set(u,g)}t?.(d)},i);return()=>{o=!0,clearInterval(h),clearInterval(c)}}const Io=128,Xx=.024;function qx(){const n=document.createElement("canvas");n.width=n.height=Io;const e=n.getContext("2d"),t=new bs(n);t.colorSpace=gn;const i=new la(new Wr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(Xx),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),c=Ef(o.left),h=o.left<60,l=`${c}|${Math.round(a*240)}|${h}`;if(l===s)return!1;s=l;const d=Io/2;return e.clearRect(0,0,Io,Io),e.beginPath(),e.arc(d,d,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(d,d,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(d,d,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=h?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${c.length>3?30:36}px system-ui, sans-serif`,e.fillText(c,d,d-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",d,d+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:r}}const Yx=new URL("media/tv-film.mp4",document.baseURI).href;class Kx{constructor(){const e=document.createElement("video");e.src=Yx,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new tm(e),this.texture.colorSpace=gn,this.color=new Je("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,r=0,o=0;for(let c=0;c<i.length;c+=4)s+=i[c],r+=i[c+1],o+=i[c+2];const a=i.length/4;this.color.setRGB(s/a/255,r/a/255,o/a/255,gn).multiplyScalar(1.6)}catch{}}return!0}}const br=[[2200,new Je("#ff9438")],[3e3,new Je("#ffbd7a")],[4200,new Je("#ffe2c2")],[6500,new Je("#dfe9ff")]];function Zx(n,e=new Je){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<br.length-1;i++){const[s,r]=br[i],[o,a]=br[i+1];if(t<=o)return e.copy(r).lerp(a,(t-s)/(o-s))}return e.copy(br[br.length-1][1])}function Jo(n,e=new Je){return n.color?e.set(n.color):Zx(n.temp,e)}const ki="#23262e";function Ut(){return new vi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function qs(n,e){const t=new ff(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function mn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new _a(16777215,0,i,2);return o.position.set(s,e,r),t&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const Jx={ceiling(n,e){const t=n.y??e-.14;return{parts:[W(rt(.012,.012,e-t-.05,se(ki),8),0,t+.05,0)],glow:[W(rt(.27,.27,.055,Ut(),40),0,t,0)],lights:[qs(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ut(new ns(.17,32,20),Ut());return i.position.set(0,t,0),{parts:[W(rt(.006,.006,e-t-.15,se(ki),6),0,t+.15,0),W(rt(.04,.05,.05,se(ki,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[qs(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>W(rt(.055,.045,.1,Ut(),20),s,t-.05,0));return{parts:[W(re(.95,.03,.05,se(ki,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[qs(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=rt(.14,.19,.3,Ut(),32);return{parts:[W(rt(.15,.16,.025,se(ki,{rough:.4,metal:.5})),0,0,0),W(rt(.011,.011,1.3,se(ki,{rough:.4,metal:.5}),8),0,.02,0)],glow:[W(e,0,1.28,0)],lights:[mn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[W(rt(.065,.075,.02,se(ki,{rough:.4,metal:.5})),0,e,0),W(rt(.01,.01,.18,se(ki,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[W(rt(.085,.125,.17,Ut(),28),0,e+.18,0)],lights:[mn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(mn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[W(re(t,.022,.022,Ut(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=se("#c9a25a",{rough:.28,metal:.85}),s=Ut(),r=[W(rt(.008,.008,e-t-.12,i,8),0,t+.12,0),W(rt(.07,.03,.06,i,20),0,e-.06,0),W(new ut(new ns(.075,24,16),i),0,t+.05,0),W(rt(.02,.05,.12,i,16),0,t-.1,0)],o=new ut(new pi(.4,.008,8,64),i);o.rotation.x=Math.PI/2,r.push(W(o,0,t-.02,0));const a=[],c=6;for(let h=0;h<c;h++){const l=h/c*Math.PI*2,d=Math.cos(l)*.4,u=Math.sin(l)*.4,f=re(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-l,r.push(W(f,0,t+.03,0)),r.push(W(rt(.028,.02,.05,i,14),d,t+.03,u));const g=new ut(new ns(.038,16,12),s);g.scale.y=1.35,a.push(W(g,d,t+.12,u))}for(let h=0;h<12;h++){const l=(h+.5)/12*Math.PI*2,d=new ut(new ch(.022),s);d.scale.y=1.8,a.push(W(d,Math.cos(l)*.4,t-.09,Math.sin(l)*.4))}return{parts:r,glow:a,lights:[mn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=se("#b8925a",{rough:.35,metal:.75});return{parts:[W(re(.07,.16,.02,t,{r:.006}),0,e-.08,.11),W(re(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[W(rt(.05,.05,.2,Ut(),24),0,e-.1,.2)],lights:[mn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),mn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(mn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:o,z:.35}))}return{parts:[W(re(t,.045,.04,se("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[W(re(t-.02,.014,.012,Ut(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=se("#1d1f24",{rough:.45,metal:.4}),r=Math.max(2,Math.round(i/.55)),o=[W(re(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let l=0;l<r;l++){const d=-i/2+i/r*(l+.5);o.push(W(rt(.008,.008,.05,s,8),d,t-.085,0)),o.push(W(rt(.035,.04,.12,s,18),d,t-.2,0)),a.push(W(rt(.03,.03,.006,Ut(),18),d,t-.206,0))}const c=Math.max(1,Math.min(3,Math.round(i/1.2))),h=[];for(let l=0;l<c;l++){const d=-i/2+i/c*(l+.5),u=qs((n.intensity??18)/c,t-.22);u.position.x=d,u.target.position.x=d,l>0&&(u.castShadow=!1,u.userData.canShadow=!1),h.push(u)}return{parts:o,glow:a,lights:h,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(mn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[W(re(i,.02,.07,se("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[W(re(i-.02,.008,.05,Ut(),{r:.002}),0,t-.026,0)],lights:r,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(mn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[W(re(i,.1,.035,se("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),W(re(i,.02,.16,se("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[W(re(i-.04,.012,.012,Ut(),{r:.003}),0,t+.03,-.02)],lights:r,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=se("#2b2e33",{rough:.55,metal:.35});return{parts:[W(rt(.05,.06,.5,t,20),0,e,0),W(rt(.075,.075,.025,t,24),0,e+.58,0)],glow:[W(rt(.052,.052,.08,Ut(),20),0,e+.5,0)],lights:[mn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[W(rt(.065,.065,.012,se("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[W(rt(.047,.047,.006,Ut(),24),0,t-.017,0)],lights:[qs(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=se("#b8925a",{rough:.3,metal:.8}),s=re(.02,.02,.14,i,{r:.006});return{parts:[W(re(.06,.08,.015,i,{r:.006}),0,e-.04,.11),W(s,0,e-.01,.18),W(re(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[W(re(t-.04,.006,.03,Ut(),{r:.002}),0,e-.021,.255)],lights:[mn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[W(re(.12,.07,.015,se("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[W(re(.09,.012,.01,Ut(),{r:.003}),0,e-.026,.118)],lights:[mn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[W(rt(.075,.075,.012,se("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[W(rt(.055,.055,.014,Ut(),24),0,e+.001,0)],lights:[mn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=se("#1f2125",{rough:.5,metal:.4}),i=rt(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[W(re(.06,.16,.02,t,{r:.006}),0,e-.08,.11),W(re(.03,.03,.1,t,{r:.006}),0,e+.02,.16),W(re(.17,.02,.17,t,{r:.004}),0,e-.3,.27),W(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,r])=>W(re(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+r*.078))],glow:[W(re(.13,.22,.13,Ut(),{r:.01}),0,e-.27,.27)],lights:[mn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=se("#1d1f24",{rough:.5}),s=[W(rt(.12,.12,.025,i,28),0,e-.025,0)],r=[],o=Ut(),a=[0,.18,.08,.26,.12];return a.forEach((c,h)=>{const l=h/a.length*Math.PI*2,d=h===0?0:.17,u=Math.cos(l)*d,f=Math.sin(l)*d,g=t+.15-c;s.push(W(rt(.004,.004,e-g-.07,i,6),u,g+.07,f)),r.push(W(new ut(new ns(.075,24,16),o),u,g,f))}),{parts:s,glow:r,lights:[mn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ut(new pi(i,.022,12,96),Ut());s.rotation.x=Math.PI/2;const r=[];for(let o=0;o<3;o++){const a=o/3*Math.PI*2;r.push(W(rt(.003,.003,e-t,se("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:r,glow:[W(s,0,t,0)],lights:[mn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=se("#2a2c30",{rough:.45,metal:.5}),i=new Bt;i.add(W(re(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(W(re(.2,.13,.01,Ut(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],r=qs(n.intensity??14,e-.1);return r.position.z=.3,r.target.position.set(0,0,3.2),{parts:[W(re(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[r],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=se("#eceef0",{rough:.35}),i=se("#18191d",{rough:.6}),s=new ut(new pi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const r=new ut(new pi(.045,.008,8,40),Ut());return{parts:[W(re(.24,.36,.1,t,{r:.03}),0,e-.18,.16),W(re(.19,.3,.004,i,{r:.02}),0,e-.15,.211),W(s,.17,e-.06,.16),W(re(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[W(r,0,e+.02,.215)],lights:[mn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){const e=se(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=se("#1b2633",{rough:.08,metal:.4}),i=se("#141518",{rough:.8}),s=se("#b9bdc3",{rough:.3,metal:.85}),r=[W(re(1.86,.5,4.6,e,{r:.16}),0,.2,0),W(re(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),W(re(1.5,.06,2,e,{r:.03}),0,1.11,-.3),W(re(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),W(re(1.66,.12,.04,se("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),W(re(1.66,.06,.04,se("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const c of[-1,1]){for(const h of[-1,1]){const l=rt(.34,.34,.24,i,28);l.geometry.translate(0,-.12,0),l.rotation.z=Math.PI/2,r.push(W(l,c*.82,.34,h*1.45));const d=rt(.22,.22,.02,s,20);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(W(d,c*.95,.34,h*1.45))}r.push(W(re(.08,.06,.2,e,{r:.02}),c*.95,.78,.55))}const o=re(.02,.09,.14,Ut(),{r:.01}),a=re(1.2,.015,.02,Ut(),{r:.006});return{parts:r,glow:[W(o,-.935,.66,-1.5),W(a,0,.74,.7)],lights:[mn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=se(n.color||"#d8cbb8",{rough:.95}),r=rt(.014,.014,t+.2,se("#2a2b2f",{rough:.4,metal:.6}),10);r.geometry.translate(0,-(t+.2)/2,0),r.rotation.z=Math.PI/2;const o=h=>{const l=new Bt,d=8,u=t/2/d;for(let f=0;f<d;f++){const g=(f+.5)*u*-h;l.add(W(re(u*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return l.position.x=h*t/2,l.userData.anim=!0,l},a=o(-1),c=o(1);return{parts:[W(r,0,i+.02,.2),a,c],glow:[],lights:[],cover:h=>{const l=1-.82*h;a.scale.x=l,c.scale.x=l},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=se("#e6e4df",{rough:.5}),r=se("#d9d7d1",{rough:.55}),o=.06,a=Math.max(1,Math.round(i/o)),c=new Bt;c.userData.anim=!0;const h=[];for(let d=0;d<a;d++){const u=W(re(e,o-.008,.02,r,{r:.006}),0,t-.18-(d+1)*o,.2);h.push(u),c.add(u)}const l=W(re(e,.035,.03,s,{r:.008}),0,0,.2);return c.add(l),{parts:[W(re(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),W(re(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),W(re(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),c],glow:[],lights:[],cover:d=>{const u=Math.round(a*(1-d));h.forEach((f,g)=>{f.visible=g<u}),l.position.y=t-.18-u*o-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[W(re(.085,.125,.012,se("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[W(re(.032,.062,.014,Ut(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=se("#3a3d44",{rough:.6});return{parts:[W(re(.075,.12,.012,se("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),W(re(.03,.028,.004,t,{r:.003}),0,e+.014,.118),W(re(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[W(re(.012,.012,.006,Ut(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=se("#9aa0a8",{rough:.35,metal:.7}),s=new Bt;for(let r=0;r<4;r++){const o=W(re(.62,.012,.13,se("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Bt;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[W(rt(.012,.012,e-t-.12,i,8),0,t+.12,0),W(rt(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[W(new ut(new ns(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ut()),0,t+.04,0)],lights:n.hasLight===!1?[]:[mn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=se("#1c1e22",{rough:.55}),r=se("#2c3036",{rough:.45,metal:.3}),o=(_,p,m,y,N)=>{const E=new ut(_,p);return E.position.set(m,y,N),E},a=(_,p,m,y=r)=>o(new pi(_,p,6,48),y,0,t,m),c=o(new Xn(i,i,.11,48,1,!0),s,0,t,0);c.rotation.x=Math.PI/2,c.material=s.clone(),c.material.side=ai;const h=_=>Array.from({length:8},(p,m)=>{const y=o(new Xn(.0025,.0025,i*2-.01,4),r,0,t,_);return y.rotation.z=m*Math.PI/8,y}),l=o(new Xn(.065,.075,.07,28),s,0,t,-.085);l.rotation.x=Math.PI/2;const d=o(new Xn(.035,.035,.008,24),se("#3a3e46",{rough:.4,metal:.4}),0,t,.06);d.rotation.x=Math.PI/2;const u=new Bt;for(let _=0;_<3;_++){const p=new Bt;p.add(W(re(.12,.075,.006,se("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,t,.012);const f=_=>W(re(.022,t-e+.01,.035,s,{r:.008}),_,e+.02,0),g=_=>{const p=o(new Xn(.026,.026,.02,20),r,_,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[W(re(.38,.035,.2,s,{r:.016}),0,e,-.01),W(rt(.022,.022,.014,r,20),.12,e+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),c,l,d,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...h(.055),a(i,.008,-.055),a(.11,.003,-.055),...h(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=se(ki,{rough:.5,metal:.3}),t=new Bt;for(let i=0;i<3;i++){const s=new Bt;s.add(W(re(.16,.06,.01,se("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[W(rt(.16,.18,.03,e,24),0,0,0),W(rt(.015,.015,.97,e,8),0,.03,0),W(rt(.07,.07,.12,e,20),0,1,0),W(new ut(new pi(.2,.008,6,40),e),0,1.05,.09),t],glow:[W(re(.02,.02,.01,Ut()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new vi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Kx;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[W(re(t+.03,t*.58,.04,se("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[W(re(.3,.02,.18,se("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),W(re(.06,.03,.03,se("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[W(re(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[mn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[W(re(t,.065,.12,se("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),W(re(t-.04,.045,.004,se("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[W(re(.05,.008,.004,Ut(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=se("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[W(rt(.11,.12,.02,t,20),0,0,0),W(rt(.012,.012,e-.1,t,8),0,.02,0)],W(re(.14,.2,.13,t,{r:.015}),0,e-.1,0),W(rt(.045,.045,.006,se("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),W(rt(.018,.018,.006,se("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[W(re(.012,.012,.004,Ut()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Xu(n,"#9cc8ff")},fridge(){const n=se("#c5c9d0",{rough:.35,metal:.5}),e=se("#70747c",{metal:.7,rough:.3});return{parts:[W(re(.7,1.92,.68,n,{r:.025}),0,0,0),W(re(.66,.008,.005,se("#7c8088"),{r:0}),0,1.25,.34),W(re(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),W(re(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[W(re(.06,.02,.006,Ut(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Xu(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[W(re(.07,.05,.025,se("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[W(re(.012,.012,.004,Ut(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=se("#2b3038",{rough:.35,metal:.6}),e=se("#15171b",{rough:.8}),t=se("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(R,O,x=.022,v=n)=>{const M=new $(0,R[0],R[1]),T=new $(0,O[0],O[1]),D=new ut(new Xn(x,x,M.distanceTo(T),12),v);return D.position.copy(M).add(T).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new $(0,1,0),T.clone().sub(M).normalize()),D},a=R=>{const O=[],x=new ut(new pi(i,.03,10,48),e),v=new ut(new pi(i-.035,.011,8,48),t);for(const T of[x,v])T.rotation.y=Math.PI/2,T.position.set(0,s,R),O.push(T);for(let T=0;T<8;T++){const D=new ut(new Xn(.003,.003,(i-.04)*2,4),t);D.rotation.x=T*Math.PI/8,D.position.set(0,s,R),O.push(D)}const M=new ut(new Xn(.03,.03,.1,16),t);return M.rotation.z=Math.PI/2,M.position.set(0,s,R),O.push(M),O},c=[.3,-.05],h=[.8,-.2],l=[.9,.4],d=[.7,.46],u=new ut(new Xn(.075,.075,.07,24),se("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-r);const f=new ut(new Xn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,c[0],c[1]);const g=o([c[0]+.16,c[1]+.03],[c[0]-.16,c[1]-.03],.012,t);g.position.x=.07;const _=Math.atan2(d[1]-c[1],d[0]-c[0]),p=[(c[0]+d[0])/2,(c[1]+d[1])/2],m=[Math.sin(_)*.06,-Math.cos(_)*.06],y=new ut(new $n(.09,.4,.085),se("#1d2026",{rough:.45}));y.rotation.x=_,y.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const N=new ut(new $n(.094,.16,.012),Ut());N.rotation.x=_,N.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const E=W(re(.15,.05,.26,e,{r:.02}),0,.93,-.28),A=new ut(new Xn(.014,.014,.62,12),e);return A.rotation.z=Math.PI/2,A.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),u,f,g,y,E,A,o(c,d,.03),o(c,h,.024),o(h,l,.022),o(d,l,.03),o(c,[s,-r],.015),o([h[0]-.03,h[1]-.01],[s,-r],.014),o(d,[s,r],.018),o(h,[.93,-.25],.014,t),o(l,[1.02,.34],.016)],glow:[N],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[W(re(e,e,e,se("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[W(re(.03,.03,.006,Ut()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Xu(n,e){const r=se("#eef0f2",{rough:.45}),o=se("#b9bec7",{rough:.25,metal:.8}),a=se("#2a2e36",{rough:.5}),c=new Bt,h=new vi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),l=W(new ut(new ah(.14,32),h),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=W(re(.025,.1,.01,se("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Bt;g.add(f),g.rotation.z=u*Math.PI*2/3,c.add(g)}c.position.set(0,.4,.6/2+.012);const d=new ut(new pi(.17,.022,10,40),o);return d.position.set(0,.4,.6/2+.012),{parts:[W(re(.6,.85,.6,r,{r:.03}),0,0,0),W(re(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),W(rt(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),d,c],glow:[l,W(re(.03,.012,.006,Ut(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:c,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let wr=null;function jx(){if(wr)return wr;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),wr=new bs(n),wr.userData.shared=!0,wr}const qu=new Je,Yu={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class Qx{constructor(e,t){this.cfg=e,this.id=e.id;const i=Jx[e.type](e,t);this.group=new Bt,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=$i.degToRad(e.rot||0),this.model=new Bt,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const c of[...i.parts,...i.glow])c.parent||(c.position.y-=this.pivotY,c.castShadow=!1,c.receiveShadow=!1,this.model.add(c));this.group.add(this.model),this.glow=i.glow.map(c=>c.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const c of this.glow)c.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new la(new Wr({map:jx(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Yu[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Yu[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const c of this.lights)this.group.add(c),c.target&&this.group.add(c.target);const[s,r,o,a]=i.hit;this.hit=new ut(new $n(s,r,o),new ci),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Je("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,Jo(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=qx(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(qu.set("#5b6b93")),s.color.copy(qu.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const Ku=new _i,Uo=new $;class Tf extends fm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Nt(e,3)),this.setAttribute("uv",new Nt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Sc(t,6,1);return this.setAttribute("instanceStart",new Ri(i,3,0)),this.setAttribute("instanceEnd",new Ri(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Sc(t,6,1);return this.setAttribute("instanceColorStart",new Ri(i,3,0)),this.setAttribute("instanceColorEnd",new Ri(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new im(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ku.setFromBufferAttribute(t),this.boundingBox.union(Ku))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Uo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Uo)),Uo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Uo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new tt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Kn.line={uniforms:ys.merge([ze.common,ze.fog,ze.line]),vertexShader:`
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
		`};class Af extends vn{constructor(e){super({type:"LineMaterial",uniforms:ys.clone(Kn.line.uniforms),vertexShader:Kn.line.vertexShader,fragmentShader:Kn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const fl=new Jt,Zu=new $,Ju=new $,Tn=new Jt,An=new Jt,Si=new Jt,pl=new $,ml=new en,Cn=new ym,ju=new $,No=new _i,Fo=new Xr,bi=new Jt;let Ti,gs;function Qu(n,e,t){return bi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),bi.multiplyScalar(1/bi.w),bi.x=gs/t.width,bi.y=gs/t.height,bi.applyMatrix4(n.projectionMatrixInverse),bi.multiplyScalar(1/bi.w),Math.abs(Math.max(bi.x,bi.y))}function eM(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Cn.start.fromBufferAttribute(s,a),Cn.end.fromBufferAttribute(r,a),Cn.applyMatrix4(t);const h=new $,l=new $;Ti.distanceSqToSegment(Cn.start,Cn.end,l,h),l.distanceTo(h)<gs*.5&&e.push({point:l,pointOnLine:h,distance:Ti.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function tM(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),d=-e.near;Ti.at(1,Si),Si.w=1,Si.applyMatrix4(e.matrixWorldInverse),Si.applyMatrix4(i),Si.multiplyScalar(1/Si.w),Si.x*=r.x/2,Si.y*=r.y/2,Si.z=0,pl.copy(Si),ml.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,f=l;u<f;u++){if(Tn.fromBufferAttribute(c,u),An.fromBufferAttribute(h,u),Tn.w=1,An.w=1,Tn.applyMatrix4(ml),An.applyMatrix4(ml),Tn.z>d&&An.z>d)continue;if(Tn.z>d){const N=Tn.z-An.z,E=(Tn.z-d)/N;Tn.lerp(An,E)}else if(An.z>d){const N=An.z-Tn.z,E=(An.z-d)/N;An.lerp(Tn,E)}Tn.applyMatrix4(i),An.applyMatrix4(i),Tn.multiplyScalar(1/Tn.w),An.multiplyScalar(1/An.w),Tn.x*=r.x/2,Tn.y*=r.y/2,An.x*=r.x/2,An.y*=r.y/2,Cn.start.copy(Tn),Cn.start.z=0,Cn.end.copy(An),Cn.end.z=0;const _=Cn.closestPointToPointParameter(pl,!0);Cn.at(_,ju);const p=$i.lerp(Tn.z,An.z,_),m=p>=-1&&p<=1,y=pl.distanceTo(ju)<gs*.5;if(m&&y){Cn.start.fromBufferAttribute(c,u),Cn.end.fromBufferAttribute(h,u),Cn.start.applyMatrix4(o),Cn.end.applyMatrix4(o);const N=new $,E=new $;Ti.distanceSqToSegment(Cn.start,Cn.end,E,N),t.push({point:E,pointOnLine:N,distance:Ti.origin.distanceTo(E),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class ed extends ut{constructor(e=new Tf,t=new Af({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)Zu.fromBufferAttribute(t,o),Ju.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Zu.distanceTo(Ju);const r=new Sc(s,2,1);return e.setAttribute("instanceDistanceStart",new Ri(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ri(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ti=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;gs=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Fo.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=gs*.5;else{const d=Math.max(s.near,Fo.distanceToPoint(Ti.origin));h=Qu(s,d,c.resolution)}if(Fo.radius+=h,Ti.intersectsSphere(Fo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),No.copy(a.boundingBox).applyMatrix4(o);let l;if(i)l=gs*.5;else{const d=Math.max(s.near,No.distanceToPoint(Ti.origin));l=Qu(s,d,c.resolution)}No.expandByScalar(l),Ti.intersectsBox(No)!==!1&&(i?eM(this,t):tM(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(fl),this.material.uniforms.resolution.value.set(fl.z,fl.w))}}const Vn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},gl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},nM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Cf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Oo=72,iM=2.5,td=.02;class sM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Bt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Cf[e.wall];const t=new Bt;t.position.z=.1+.105;const i=se("#f3f4f6",{rough:.35});this.led=new vi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=re(.8,.012,.075,se("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Bt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new bs(this.canvas),this.tex.colorSpace=gn;const s=se("#fbfbfc",{rough:.18}),r=se("#d9dce1",{rough:.5}),o=[];for(let h=0;h<7;h++)o.push(W(re(.84,.004,.008,r,{r:0}),0,.145,-.075+h*.022));this.screen=new ut(new Ii(.1,.0375),new ci({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(W(re(.94,.29,.21,i,{r:.05}),0,-.145,0),W(re(.9,.2,.012,s,{r:.006}),0,-.075,.104),W(re(.82,.03,.09,se("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),W(re(.94,.006,.012,se("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...o,W(re(.115,.05,.004,se("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),W(this.screen,.3,.005,.1135),W(re(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:r}),this.shown=null,this.drawScreen({on:!1}),t.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new _a(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const c=new Tf;if(c.setPositions(new Float32Array(Oo*6)),c.setColors(new Float32Array(Oo*6)),this.flowPos=c.attributes.instanceStart.data,this.flowCol=c.attributes.instanceColorStart.data,this.flowPos.setUsage(Nh),this.flowCol.setUsage(Nh),this.flow=new ed(c,new Af({linewidth:2.4,vertexColors:!0,blending:ea,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=td-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let h=1;h<4;h++){const l=new Bt;l.rotation.y=h*Math.PI/2;const d=new ed(c,this.flow.material);d.frustumCulled=!1,d.position.copy(this.flow.position),d.visible=!1,d.userData.anim=!0,l.add(d),this.group.add(l),this.flows.push(d)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=td-(e.y+this.flow.position.y),this.seeds=Array.from({length:Oo},(h,l)=>({phase:l*.618034%1,u:l*.381966%1*2-1,speed:.8+l*.7548%1*.5,wobble:l*2.399%(Math.PI*2)})),this.hit=new ut(new $n(1.2,.6,.6),new ci),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Je(Vn.cool),this.goalColor=this.color.clone(),this.speed=gl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:r}){const o=se("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(W(re(.64,.035,.64,s,{r:.012}),0,-.035,0),W(re(.38,.004,.38,r,{r:.004}),0,-.038,0),W(this.screen,.2,-.039,.2),W(re(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const c=re(.46,.006,.05,o,{r:.004}),h=new Bt;h.rotation.y=a*Math.PI/2,h.add(W(c,0,-.04,.25)),t.add(h)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(W(re(1.2,.02,.16,s,{r:.006}),0,-.02,0),W(re(1.12,.004,.1,o,{r:.002}),0,-.022,0),W(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(W(re(1.1,.006,.006,r,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(W(re(.52,1.76,.3,i,{r:.05}),0,0,0),W(re(.48,1.3,.012,s,{r:.01}),0,.08,.15),W(re(.42,.2,.012,o,{r:.01}),0,1.42,.152),W(this.screen,0,1.2,.158),W(re(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new Je(Vn[e.mode]||Vn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Vn[e.mode]||Vn.cool),this.speed=gl[e.fan]??gl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:nM[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=$i.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=$i.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:c}=this.color,h=(l,d,u,f)=>{const g=iM*d,_=.36+.5*d,p=Math.sin(this.clock*1.6+l.wobble+d*5)*.035*d,m=-s*g-.35*d*d,y=Math.max(0,this.floorY-m);u[f]=l.u*(_+y*.5)+p,u[f+1]=m+y,u[f+2]=r*g+y*.6};for(let l=0;l<Oo;l++){const d=this.seeds[l],u=(d.phase+this.clock*this.speed*d.speed)%1,f=Math.max(0,u-.085);h(d,u,e.array,l*6),h(d,f,e.array,l*6+3);const g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;t.array[l*6]=o*g,t.array[l*6+1]=a*g,t.array[l*6+2]=c*g,t.array[l*6+3]=o*g*.1,t.array[l*6+4]=a*g*.1,t.array[l*6+5]=c*g*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class rM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Bt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Cf[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new bs(this.canvas),this.tex.colorSpace=gn;const t=new Bt;t.position.z=.11,this.led=new vi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(W(re(.11,.14,.022,se("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),W(new ut(new Ii(.084,.105),new ci({map:this.tex,toneMapped:!1})),0,.008,.0125),W(re(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new _a(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ut(new $n(.45,.45,.4),new ci),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Je(Vn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Je(Vn[e.mode]||Vn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Vn[e.mode]||Vn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const oM=n=>n.type==="thermostat"?new rM(n):new sM(n),ha=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Nn=.04,aM=1/0,lM=.45,nd=.6;function id(n,e,t,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(e*t);for(let a=0;a<3;a++){for(let c=0;c<t;c++){const h=c*e;let l=0;for(let d=0;d<=i&&d<e;d++)l+=r[h+d];for(let d=0;d<e;d++)o[h+d]=l/s,d+i+1<e&&(l+=r[h+d+i+1]),d-i>=0&&(l-=r[h+d-i])}for(let c=0;c<e;c++){let h=0;for(let l=0;l<=i&&l<t;l++)h+=o[l*e+c];for(let l=0;l<t;l++)r[l*e+c]=h/s,l+i+1<t&&(h+=o[(l+i+1)*e+c]),l-i>=0&&(h-=o[(l-i)*e+c])}}return r}const sd=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function cM(n,e,t){const i=new Bt,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:c}=t.bounds,h=Math.max(1,Math.ceil((a-r)/Nn)),l=Math.max(1,Math.ceil((c-o)/Nn)),d=n.roomParts.filter(A=>A.level===t.id),u=[...new Set(d.map(A=>A.id))],f=new Int16Array(h*l).fill(-1);for(const A of d){const R=u.indexOf(A.id),O=Math.max(0,Math.floor((A.x-r)/Nn)),x=Math.min(h,Math.ceil((A.x+A.w-r)/Nn)),v=Math.max(0,Math.floor((A.z-o)/Nn)),M=Math.min(l,Math.ceil((A.z+A.d-o)/Nn));for(let T=v;T<M;T++)f.fill(R,T*h+O,T*h+x)}const g=new Set(e.flatMap(A=>A.members)),_=n.lights.filter(A=>A.level===t.id&&!A.plate&&(g.has(A.id)||!A.dumb&&!A.device));if(!_.length)return{group:i,meshes:s};const p=_.map(A=>u.indexOf(A.room)),m=u.map((A,R)=>_.map((O,x)=>x).filter(O=>p[O]===R)),y=new Int16Array(h*l).fill(-1),N=new Float32Array(h*l).fill(1/0);for(let A=0;A<l;A++){const R=o+(A+.5)*Nn;for(let O=0;O<h;O++){const x=f[A*h+O];if(x<0)continue;const v=r+(O+.5)*Nn;let M=1/0,T=-1;for(const D of m[x]){const I=v-_[D].pos[0],U=R-_[D].pos[1],C=I*I+U*U;C<M&&(M=C,T=D)}y[A*h+O]=T,N[A*h+O]=Math.sqrt(M)}}const E=Math.max(1,Math.round(lM/Nn));return e.forEach((A,R)=>{const O=new Set(_.map((q,J)=>A.members.includes(q.id)?J:-1).filter(q=>q>=0));if(!O.size)return;const x=new Set([...O].map(q=>u.indexOf(_[q].room)));let v=0;const M=[...O];for(let q=0;q<M.length;q++)for(let J=q+1;J<M.length;J++)v=Math.max(v,Math.hypot(_[M[q]].pos[0]-_[M[J]].pos[0],_[M[q]].pos[1]-_[M[J]].pos[1]));const T=Math.max(nd+.3,Math.min(aM,1.05*v/2)),D=new Float32Array(h*l);for(let q=0;q<h*l;q++)O.has(y[q])&&N[q]<T&&x.has(f[q])&&(D[q]=1);for(const q of O){const[J,be]=_[q].pos,Ke=Math.ceil(nd/Nn),Ie=Math.round((J-r)/Nn),vt=Math.round((be-o)/Nn);for(let zt=Math.max(0,vt-Ke);zt<Math.min(l,vt+Ke+1);zt++)for(let ft=Math.max(0,Ie-Ke);ft<Math.min(h,Ie+Ke+1);ft++)(ft-Ie)**2+(zt-vt)**2<=Ke*Ke&&x.has(f[zt*h+ft])&&(D[zt*h+ft]=1)}const I=new Float32Array(h*l);for(let q=0;q<h*l;q++)x.has(f[q])&&(I[q]=1);const U=id(D,h,l,E),C=id(I,h,l,E),F=new Float32Array(h*l);for(let q=0;q<h*l;q++)F[q]=I[q]&&C[q]>.001?U[q]/C[q]:0;const b=document.createElement("canvas");b.width=h,b.height=l;const B=b.getContext("2d"),k=B.createImageData(h,l),V=new Je(A.color||ha[R%ha.length]),[z,oe,ae]=[V.r*255,V.g*255,V.b*255];for(let q=0;q<h*l;q++){const J=F[q],be=sd(.4,.5,J),Ke=be*(1-sd(.5,.62,J)),Ie=be*.32+Ke*.68;k.data[q*4]=z,k.data[q*4+1]=oe,k.data[q*4+2]=ae,k.data[q*4+3]=Math.round(Ie*255)}B.putImageData(k,0,0);const Le=new bs(b);Le.colorSpace=gn;const Fe=new ut(new Ii(h*Nn,l*Nn),new ci({map:Le,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Fe.rotation.x=-Math.PI/2,Fe.position.set(r+h*Nn/2,.008+(e.length-R)*.002,o+l*Nn/2),Fe.renderOrder=2+e.length-R;const We=new Uint8Array(h*l);for(let q=0;q<h*l;q++)We[q]=F[q]>.45?1:0;Fe.userData={kind:"zone",id:A.id,level:0,goal:0,mask:We,W:h,H:l},i.add(Fe),s.set(A.id,Fe)}),{group:i,meshes:s}}const hM=4;function uM(){const n=new vi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ut(new oh(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ut(new ns(.12,20,14),n);t.position.y=1.08+.12;const i=new Bt;i.add(e,t);const s=new ut(new hh(.22,.3,40),new ci({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ai}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new Bt;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function dM(n,e){const t=new Map,i=n.furniture.filter(c=>c.type==="bed"&&Array.isArray(c.pos)),s=c=>n.roomParts.filter(h=>h.id===c),r=new Set(n.rooms.filter(c=>c.showHuman===!1).map(c=>c.id)),o=(c,h,l)=>c.find(d=>h>=d.x&&h<=d.x+d.w&&l>=d.z&&l<=d.z+d.d);for(const c of n.lights.filter(h=>h.type==="presence")){const h=uM();e(c.level)?.add(h.g),t.set(c.id,{cfg:c,...h,state:null,level:0,goal:0,clock:0,target:new $,lying:!1})}function a(c,h){const{cfg:l}=c,d=s(l.room);if(h.inBed){const p=i.filter(m=>o(d,m.pos[0],m.pos[1])).sort((m,y)=>Math.hypot(m.pos[0]-l.pos[0],m.pos[1]-l.pos[1])-Math.hypot(y.pos[0]-l.pos[0],y.pos[1]-l.pos[1]))[0];if(p)return c.lying=!0,c.target.set(p.pos[0],.5,p.pos[1]),c.yaw=$i.degToRad(p.rot||0),!0}c.lying=!1;const u=$i.degToRad(l.rot||0);let f,g;if(Number.isFinite(h.distance)&&h.distance>0)f=l.pos[0]+Math.sin(u)*h.distance,g=l.pos[1]+Math.cos(u)*h.distance;else{const p=d[0];f=p?p.x+p.w/2:l.pos[0],g=p?p.z+p.d/2:l.pos[1]}let _=null;for(const p of d){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),y=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),N=Math.hypot(m-f,y-g);(!_||N<_.d)&&(_={d:N,cx:m,cz:y})}return _&&(f=_.cx,g=_.cz),c.target.set(f,0,g),c.yaw=Math.atan2(l.pos[0]-f,l.pos[1]-g),!0}return{figures:t,set(c,h){const l=t.get(c);if(!l)return;l.state=h;const d=!r.has(l.cfg.room)&&!!(h&&(h.present||h.inBed))&&a(l,h);l.goal=d?1:0,d&&l.level<.01&&l.g.position.copy(l.target)},update(c){let h=!1;for(const l of t.values()){const d=1-Math.exp(-c*hM);if(Math.abs(l.goal-l.level)>.003?(l.level+=(l.goal-l.level)*d,h=!0):l.level=l.goal,l.g.visible=l.level>.01,!l.g.visible)continue;l.mat.opacity=.85*l.level,l.ring.material.opacity=(l.lying?0:.55)*l.level;const u=l.target.clone().sub(l.g.position);u.length()>.005&&(l.g.position.addScaledVector(u,1-Math.exp(-c*3)),h=!0),l.g.rotation.y=l.yaw||0,l.person.rotation.x=l.lying?-Math.PI/2:0,l.person.position.set(0,l.lying?.18:0,l.lying?.66:0),l.state?.moving&&!l.lying?(l.clock+=c,l.person.rotation.z=Math.sin(l.clock*3.2)*.06,l.person.position.y=Math.abs(Math.sin(l.clock*3.2))*.03,h=!0):l.person.rotation.z=0}return h}}}const Rf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],fM=n=>Rf.some(e=>n[e]),pM=n=>n.userData?.live===!0;function Pf(n){return!pM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function mM(n){return Pf(n)?["bake",n.type,...Rf.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function _l(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(u,f)=>{for(let g=u;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},r=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&r.push(u)});const o=new Map,a=[],c=[],h=new en;for(const u of r){if(e(u)||t(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const g=u.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();c.push(_),_.attributes.normal||_.computeVertexNormals(),h.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(h);const p=h.determinant()<0,m=_.attributes.position.count,y=[].concat(u.material),N=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:m,materialIndex:0}];let E=!1;for(const A of N){const R=y[A.materialIndex];if(!R)continue;const O=Math.min(A.count,m-A.start);if(O<=0)continue;const x=`${mM(R)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;o.has(f)||o.set(f,new Map);const v=o.get(f);v.has(x)||v.set(x,{mat:R,bake:Pf(R),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),v.get(x).parts.push({g:_,start:A.start,count:O,color:R.color,vc:R.vertexColors,flip:p}),E=!0}E&&a.push(u)}const l=[],d=[];for(const[u,f]of o)for(const g of f.values()){const _=g.parts.reduce((v,M)=>v+M.count,0),p=fM(g.mat),m=new Float32Array(_*3),y=new Float32Array(_*3),N=p?new Float32Array(_*2):null,E=g.bake?new Float32Array(_*3):null;let A=0;for(const v of g.parts){const M=v.g.attributes.position,T=v.g.attributes.normal,D=v.g.attributes.uv,I=v.g.attributes.color;for(let U=0;U<v.count;U++){let C=v.start+U;if(v.flip){const b=U%3;b&&(C+=b===1?1:-1)}const F=A+U;if(m[F*3]=M.getX(C),m[F*3+1]=M.getY(C),m[F*3+2]=M.getZ(C),y[F*3]=T.getX(C),y[F*3+1]=T.getY(C),y[F*3+2]=T.getZ(C),N&&(N[F*2]=D?D.getX(C):0,N[F*2+1]=D?D.getY(C):0),E){let b=v.color.r,B=v.color.g,k=v.color.b;v.vc&&I&&(b*=I.getX(C),B*=I.getY(C),k*=I.getZ(C)),E[F*3]=b,E[F*3+1]=B,E[F*3+2]=k}}A+=v.count}const R=new hn;R.setAttribute("position",new Zn(m,3)),R.setAttribute("normal",new Zn(y,3)),N&&R.setAttribute("uv",new Zn(N,2)),E&&R.setAttribute("color",new Zn(E,3)),R.computeBoundingSphere(),R.computeBoundingBox(),d.push(R);let O=g.mat;g.bake&&(O=g.mat.clone(),O.vertexColors=!0,O.color.setRGB(1,1,1),d.push(O));const x=new ut(R,O);x.castShadow=g.cast,x.receiveShadow=g.recv,x.renderOrder=g.order,x.layers.mask=g.layers,x.userData.batched=!0,g.mat.colorWrite===!1&&(x.userData.blocker=!0),x.matrixAutoUpdate=!1,u.add(x),l.push(x)}for(const u of c)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:l,originals:a,dispose(){for(const u of l)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of d)u.dispose();l.length=0}}}const vl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,gM=`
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
}`,_M=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,vM=`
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
}`,Bo=(n,e,t={})=>new Ln(Math.max(1,n),Math.max(1,e),{type:On,minFilter:_n,magFilter:_n,depthBuffer:!1,...t});class xM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=e,this.samples=r,this.sceneA=Bo(4,4,{depthBuffer:!0,samples:r}),this.sceneB=Bo(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Bo(4,4),b:Bo(4,4)})),this.down=new vn({uniforms:{tex:{value:null},texel:{value:new tt},threshold:{value:i},knee:{value:s}},vertexShader:vl,fragmentShader:gM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new vn({uniforms:{tex:{value:null},dir:{value:new tt}},vertexShader:vl,fragmentShader:_M,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new vn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:vl,fragmentShader:vM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new ya(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),r=Math.ceil(t/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const r=this.down.uniforms,o=this.blur.uniforms;for(let h=0;h<this.levels.length;h++){const l=this.levels[h],d=h===0?this.scene:this.levels[h-1].a;r.tex.value=d.texture,r.texel.value.set(1/d.width,1/d.height),r.threshold.value=h===0?this.threshold:0,this.pass(this.down,l.a),o.tex.value=l.a.texture,o.dir.value.set(1/l.a.width,0),this.pass(this.blur,l.b),o.tex.value=l.b.texture,o.dir.value.set(0,1/l.b.height),this.pass(this.blur,l.a)}const a=this.comp.uniforms;let c=1;if(this.prev){const h=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);h>=1?this.prev=null:c=h*h*(3-2*h)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=c,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Tc=null;const Ac={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},rd="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function MM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(t,s),a=n.indexOf(rd,o);if(r<0||o<0||o>r||a<0||a>r)return null;const c=o+t.length,h=a+rd.length;return`${n.slice(0,c)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(c,h)}
		} /* house3d */${n.slice(h)}`}function yM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Tc)return;Tc={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,c]of s){const h=MM(i,o,a,c);h?(i=h,Ac[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(t.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Ac.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const SM=()=>Tc,Cc="house3d.quality",bM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function wM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function EM(){try{const n=localStorage.getItem(Cc);return n==="low"||n==="high"?n:null}catch{return null}}function TM(n){try{n==="low"||n==="high"?localStorage.setItem(Cc,n):localStorage.removeItem(Cc)}catch{}}function AM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&TM(n==="auto"?null:n);const e=wM(),t=EM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:bM.test(e)||i,source:"auto",gpu:e}}const _s=AM();console.info(`[house3d] quality: ${_s.low?"low":"high"} (${_s.source}; GPU: ${_s.gpu||"unknown"})`);const Lf="house3d:layout",ph="house3d.gfx",Df=n=>{try{return localStorage.getItem(n)}catch{return null}},mh=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function If(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=Df(Lf);return e==="split"||e==="stack"?e:null}function CM(n){mh(Lf,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Uf={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Nf={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},RM=_s.low?{...Uf}:{...Nf},od={low:{...Uf},full:{...Nf}};function gh(){try{return JSON.parse(Df(ph)||"{}")||{}}catch{return{}}}const ti=()=>({...RM,...gh()});function ad(n){return mh(ph,JSON.stringify({...gh(),...n})),ti()}function PM(){return mh(ph,null),ti()}const LM=()=>Object.keys(gh()).length>0;function Rc(){document.documentElement.classList.toggle("lowpower",!!ti().flatUI)}const DM="#0a0e1a",Hn=$i.degToRad,ko=$i.clamp,IM=6,UM=89,NM=.3,FM=1.2,zo=1,OM=.35;function Ff(n,e,t,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:c=()=>{},level:h,background:l=DM,renderer:d=null,graphics:u=null}){const f={...ti(),...u};yM({lightCull:!!f.lightCull,oneTapLampShadows:!!f.fastShaders});const g=SM(),_=d||new xx({canvas:n,antialias:f.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(P,Y,ne={})=>n.addEventListener(P,Y,{...ne,signal:p.signal});_.setPixelRatio(Math.min(window.devicePixelRatio||1,f.pixelRatio)),_.toneMapping=fa,_.toneMappingExposure=1.05,_.shadowMap.enabled=!0,_.shadowMap.type=Dr,_.shadowMap.autoUpdate=!1;const y=new $0;y.background=new Je(l);const N=new Yn(24,1,.5,120),{minX:E,minZ:A,maxX:R,maxZ:O}=e.bounds,x=new $((E+R)/2,0,(A+O)/2),v=Math.max(R-E,O-A),M=new Map(e.levels.map(P=>[P.id,P]));let T=M.get(h)||e.levels[0];const D=e.camera.azimuth,I=e.camera.elevation,U=[];let C=null,F=3,b=!1;const B=new Map,k=new Map;let V=null;const z=.15;for(const P of e.levels){const Y=new Bt;Y.position.y=P.elevation;const ne=Ox(e,P),de=kx(e.furniture.filter(ve=>ve.level===P.id));Y.add(ne.group,de),y.add(Y),B.set(P.id,{group:Y,house:ne}),f.batch&&(U.push(_l(ne.group,{isScope:ve=>ve.parent===ne.group&&ve.isGroup})),U.push(_l(de)))}const oe=U.flatMap(P=>P.made.filter(Y=>Y.userData.blocker));for(const P of oe)P.visible=!1;const ae=new Map,Le=dM(e,P=>B.get(P)?.group),Fe=[],We=[];for(const P of e.lights){const Y=new Qx(P,M.get(P.level).wallHeight);ae.set(P.id,Y),B.get(P.level).group.add(Y.group);for(const ne of Y.lights)ne.userData.canShadow&&(ne.shadow.autoUpdate=!1,Fe.push(ne.shadow),We.push(ne))}const q=[...ae.values()].filter(P=>P.movie),J={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},be=Math.max(1,Math.min(8,_.capabilities.maxTextures-7)),Ke=()=>f.lampShadows?Math.max(0,Math.min(be,f.lampShadowCap??be)):0,Ie=P=>P.lights.some(Y=>Y.intensity>0);function vt(P){if(f.shadowMix!==!1)return null;if(C?.castShadow)return"SpotLight";for(const Y of P){const ne=Y.lights.find(de=>de.userData.canShadow);if(ne)return ne.type}return null}const zt=(P,Y)=>P.lights.some(ne=>ne.userData.canShadow&&(!Y||ne.type===Y));function ft(){const P=[...ae.values()].filter(ve=>ve.cfg.level===T.id).sort((ve,Xe)=>(f.lightBudget?Ie(Xe)-Ie(ve):0)||(J[ve.cfg.type]??9)-(J[Xe.cfg.type]??9)),Y=vt(P),ne=[],de=new Set;for(const ve of P){if(ne.length>=Ke())break;zt(ve,Y)&&!de.has(ve.cfg.room)&&(ne.push(ve),de.add(ve.cfg.room))}for(const ve of P){if(ne.length>=Ke())break;zt(ve,Y)&&!ne.includes(ve)&&ne.push(ve)}for(const ve of ae.values()){const Xe=ne.includes(ve);for(const Ve of ve.lights)Ve.userData.canShadow&&(Ve.castShadow=Xe&&(!Y||Ve.type===Y))}}const dt=new Map;for(const P of e.acs){const Y=oM(P);dt.set(P.id,Y),B.get(P.level).group.add(Y.group)}if(f.batch){const P=Y=>Y.userData?.anim===!0;for(const Y of[...ae.values(),...dt.values()])U.push(_l(Y.group,{isScope:P}))}let Ft=[];function xt(){for(const[P,{group:Y}]of B)Y.visible=M.get(P).elevation<=T.elevation;for(const P of[...ae.values(),...dt.values()])P.group.visible=P.cfg.level===T.id;Ft=[...[...ae.values()].filter(P=>P.group.visible).map(P=>P.hit),...[...dt.values()].filter(P=>P.group.visible).map(P=>P.hit),...B.get(T.id).house.floors],ft(),Vt.target.position.set(x.x,T.elevation,x.z),V?.(),F=3}function Gt(P){const Y=Hn(D),ne=Math.sin(Y)*3.2+1.5,de=Math.cos(Y)*3.2-1.5,ve=Hn(P-D),Xe=Math.cos(ve),Ve=Math.sin(ve);Vt.position.set(x.x+ne*Xe+de*Ve,T.elevation+10,x.z+de*Xe-ne*Ve)}const rn=new cm(9348863,724503,.42);y.add(rn);const Vt=new au(11124991,.6);Vt.castShadow=!1,Vt.shadow.mapSize.set(2048,2048);const kt=Vt.shadow.camera;kt.left=kt.bottom=-v*.85,kt.right=kt.top=v*.85,kt.near=1,kt.far=30,xt(),Vt.shadow.bias=-8e-4,Vt.shadow.normalBias=.04,Vt.shadow.radius=4,y.add(Vt,Vt.target);const Kt=Hn(e.north||0),Q=new $(Math.sin(Kt),0,-Math.cos(Kt)),sn=new $(Math.cos(Kt),0,Math.sin(Kt)),pt=new au(16771010,0);pt.castShadow=!0,C=pt,pt.shadow.mapSize.setScalar(f.sunDetail),Object.assign(pt.shadow.camera,{left:-v*.85,bottom:-v*.85,right:v*.85,top:v*.85,near:1,far:40}),pt.shadow.bias=-8e-4,pt.shadow.normalBias=.04,pt.shadow.radius=3,y.add(pt,pt.target);const G=new Map;for(const P of e.openings){if(P.type!=="window")continue;const Y=P.from[1]===P.to[1],ne=Math.abs(Y?P.to[0]-P.from[0]:P.to[1]-P.from[1]),de=[(P.from[0]+P.to[0])/2,(P.from[1]+P.to[1])/2],ve=(Xe,Ve)=>e.roomParts.find(Qe=>Qe.level===P.level&&Xe>Qe.x&&Xe<Qe.x+Qe.w&&Ve>Qe.z&&Ve<Qe.z+Qe.d);for(const Xe of[1,-1]){const Ve=Y?0:Xe,Qe=Y?Xe:0,at=ve(de[0]-Ve*.15,de[1]-Qe*.15);!at||ve(de[0]+Ve*.15,de[1]+Qe*.15)||(G.has(at.id)||G.set(at.id,[]),G.get(at.id).push({nx:Ve,nz:Qe,area:ne*Math.max(.3,(P.head??2.1)-(P.sill??.85)),level:P.level,mid:de,len:ne,sill:P.sill??.85,head:P.head??2.1}))}}const w=[];for(const[P,Y]of G){const ne=e.roomParts.filter(Rt=>Rt.id===P),de=Math.min(...ne.map(Rt=>Rt.x)),ve=Math.max(...ne.map(Rt=>Rt.x+Rt.w)),Xe=Math.min(...ne.map(Rt=>Rt.z)),Ve=Math.max(...ne.map(Rt=>Rt.z+Rt.d)),Qe=M.get(ne[0].level),at=new _a(16773596,0,Math.max(ve-de,Ve-Xe)*1.3,1.4);at.position.set((de+ve)/2,Qe.elevation+Qe.wallHeight*.75,(Xe+Ve)/2),y.add(at),w.push({light:at,wins:Y,level:Qe.id})}const ee=[];for(const P of G.values())for(const Y of P){const ne=M.get(Y.level),de=ne.elevation+(Y.sill+Y.head)/2,ve=new ff(14674687,0,7,1.05,1,1.6);ve.position.set(Y.mid[0]+Y.nx*.25,de,Y.mid[1]+Y.nz*.25),ve.target.position.set(Y.mid[0]-Y.nx*2.4,ne.elevation,Y.mid[1]-Y.nz*2.4),ve.castShadow=!1,ve.visible=f.windowLight,y.add(ve,ve.target),ee.push({beam:ve,w:Y,level:ne.id})}const ce=(P,Y=null)=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const de=ne.getContext("2d");if(Y)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=P,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(Y,64,68);else{const Xe=de.createRadialGradient(64,64,0,64,64,64);Xe.addColorStop(0,P),Xe.addColorStop(.25,P),Xe.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Xe,de.fillRect(0,0,128,128)}const ve=new bs(ne);return ve.colorSpace=gn,ve},ue=new la(new Wr({map:ce("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));ue.scale.setScalar(v*.16),ue.visible=!1,y.add(ue);const De=new la(new Wr({map:ce("#ff6b5a","N"),transparent:!0,depthWrite:!1}));De.scale.setScalar(.9),y.add(De);let Ue=null;function fe(){const P=new $(x.x,T.elevation,x.z);De.position.copy(P).addScaledVector(Q,v*.5+.45).setY(T.elevation+.35);const Y=Ue?Hn(Ue.elevation):-1,ne=Math.max(0,Math.sin(Y)),de=Math.min(1,Math.max(0,Ue?Ue.elevation/25:0)),ve=Ue?Hn(Ue.azimuth):0,Xe=Q.clone().multiplyScalar(Math.cos(ve)).addScaledVector(sn,Math.sin(ve)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();pt.position.copy(P).addScaledVector(Xe,18),pt.target.position.copy(P),pt.intensity=ne>0?.6+2.6*de:0;for(const Ve of w){let Qe=0,at=0;for(const Rt of Ve.wins)Qe+=Rt.area,at+=Rt.area*Math.max(0,Rt.nx*Xe.x+Rt.nz*Xe.z);Ve.light.intensity=ne>0&&Ve.level===T.id?de*(.2*Qe+.8*at):0,Ve.light.color.set("#dfe9ff").lerp(new Je("#ffe2b8"),Math.min(1,at/Math.max(Qe,.01)))}pt.color.set("#ff9a52").lerp(new Je("#fff3dc"),de),Vt.intensity=.6*(1-de),rn.intensity=.42+.3*de;for(const{beam:Ve,w:Qe,level:at}of ee){const Rt=Math.max(0,Qe.nx*Xe.x+Qe.nz*Xe.z)*Math.cos(Y);Ve.intensity=ne>0&&at===T.id?de*Qe.area*(2.2+9*Rt):0,Ve.color.set("#dfeaff").lerp(new Je("#ffd7a0"),Math.min(1,Rt*1.5))}for(const Ve of B.values()){const Qe=Ve.house.glass;Qe&&(Qe.emissive.set("#3d5fae").lerp(new Je("#e6f0ff"),de),Qe.emissiveIntensity=.5+1.1*de,Qe.opacity=.22+.25*de)}rn.color.set("#8ea6ff").lerp(new Je("#bcd4ff"),de),ue.visible=ne>0,ue.position.copy(P).addScaledVector(Xe,v*1.15),ue.material.color.set("#ffb36b").lerp(new Je("#ffffff"),de)}fe(),V=fe;let me=null,Ee=null;function Ye(){if(Ee){for(const P of Ee.passes)P.dispose?.();Ee.dispose(),me?.dispose(),Ee=null,me=null}}function Oe(){Ee||(me=new Ln(4,4,{type:On,samples:4}),Ee=new Ex(_,me),Ee.addPass(new Tx(y,N)),Ee.addPass(new ir(new tt(4,4),.34,.5,1)),Ee.addPass(new Cx),Ee.setPixelRatio(_.getPixelRatio()),Ae&&we&&Ee.setSize(Ae,we))}let Ce=null;const Ze=new tt;function ht(){Ce||(Ce=new xM(_,{samples:f.glowSamples??0}),_.getDrawingBufferSize(Ze),Ce.setSize(Ze.x,Ze.y))}const Mt={PointLight:3,SpotLight:2},Z={PointLight:0,SpotLight:0},Be=new Set(ee.map(P=>P.beam));let pe=null,ke=!1,He="";const Se=P=>{for(let Y=P.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function ot(){if(pe||(pe=[],y.traverse(P=>{(P.isPointLight||P.isSpotLight)&&pe.push(P)})),!f.lightBudget){if(ke){for(const P of pe)P.visible=Be.has(P)?f.windowLight:!0;ke=!1}return}if(ke=!0,f.shadowMix===!1&&C){const P=!!f.sunShadows&&C.intensity>0;C.castShadow!==P&&(C.castShadow=P,_.shadowMap.needsUpdate=!0)}if(f.lampShadows){const P=[...ae.values()].filter(Y=>Y.cfg.level===T.id&&Ie(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!C?.castShadow}`;if(P!==He){He=P;const Y=new Map(We.map(de=>[de,de.castShadow]));ft();let ne=!1;for(const[de,ve]of Y)de.castShadow!==ve&&(de.shadow.needsUpdate=!0,ne=!0);ne&&(_.shadowMap.needsUpdate=!0)}}for(const P of["PointLight","SpotLight"]){const Y=[],ne=[];for(const ve of pe)if(ve.type===P){if(Be.has(ve)&&!f.windowLight){ve.visible=!1;continue}Se(ve)&&(ve.intensity>0||ve.castShadow?Y:ne).push(ve)}Z[P]=Math.max(Z[P],Mt[P],Y.length);let de=Z[P]-Y.length;for(const ve of Y)ve.visible=!0;for(const ve of ne)ve.visible=de>0,de--}}let $e=null,Ht=[];const Pt={calls:0,tris:0},un=_.getContext();let wn=0,Xi=0,ss=null;function jn(){y.traverse(P=>{P.isLight&&P.shadow?.map&&(P.shadow.map.dispose(),P.shadow.map=null,P.shadow.needsUpdate=!0)}),_.shadowMap.needsUpdate=!0,F=3}function H(P){if(P<wn)return;wn=P+2e3;const Y=un.getError();for(let ne=0;ne<8&&un.getError()!==un.NO_ERROR;ne++);if(Y!==un.INVALID_OPERATION&&Y!==un.OUT_OF_MEMORY){Xi=0;return}Xi++,Xi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),f.glowLite&&Ee&&Ye(),jn()):Xi===4&&f.lampShadows&&(ss=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${ss}`),f.lampShadows=!1,He="",ft(),jn())}const le=P=>{const Y=$e?performance.now():0;$e&&Ht.push(Y),$e&&_.info.reset(),ge(P),H(performance.now()),$e&&($e.push(performance.now()-Y),Pt.calls=_.info.render.calls,Pt.tris=_.info.render.triangles)},ge=P=>{ot();const Y=oe.length>0&&_.shadowMap.needsUpdate;if(Y)for(const ne of oe)ne.visible=!0;if(f.glow?f.glowLite?(ht(),Ce.render(y,N)):(Oe(),Ee.render(P)):_.render(y,N),Y)for(const ne of oe)ne.visible=!1};let Ne=0;const j={az:D,el:I,dist:30,target:x.clone(),goal:{az:D,el:I,dist:30,target:x.clone()},zoom:1,focus:null,pan:new $,framed:x.clone()},Te={az:D,el:I,zoom:1,pan:new $},Re=(P,Y)=>Y+((P-Y)%360+540)%360-180;let Ae=1,we=1,st=0,je=0,nt=0;const mt=new $,Lt=new $,Xt=new $,jt=new $;function on(P,Y){const ne=Hn(P),de=Hn(Y);jt.set(-Math.sin(ne)*Math.cos(de),-Math.sin(de),-Math.cos(ne)*Math.cos(de)),Lt.set(Math.cos(ne),0,-Math.sin(ne)),Xt.crossVectors(Lt,jt)}function ln(P,Y,ne,de){on(Y,ne);const ve=P.getCenter(new $),Xe=Math.max(.3,(we-st-je)/we),Ve=Math.tan(Hn(N.fov/2))*de*Xe,Qe=Math.max(.4,(Ae-nt)/Ae),at=Math.tan(Hn(N.fov/2))*N.aspect*de*Qe;let Rt=0;for(let En=0;En<8;En++){mt.set(En&1?P.max.x:P.min.x,En&2?P.max.y:P.min.y,En&4?P.max.z:P.min.z).sub(ve);const Qr=mt.dot(jt);Rt=Math.max(Rt,Math.abs(mt.dot(Lt))/at-Qr,Math.abs(mt.dot(Xt))/Ve-Qr)}return{dist:Rt,center:ve}}function S(){const P=j.focus;let Y,ne=.96;const de=T.elevation,ve=T.wallHeight;if(P?.kind==="room"){const at=e.rooms.find(Rt=>Rt.id===P.id);Y=new _i(new $(at.x,de,at.z),new $(at.x+at.w,de+ve*.75,at.z+at.d)),ne=.84}else if(P?.kind==="ac"){const at=dt.get(P.id),Rt=at.group.getWorldPosition(new $),En=new $(0,0,1).applyQuaternion(at.group.quaternion);Y=new _i().setFromCenterAndSize(new $(Rt.x+En.x*1.3,de+1.25,Rt.z+En.z*1.3),new $(3.6,2.6,3.6)),ne=.92}else{const at=T.bounds;Y=new _i(new $(at.minX,de,at.minZ),new $(at.maxX,de+ve*.8,at.maxZ))}const{dist:Xe,center:Ve}=ln(Y,j.goal.az,j.goal.el,ne);j.goal.dist=Xe*j.zoom,j.framed.copy(Ve);const Qe=T.bounds;j.goal.target.copy(Ve).add(j.pan),j.goal.target.x=ko(j.goal.target.x,Qe.minX-zo,Qe.maxX+zo),j.goal.target.z=ko(j.goal.target.z,Qe.minZ-zo,Qe.maxZ+zo),j.pan.subVectors(j.goal.target,Ve)}function X(P,Y,ne){const de=Hn(j.goal.az),ve=2*ne*Math.tan(Hn(N.fov/2))/we,Xe=-Y*ve/Math.max(OM,Math.sin(Hn(j.goal.el)));return{x:Math.cos(de)*P*ve-Math.sin(de)*Xe,z:-Math.sin(de)*P*ve-Math.cos(de)*Xe}}let ie=!1;function te(){const P=Math.abs(Re(j.goal.az,D)-D)>1||Math.abs(j.goal.el-I)>1||Math.abs(j.zoom-1)>.01||j.pan.lengthSq()>.01;P!==ie&&(ie=P,c(P))}function K(){j.focus?.kind!=="ac"&&(Te.az=j.goal.az,Te.el=j.goal.el),j.focus||(Te.zoom=j.zoom,Te.pan.copy(j.pan)),te()}function xe(P,Y=!1){const ne=Wt||dn||performance.now()<At,de=Y?1:1-Math.exp(-P*(ne?28:5.5)),ve=j.goal,Xe=Math.abs(ve.az-j.az)+Math.abs(ve.el-j.el)+Math.abs(ve.dist-j.dist)*2+j.target.distanceTo(ve.target)*4,Ve=we/(2*Math.tan(Hn(N.fov)/2)),Qe=v*.5;Ne=(Hn(Math.abs(ve.az-j.az)+Math.abs(ve.el-j.el))*de*Qe/j.dist+Math.abs(ve.dist-j.dist)*de/j.dist*(Qe/j.dist)+j.target.distanceTo(ve.target)*de/j.dist)*Ve,j.az+=(ve.az-j.az)*de,j.el+=(ve.el-j.el)*de,j.dist+=(ve.dist-j.dist)*de,j.target.lerp(ve.target,de),on(j.az,j.el),N.position.copy(j.target).addScaledVector(jt,-j.dist),N.up.set(0,1,0),N.lookAt(j.target);const at=Hn(j.az);for(const{house:Rt}of B.values())Rt.view(Math.sin(at),Math.cos(at));return Gt(j.az),Xe>.002}function he(P){let Y=!1;for(const{house:ne}of B.values()){const de=ne.update(P);de&&(Y=!0),de==="stopped"&&(b=!0)}return Y}function Me(P={}){let Y=0;for(const[ne,de]of ae)de.apply(t.state.lights[ne],{...P,delay:P.stagger?.25+Y++*.06:0});for(const[ne,de]of dt)de.apply(t.state.acs[ne],P);nn()}const ye=t.on(P=>{P.type!=="tick"&&(P.type==="light"?ae.get(P.id).apply(t.state.lights[P.id]):P.type==="ac"?dt.get(P.id).apply(t.state.acs[P.id]):Me(),nn())}),Pe=new vm,lt=new tt;let it=null,_e=null;function et(P,{zones:Y=!1}={}){const ne=n.getBoundingClientRect();lt.set((P.clientX-ne.left)/ne.width*2-1,-((P.clientY-ne.top)/ne.height)*2+1),Pe.setFromCamera(lt,N);const de=Pe.intersectObjects(Ft,!1),ve=de.find(Xe=>Xe.object.userData.kind!=="room");if(ve)return ve.object.userData;if(Y){const Xe=[...k].filter(([Qe])=>Qe.startsWith(`${T.id}|`)).map(([,Qe])=>Qe);let Ve=null;for(const Qe of Pe.intersectObjects(Xe,!1)){const at=Qe.object.userData;if(!at.mask||!Qe.uv)continue;const Rt=Math.min(at.W-1,Math.floor(Qe.uv.x*at.W)),En=Math.min(at.H-1,Math.floor((1-Qe.uv.y)*at.H));at.mask[Rt+En*at.W]&&(!Ve||Qe.object.renderOrder>Ve.renderOrder)&&(Ve=Qe.object)}if(Ve)return{kind:"group",id:Ve.userData.id,x:P.clientX-ne.left,y:P.clientY-ne.top}}return de.length?de[0].object.userData:null}const Et=36;function Ct(P){const Y=n.getBoundingClientRect(),ne=P.clientX-Y.left,de=P.clientY-Y.top;lt.set(ne/Y.width*2-1,-(de/Y.height)*2+1),Pe.setFromCamera(lt,N);const ve=new Map;for(const Xe of Pe.intersectObjects(Ft,!1)){const Ve=Xe.object.userData;Ve.kind!=="room"&&ve.set(`${Ve.kind}|${Ve.id}`,{kind:Ve.kind,id:Ve.id,d:0})}for(const Xe of[...ae.values(),...dt.values()]){if(!Xe.group.visible||(Xe.anchor(mt).project(N),mt.z>1))continue;const Ve=Math.hypot((mt.x*.5+.5)*Ae-ne,(-mt.y*.5+.5)*we-de),Qe=Xe.hit.userData,at=`${Qe.kind}|${Qe.id}`;Ve<Et&&(!ve.has(at)||ve.get(at).d>Ve)&&ve.set(at,{kind:Qe.kind,id:Qe.id,d:Ve})}return[...ve.values()].sort((Xe,Ve)=>Xe.d-Ve.d)}function St(P){return P?.kind==="light"?ae.get(P.id):P?.kind==="ac"?dt.get(P.id):null}function qt(P){const Y=St(P);return Y?(Y.anchor(mt).project(N),{x:(mt.x*.5+.5)*Ae,y:(-mt.y*.5+.5)*we}):null}function Ge(P,Y){for(const[ne,de]of k)ne.endsWith(`|${P}`)&&(de.userData.goal=Y?1:z)}function tn(P){if(it?.kind===P?.kind&&it?.id===P?.id)return;const ne=St(it);ne&&(ne.hoverGoal=0),it?.kind==="group"&&Ge(it.id,!1),it=P&&P.kind!=="room"?P:null;const de=St(it);de&&(de.hoverGoal=1),it?.kind==="group"&&Ge(it.id,!0),n.style.cursor=it?"pointer":_e?.moved?"grabbing":"grab",i(it?{...it,...qt(it)}:null),nn()}const ct=new Map;let Wt=null,dn=null,bt=null,Qt=0,At=0;const Zt=()=>{const[P,Y=P]=ct.values();return[P,Y]},Bn=()=>{const[P,Y]=Zt();return Math.max(1,Math.hypot(P.x-Y.x,P.y-Y.y))},It=(P,Y)=>{const ne=n.getBoundingClientRect();return{x:P-ne.left-Ae/2+nt/2,y:Y-ne.top-we/2-(st-je)/2}},kn=()=>{const[P,Y]=Zt();return It((P.x+Y.x)/2,(P.y+Y.y)/2)},xi=P=>{const Y=X(P.x,P.y,j.goal.dist);return{x:j.goal.target.x+Y.x,z:j.goal.target.z+Y.z}};function qr(P,Y){const ne=X(Y.x,Y.y,j.goal.dist);j.pan.set(P.x-ne.x-j.framed.x,0,P.z-ne.z-j.framed.z),S(),K(),nn()}function wa(P,Y,ne){j.zoom=ko(P,NM,FM),S(),qr(Y,ne)}function Ea(){Wt={fingers:Math.min(2,ct.size),spread:Bn(),zoom:j.zoom,spot:xi(kn())}}const $f=()=>wa(Wt.zoom*Wt.spread/Bn(),Wt.spot,kn());m("pointerdown",P=>{n.setPointerCapture(P.pointerId),ct.set(P.pointerId,{x:P.clientX,y:P.clientY});const Y=P.pointerType==="mouse"&&(P.button===1||P.button===2||P.shiftKey);if(ct.size===2||Y){Ea(),_e=null,tn(null),Y&&(n.style.cursor="grabbing");return}if(ct.size>2)return;_e={x:P.clientX,y:P.clientY,az:j.goal.az,el:j.goal.el,moved:!1};const ne=r?et(P,{zones:!0}):null,de=o?Ct(P):[];if(ne&&ne.kind!=="room"||de.length>1){const ve=_e,Xe={x:P.clientX,y:P.clientY};ve.hold=setTimeout(()=>{_e!==ve||ve.moved||(ve.held=!0,de.length>1?o(de,Xe,"hold"):(St(ne)?.bump?.(),r(ne)),nn())},450)}}),m("pointermove",P=>{if(ct.has(P.pointerId)&&ct.set(P.pointerId,{x:P.clientX,y:P.clientY}),Wt){ct.size>=Wt.fingers&&$f();return}if(_e){const Y=P.clientX-_e.x,ne=P.clientY-_e.y;!_e.moved&&Math.hypot(Y,ne)>5&&(_e.moved=!0,clearTimeout(_e.hold),tn(null),n.style.cursor="grabbing"),_e.moved&&(j.goal.az=_e.az-Y*.35,j.goal.el=ko(_e.el+ne*.3,IM,UM),S(),K(),nn());return}tn(et(P,{zones:!0}))}),m("pointerup",P=>{if(ct.delete(P.pointerId),Wt){ct.size?ct.size>=2&&Ea():(Wt=null,n.style.cursor="grab");return}if(!_e)return;const Y=_e.moved||_e.held;if(clearTimeout(_e.hold),_e=null,n.style.cursor="grab",Y)return;if(o){const de=Ct(P);if(de.length>1){o(de,{x:P.clientX,y:P.clientY},"tap"),nn();return}}const ne=et(P);if(!ne){s(null);return}ne.kind==="light"&&ae.get(ne.id).bump(),s(ne),nn()}),m("pointercancel",P=>{ct.delete(P.pointerId),ct.size?Wt&&ct.size>=2&&Ea():(Wt=null,n.style.cursor="grab"),_e&&clearTimeout(_e.hold),_e=null}),m("contextmenu",P=>P.preventDefault()),m("pointerleave",()=>{_e||tn(null)}),m("wheel",P=>{P.preventDefault();const Y=P.ctrlKey||P.metaKey,ne=P.deltaMode===1||P.deltaX===0&&P.wheelDeltaY!==0&&P.wheelDeltaY%120===0;P.timeStamp-Qt>160&&(bt=ne?"zoom":"pan"),Qt=P.timeStamp,At=performance.now()+200;const de=P.deltaMode===1?16:1;if(Y||bt==="zoom"){const Xe=It(P.clientX,P.clientY);wa(j.zoom*Math.exp(P.deltaY*de*(Y?.0075:.0015)),xi(Xe),Xe);return}const ve=X(P.deltaX*de,P.deltaY*de,j.goal.dist);j.pan.x+=ve.x,j.pan.z+=ve.z,S(),K(),nn()},{passive:!1}),m("gesturestart",P=>{if(ct.size)return;P.preventDefault();const Y=It(P.clientX,P.clientY);dn={zoom:j.zoom,spot:xi(Y),m:Y}}),m("gesturechange",P=>{dn&&(P.preventDefault(),wa(dn.zoom/P.scale,dn.spot,dn.m))}),m("gestureend",()=>{dn=null}),n.style.cursor="grab";let hi=0,Ta=0,ws=0,cr=!1,vh=D;function nn(P=2){ws=Math.max(ws,P),cr&&!hi&&(Ta=performance.now(),Kr=0,hi=requestAnimationFrame(Ca))}let Yr=0,Kr=0;function Xf(P){if(!(f.maxFps>0))return!1;const Y=1e3/f.maxFps;return Yr+=Kr?P-Kr:Y,Kr=P,Yr<Y-1.5?!0:(Yr=Math.min(Yr-Y,Y),!1)}const Aa=.08,qf=.5,hr=()=>Math.min(window.devicePixelRatio||1,f.pixelRatio),xh=()=>f.motionPixelRatio>0?Math.min(hr(),f.motionPixelRatio):hr();let Zr=Aa,Es=0;function Mh(P,Y=!1,ne=!1){return!Y&&P===Es?!1:(Es=P,_.setPixelRatio(P),_.setSize(Ae,we,!1),Ee?.setPixelRatio(P),Ee?.setSize(Ae,we),Ce&&(_.getDrawingBufferSize(Ze),Ce.setSize(Ze.x,Ze.y,ne)),!0)}function Ca(P){if(hi=0,Xf(P)){cr&&(hi=requestAnimationFrame(Ca));return}const Y=Math.min(.05,(P-Ta)/1e3);Ta=P;let ne=xe(Y);Zr=ne&&Ne>=qf||_e?0:Zr+Y;const de=q.some(Ve=>Ve.movie.playing),ve=Zr<Aa||de?xh():hr(),Xe=ve>Es&&Es>0&&f.sharpFade>0&&!!Ce&&f.glow&&f.glowLite;Mh(ve,!1,Xe)&&(ne=!0,Xe&&Ce.startFade(f.sharpFade)),Ce?.fading&&(ne=!0),ne=he(Y)||ne;for(const Ve of ae.values())ne=Ve.update(Y)||ne;for(const Ve of dt.values())ne=Ve.update(Y)||ne;ne=Le.update(Y)||ne;for(const Ve of k.values()){const Qe=Ve.material.opacity,at=Ve.userData.goal;Math.abs(Qe-at)>.005?(Ve.material.opacity=Qe+(at-Qe)*(1-Math.exp(-Y*8)),ne=!0):Qe!==at&&(Ve.material.opacity=at,ne=!0)}if(F>0||!ne&&(b||Math.abs(j.az-vh)>1)){if(F>0||b)for(const Ve of Fe)Ve.needsUpdate=!0;_.shadowMap.needsUpdate=!0,F=Math.max(0,F-1),b=!1,vh=j.az,ne=!0}(ne||ws>0)&&(le(Y),ws=Math.max(0,ws-1),it&&ne&&i({...it,...qt(it)})),cr&&(ne||ws>0||Es!==hr()&&!q.some(Ve=>Ve.movie.playing))&&(hi=requestAnimationFrame(Ca))}function Jr(){const P=n.getBoundingClientRect();!P.width||!P.height||(Ae=P.width,we=P.height,Mh(Zr<Aa?xh():hr(),!0),N.aspect=Ae/we,N.setViewOffset(Ae,we,nt/2,-(st-je)/2,Ae,we),N.updateProjectionMatrix(),S(),nn(3))}const jr={lights:ae,acs:dt,zoneMeshes:k,setInsets(P,Y,ne=0){st=P,je=Y,nt=ne,Jr()},resize:Jr,get level(){return T.id},setLevel(P){const Y=M.get(P);!Y||Y===T||(T=Y,xt(),j.focus&&Sh(j.focus)!==T.id&&(j.focus=null),Gt(j.az),S(),K(),nn(4),a(T.id))},focus(P){const Y=P&&Sh(P);Y&&Y!==T.id&&jr.setLevel(Y),j.focus=P,j.zoom=P?1:Te.zoom,P?j.pan.set(0,0,0):j.pan.copy(Te.pan),j.goal.az=Re(P?.kind==="ac"?yh(dt.get(P.id).cfg):Te.az,j.goal.az),j.goal.el=P?.kind==="ac"?30:Te.el,S(),te(),nn()},setTimers(P){let Y=!1;for(const[ne,de]of ae)Y=de.setTimer(P.get(ne)||null)||Y;Y&&nn(2)},setPresence(P,Y){Le.set(P,Y),ae.get(P)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),nn(3)},setGraphics(P){const Y=f.batch;if(Object.assign(f,P),("pixelRatio"in P||"motionPixelRatio"in P)&&Jr(),("glow"in P||"glowLite"in P)&&f.glow&&(f.glowLite?ht():Oe()),"glowSamples"in P&&Ce&&(Ce.dispose(),Ce=null),f.glowLite&&Ee&&Ye(),"shadowMix"in P&&f.shadowMix!==!1&&(pt.castShadow=f.sunShadows),"lampShadows"in P||"lampShadowCap"in P||"lightBudget"in P||"shadowMix"in P){He="",ft();for(const ne of Fe)ne.needsUpdate=!0}if("sunShadows"in P&&(pt.castShadow=f.sunShadows),"sunDetail"in P&&(pt.shadow.mapSize.setScalar(f.sunDetail),pt.shadow.map?.dispose(),pt.shadow.map=null),"windowLight"in P)for(const{beam:ne}of ee)ne.visible=f.windowLight;return F=3,_.shadowMap.needsUpdate=!0,nn(4),"antialias"in P&&P.antialias!==_.getContextAttributes()?.antialias||"batch"in P&&!!P.batch!=!!Y||"fastShaders"in P&&!!P.fastShaders!==g.oneTapLampShadows||"lightCull"in P&&!!P.lightCull!==g.lightCull},get graphics(){return{...f,drawnPixelRatio:_.getPixelRatio(),size:[Math.round(Ae),Math.round(we)],fault:ss}},measure(P=3){return new Promise(Y=>{const ne=j.goal.az;let de=0;const ve=performance.now(),Xe=Ve=>{de++,j.goal.az=ne+(Ve-ve)/1e3*40,S(),nn(2),Ve-ve<P*1e3?requestAnimationFrame(Xe):(j.goal.az=ne,S(),nn(3),Y(Math.round(de/(Ve-ve)*1e4)/10))};requestAnimationFrame(Xe)})},bench(P=4){return new Promise(Y=>{const ne=j.goal.az;$e=[],Ht=[],_.info.autoReset=!1;const de=performance.now(),ve=(Ve,Qe)=>{const at=[...Ve].sort((Rt,En)=>Rt-En);return at.length?Math.round(at[Math.min(at.length-1,Math.floor(at.length*Qe))]*10)/10:null},Xe=Ve=>{if(j.goal.az=ne+(Ve-de)/1e3*40,S(),nn(2),Ve-de<P*1e3){requestAnimationFrame(Xe);return}const Qe=$e,at=Ht,Rt=at.slice(1).map((En,Qr)=>En-at[Qr]);$e=null,_.info.autoReset=!0,j.goal.az=ne,S(),nn(3),Y({fps:Math.round(at.length/((Ve-de)/1e3)*10)/10,frameMed:ve(Rt,.5),frameP90:ve(Rt,.9),frameP99:ve(Rt,.99),maxFps:f.maxFps||0,cpuMed:ve(Qe,.5),cpuP90:ve(Qe,.9),calls:Pt.calls,tris:Pt.tris,programs:_.info.programs?.length,lights:pe?.filter(En=>En.visible&&Se(En)).length??null,fastShaders:{...Ac},renderPixelRatio:Es,graphics:jr.graphics})};requestAnimationFrame(Xe)})},setSun(P){Ue=P&&Number.isFinite(P.azimuth)&&Number.isFinite(P.elevation)?P:null,fe(),F=2,nn(3)},setGroups(P){for(const Y of k.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();k.clear();for(const Y of e.levels){const{group:ne,meshes:de}=cM(e,P,Y);B.get(Y.id).group.add(ne);for(const[ve,Xe]of de)Xe.userData.goal=z,Xe.material.opacity=z,k.set(`${Y.id}|${ve}`,Xe)}nn(3)},showGroup(P,Y){for(const[ne,de]of k)ne.endsWith(`|${P}`)&&(de.userData.goal=Y?1:z);nn()},highlight(P,Y){const ne=ae.get(P);return ne?(ne.cfg.level!==T.id&&jr.setLevel(ne.cfg.level),ne.highlight(Y),nn(),!0):!1},resetView(){Te.az=D,Te.el=I,Te.zoom=1,Te.pan.set(0,0,0),j.zoom=1,j.pan.set(0,0,0),j.goal.az=Re(j.focus?.kind==="ac"?yh(dt.get(j.focus.id).cfg):D,j.goal.az),j.goal.el=j.focus?.kind==="ac"?30:I,S(),te(),nn()},intro(){Me({instant:!0});for(const P of ae.values())P.level=0,P.write();for(const P of dt.values())P.power=0;Me({stagger:!0}),S(),j.az=j.goal.az-16,j.el=j.goal.el+9,j.dist=j.goal.dist*1.28,j.target.copy(j.goal.target),nn(4)},setRunning(P){cr=P,P?nn(4):hi&&(cancelAnimationFrame(hi),hi=0)},renderer:_,dispose({keepRenderer:P=!1}={}){ye(),p.abort(),cr=!1,hi&&cancelAnimationFrame(hi),hi=0,Ye(),me?.dispose(),Ce?.dispose();for(const de of U)de.dispose();if(!P){_.dispose(),_.forceContextLoss();return}const Y=new Set,ne=de=>{de&&!Y.has(de)&&(Y.add(de),de.dispose())};y.traverse(de=>{ne(de.geometry);for(const ve of[].concat(de.material||[]))if(!Rx(ve)){for(const Xe of Object.values(ve))Xe?.isTexture&&!Xe.userData.shared&&ne(Xe);ne(ve)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),y.environment?.isTexture&&ne(y.environment),y.background?.isTexture&&ne(y.background)},settle(P=6){for(let Y=0;Y<P;Y+=.05){xe(.05),he(.05);for(const ne of ae.values())ne.update(.05);for(const ne of dt.values())ne.update(.05)}for(const Y of Fe)Y.needsUpdate=!0;_.shadowMap.needsUpdate=!0,le(0)}},yh=P=>D+(BM[P.wall]??0);function Sh(P){return P.kind==="room"?e.rooms.find(Y=>Y.id===P.id)?.level:(P.kind==="ac"?dt:ae).get(P.id)?.cfg.level}return Me({instant:!0}),Jr(),xe(0,!0),jr}const BM={north:-14,west:14,south:0,east:0};function L(n,e,...t){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[o,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[c,h]of Object.entries(a))r.style.setProperty(c,h);else r.setAttribute(o,a===!0?"":a);for(const o of t.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const Wn=(n,e,t)=>Math.min(t,Math.max(e,n));function Pr({min:n,max:e,step:t=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:c=t}){const h=L("div.slider-fill"),l=L("div.slider-thumb"),d=L("div.slider-track",{vars:{"--gradient":s}},h,l),u=L(`div.slider${r?".compact":""}`,d,o?L("div.slider-scale",L("span",o[0]),L("span",o[1])):null);let f=i;const g=y=>{f=y,_(),a(f)},_=()=>{u.style.setProperty("--p",String(Wn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${d.clientWidth}px`)).observe(d);const p=y=>{const N=d.getBoundingClientRect(),E=N.height,A=Wn((y.clientX-N.left-E/2)/(N.width-E),0,1),R=n+A*(e-n);return Wn(Math.round(R/t)*t,n,e)};d.addEventListener("pointerdown",y=>{d.setPointerCapture(y.pointerId),u.classList.add("dragging");const N=p(y);N!==f&&g(N)}),d.addEventListener("pointermove",y=>{if(!u.classList.contains("dragging"))return;const N=p(y);N!==f&&g(N)});const m=()=>u.classList.remove("dragging");return d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m),_(),{el:u,set(y){y!==f&&!u.classList.contains("dragging")&&(f=y,_())}}}function kM(n,e,t,{onClose:i}={}){const s=L("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",c,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),o())},c=p=>{p.key==="Escape"&&(p.stopPropagation(),o())};for(const p of t){if(p==="-"){s.append(L("hr"));continue}s.append(L(`button${p.selected?".selected":""}`,{onclick:()=>{o(),p.action()}},L("span",p.label),p.icon))}n.append(s);const h=n.getBoundingClientRect(),l=e.getBoundingClientRect(),d=s.offsetWidth,u=s.offsetHeight,f=l.top-h.top<u+16,g=Wn(l.right-h.left-d,10,h.width-d-10);s.style.left=`${g}px`,s.style.top=f?`${l.bottom-h.top+8}px`:`${l.top-h.top-u-8}px`;const _=Wn((l.left+l.width/2-h.left-g)/d*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",c,!0)},0),o}function zM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,r=Math.max(t,i,s),o=r-Math.min(t,i,s);let a=0;return o>0&&(r===t?a=(i-s)/o%6:r===i?a=(s-t)/o+2:a=(t-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function xl(n,e,t=1){const i=s=>{const r=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Ml=.12;function HM({value:n,onInput:e}){const t=L("div.pad-thumb"),i=L("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const r=(h,l,d)=>{i.classList.remove("empty"),t.style.left=`${h*100}%`,t.style.top=`${l*100}%`,t.style.background=d},o=h=>{const l=h&&zM(h);if(!l){i.classList.add("empty");return}r(l.h/360,Wn((1-l.s)/(1-Ml),0,1),xl(l.h,l.s,1))},a=h=>{const l=i.getBoundingClientRect(),d=Wn((h.clientX-l.left)/l.width,0,1),u=Wn((h.clientY-l.top)/l.height,0,1),f=xl(Math.min(359.9,d*360),1-u*(1-Ml),1);r(d,u,f),e(f)};i.addEventListener("pointerdown",h=>{try{i.setPointerCapture(h.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(h)}),i.addEventListener("pointermove",h=>{s&&a(h)});const c=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",c),i.addEventListener("pointercancel",c),i.addEventListener("keydown",h=>{const l={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[h.key];if(!l)return;h.preventDefault();const d=Wn((parseFloat(t.style.left)||0)/100+l[0],0,1),u=Wn((parseFloat(t.style.top)||0)/100+l[1],0,1),f=xl(Math.min(359.9,d*360),1-u*(1-Ml),1);r(d,u,f),e(f)}),o(n),{el:i,set(h){s||o(h)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Of=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const r=Of(s);i.appendChild(r)}),i},VM=(n,e={})=>{const i={...GM,...e};return Of(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sl=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cd=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dd=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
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
 */const fd=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],md={power:nS,sun:fd,sofa:_S,film:My,moon:Yy,door:gy,ceiling:Ly,pendant:Fy,spots:ld,floor:Iy,table:Dy,strip:dd,chandelier:Ty,sconce:Ny,track:xS,linear:cd,cove:Jy,mirror:iS,garden:Sy,downlight:uy,pictureLight:Ey,stepLight:wy,uplight:ES,lantern:Uy,cluster:XM,ring:RS,flood:fd,utensils:US,pencil:Qy,wand:OS,car:ny,evCharger:xy,curtain:Zy,shutter:QM,cool:gS,heat:yy,dry:vy,fan:Sl,auto:rS,wind:BS,leaf:ky,down:sy,back:ry,plus:tS,minus:cd,thermo:AS,sliders:pS,check:iy,home:Cy,settings:hS,ac:$M,folder:by,plug:hd,dim:wS,bright:bS,tv:LS,bed:JM,palette:Ky,sparkles:dd,close:kS,shield:uS,link:zy,copy:py,chat:Xy,book:ey,terminal:TS,rotate:oS,globe:Ay,laptop:Oy,clock:dy,box:yl,download:_y,undo:DS,activity:WM,key:Py,external:KM,camera:ty,stop:SS,homeassistant:Ry,phone:mS,radar:ud,ok:hy,alert:cy,next:oy,unlink:IS,spinner:Gy,bridge:lS,bulb:ld,list:Hy,trash:PS,fit:cS,redo:sS,map:Wy,opening:my,furniture:YM,layers:By,stairs:ly,rotateCw:aS,zoomIn:zS,zoomOut:HS,split:yS,duplicate:fy,window:qM,room:MS,switch:CS,outlet:hd,ceilingFan:Sl,speaker:vS,soundbar:ZM,appliance:yl,washer:pd,dryer:pd,fridge:yl,maximize:$y,minimize:qy,lock:Vy,presence:ud,bike:jM,floorFan:Sl,volume:NS,muted:FS,play:eS,pause:jy,skipBack:dS,skipFwd:fS,up:ay};function qe(n,e=18,t=1.8){const i=VM(md[n]||md.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const Pc="house3d:kiosk",Lc="house3d-kiosk",GS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,VS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Bf(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function gd(n,e){if(!n||n.getElementById(Lc))return!!n;const t=document.createElement("style");return t.id=Lc,t.textContent=e,n.appendChild(t),!0}function _d(n){n?.getElementById(Lc)?.remove()}const _h=()=>{try{return localStorage.getItem(Pc)==="1"}catch{return!1}};function kf(){const{main:n,root:e}=Bf(),t=gd(n,GS),i=gd(e,VS);return t&&i}function zf(){const{main:n,root:e}=Bf();_d(n),_d(e)}function WS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function $S(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function XS(){const n=!_h();try{n?localStorage.setItem(Pc,"1"):localStorage.removeItem(Pc)}catch{}return n?(WS(),{on:n,ok:kf()}):(zf(),$S(),{on:n,ok:!0})}function qS(){if(_h()){let n=0;const e=setInterval(()=>{(kf()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",zf)}const YS=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Dc=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],KS=[-60,-30,-15,0,15,30,60],ZS=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Hf(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":Dc.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function JS(n,e){const t={};for(const[i,s]of Object.entries(n)){const r=e.lightCfg.get(i),o=r&&ii(r)?r.link.id:null;if(!o)continue;const a=o.split(".")[0];a==="cover"?t[o]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[o]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[o]={state:s.on?"on":"off"}}return t}function jS(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function vd(n,e,{remove:t=!1}={}){const i=Dn();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,r=c=>i.callApi("DELETE",c).catch(()=>{});if(t)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{removed:!0};const o=JS(n.lights,e);if(!Object.keys(o).length)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:o});const a=jS(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Hf(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:o}}]}):await r(`config/automation/config/${s}`),{linked:Object.keys(o).length,automation:!!a}}async function xd(){return structuredClone(await Fd()||await kc())}function QS(n,e,t){const i=L("div.rt-body"),s=L("div.sheet-sub","Scenes you can run with a button, at a time, or at sunset"),r=L("div.rt-head-slot"),o=t.sheetHead("Scenes & automations",s,r);o.classList.add("rt-sticky");const a=[o,i],c=n.lights.filter(g=>!g.dumb&&!(g.plate&&!ii(g))),h=new Map(n.rooms.map(g=>[g.id,g.name])),l=new Map;for(const g of c)l.has(g.room)||l.set(g.room,[]),l.get(g.room).push(g);function d(){r.replaceChildren();const g=n.scenes;i.replaceChildren(L("button.pill.primary.rt-new",{onclick:()=>{u(null)}},qe("plus",15),"New scene"),g.length?L("div.rt-list",g.map(_=>L("div.rt-row",L("span.rt-ic",qe(_.icon,18)),L("div.rt-txt",L("b",_.name),L("small",_.routine?Hf(_.routine.when):"Button only")),L("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(_.id),t.toast(`${_.name} on`)}},qe("play",15)),L("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>u(_)},qe("pencil",15)),L("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>f(_)},qe("trash",15))))):null,L("div.sheet-note",qe("sparkles",16),L("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function u(g){const _=g?structuredClone({...g,routine:g.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},p=_.routine.when;p.days||=Dc.map(([I])=>I),p.at||="22:30",p.offset??=0;const m=L("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:_.name,oninput:I=>{_.name=I.target.value}}),y=L("div.disp-seg"),N=()=>y.replaceChildren(...YS.map(I=>L(`button.pill.rt-icon${_.icon===I?".on":""}`,{onclick:()=>{_.icon=I,N()}},qe(I,16)))),E=L("div.rt-devices"),A=()=>E.replaceChildren(...[...l].map(([I,U])=>L("div.rt-room",L("div.rt-room-head",L("b",h.get(I)||I),L("button.pill",{onclick:()=>{for(const C of U)_.lights[C.id]={on:!0,...C.capabilities.includes("brightness")?{brightness:1}:{}};A()}},"All on"),L("button.pill",{onclick:()=>{for(const C of U)_.lights[C.id]={on:!1};A()}},"All off"),L("button.pill",{onclick:()=>{for(const C of U)delete _.lights[C.id];A()}},"Not in scene")),U.map(C=>{const F=_.lights[C.id],b=F?F.on?"on":"off":"skip",B=V=>{V==="skip"?delete _.lights[C.id]:V==="off"?_.lights[C.id]={on:!1}:_.lights[C.id]={on:!0,...C.capabilities.includes("brightness")?{brightness:F?.brightness??1}:{}},A()},k=b==="on"&&C.capabilities.includes("brightness")?Pr({min:5,max:100,step:1,value:Math.round((F.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:V=>{_.lights[C.id].brightness=V/100}}).el:null;return L(`div.rt-dev${b!=="skip"?".picked":""}`,{"data-id":C.id},L("div.rt-dev-top",L("span.rt-dev-ic",qe(C.type,15)),L("span.rt-dev-name",C.name,ii(C)?null:L("small"," · not linked")),L("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([V,z])=>L(`button.pill${b===V?".on":""}`,{onclick:()=>B(V)},z)))),k)})))),R=L("div.disp-seg"),O=L("div.rt-when"),x=()=>{R.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([U,C])=>L(`button.pill${p.kind===U?".on":""}`,{onclick:()=>{p.kind=U,x()}},C)));const I=L("div.disp-seg",Dc.map(([U,C])=>L(`button.pill${p.days.includes(U)?".on":""}`,{onclick:()=>{p.days=p.days.includes(U)?p.days.filter(F=>F!==U):[...p.days,U],p.days.length||(p.days=[U]),x()}},C)));O.replaceChildren(p.kind==="time"?L("input.rt-input.rt-time",{type:"time",value:p.at,oninput:U=>{p.at=U.target.value||"22:30"}}):null,p.kind==="sunset"||p.kind==="sunrise"?L("div.disp-seg",KS.map(U=>L(`button.pill${p.offset===U?".on":""}`,{onclick:()=>{p.offset=U,x()}},U===0?"On time":`${U>0?"+":"−"}${Math.abs(U)} min`))):null,p.kind!=="none"?L("div.field-label",L("span","Days")):null,p.kind!=="none"?I:null)},v=new Set(c.map(I=>I.id)),M=e.on(I=>{if(!E.isConnected){M();return}if(I.type!=="light"||!v.has(I.id))return;const U=c.find(b=>b.id===I.id),C=e.state.lights[I.id];_.lights[I.id]=C.on?{on:!0,...U.capabilities.includes("brightness")&&C.brightness!=null?{brightness:C.brightness}:{}}:{on:!1},A();const F=E.querySelector(`[data-id="${CSS.escape(I.id)}"]`);F&&(F.scrollIntoView({block:"nearest",behavior:"smooth"}),F.classList.add("flash"),setTimeout(()=>F.classList.remove("flash"),900))}),T=L("button.pill.primary",{onclick:()=>D()},qe("check",15),"Save");async function D(){if(!_.name.trim()){t.toast("Give the scene a name"),m.focus();return}if(!Object.keys(_.lights).length){t.toast("Pick at least one light (On or Off)");return}T.disabled=!0;try{const I=await xd();I.scenes||=[],_.name=_.name.trim(),_.id||=`${ZS(_.name)}_${Math.random().toString(36).slice(2,6)}`;const U={id:_.id,name:_.name,icon:_.icon,lights:_.lights,routine:{when:{...p}}};p.kind==="none"&&(U.routine.when={kind:"none"});const C=I.scenes.findIndex(b=>b.id===_.id);C>=0?I.scenes[C]={...I.scenes[C],...U}:I.scenes.push(U);const F=await vd(U,e);await Il(I),t.toast(F.skipped?"Saved in House 3D (Home Assistant automations need an admin)":F.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${F.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(I){T.disabled=!1,t.toast(`Could not save: ${I?.message||I}`)}}i.replaceChildren(L("div.field-label",L("span","Name")),m,L("div.field-label",L("span","Icon")),y,L("div.field-label",L("span","Lights")),L("div.rt-tip",qe("sparkles",14),L("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),L("div.disp-seg",L("button.pill",{onclick:()=>{_.lights={};for(const I of c){const U=e.state.lights[I.id];U?.on&&(_.lights[I.id]={on:!0,...I.capabilities.includes("brightness")&&U.brightness!=null?{brightness:U.brightness}:{}})}A(),t.toast(Object.keys(_.lights).length?`${Object.keys(_.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),L("button.pill",{onclick:()=>{for(const I of c)_.lights[I.id]={on:!1};A()}},"Everything off"),L("button.pill",{onclick:()=>{_.lights={},A()}},"Clear")),E,L("div.field-label",L("span","When")),R,O,L("div.rt-actions",L("button.pill",{onclick:()=>d()},"Cancel"),T)),r.replaceChildren(L("button.pill.primary.rt-save-top",{onclick:()=>D()},qe("check",15),"Save")),N(),A(),x(),m.focus()}async function f(g){if(confirm(`Delete “${g.name}”? Its Home Assistant scene and automation go too.`))try{const _=await xd();_.scenes=(_.scenes||[]).filter(p=>p.id!==g.id),await vd(g,e,{remove:!0}),await Il(_),t.toast(`${g.name} deleted`),setTimeout(()=>location.reload(),700)}catch(_){t.toast(`Could not delete: ${_?.message||_}`)}}return d(),{nodes:a,update(){}}}const bl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},eb={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},tb={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Md=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],nb="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",yd="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",ib="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",wl=new Je("#17274f"),fs=new Je,El=n=>`#${n.getHexString()}`;function Tl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function sb(n,e){const t=Wn((n-e.min)/(e.max-e.min),0,1);return fs.set("#1c4fc0").lerp(new Je("#8a3d12"),t).clone()}function rb(n,e,t,{onFocus:i,onMenu:s}){const{state:r}=t,o={room:"all",sheet:null,level:e.levels[0].id};let a=null;const c=new Map(e.rooms.map(H=>[H.id,H.name])),h=e.lights.filter(H=>!H.plate&&!H.dumb&&!H.device);let l=new Map,d=new Map;const u=[];function f(H,le){const ge=H.members.filter(Ne=>t.lightCfg.get(Ne)?.critical);if(!ge.length){p.toggle(H,le);return}for(const Ne of H.members)ge.includes(Ne)||t.setLight(Ne,{on:le});oe(`${H.name}: left ${ge.map(Ne=>t.lightCfg.get(Ne).name).join(", ")} as it is (critical)`)}let g=0;const _=H=>(H?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const y=new Map(e.rooms.map(H=>[H.id,H.level])),N=e.levels.length>1,E=L("canvas",{tabindex:-1}),A=L("div.tooltip"),R=L("div.home-sub"),O=L("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Q},qe("power",21,2.2)),x=L("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},qe("settings",17)),v=L("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(v,"scan")},qe("camera",17)),M=L("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(M,"kiosk")},qe(_h()?"minimize":"maximize",17)),T=L("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Ye({kind:"routines"})},qe("wand",17)),D=L("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(D,"layout")},qe("split",17)),I=L("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(I,"agent")},qe("sparkles",13,2.2),L("span","AI")),U=L("div.scenes"),C=L("div.groups");C.style.display="none";const F=L("div.rooms"),b=L("span.title"),B=L("div.grid"),k=L("section.panel",U,C,F,L("div.list-head",b,L("button.pill",{onclick:()=>Kt(!0)},"All on"),L("button.pill",{onclick:()=>Kt(!1)},"All off")),L("div.devices",B));e.hideRoomList&&k.classList.add("no-list");const V=L("section.sheet.hidden");V.inert=!0;const z=L("div.panel-toast");function oe(H,le=null){z.replaceChildren(...le?[L("span.toast-ai",qe("sparkles",13,2.2),le),L("span",H)]:[H]),z.classList.toggle("ai",!!le),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const ae=L("div.confirm.hidden"),Le=L("div.ring.hidden"),Fe=new Map,We=L("div.floors",{role:"group","aria-label":"Floors",hidden:!N},e.levels.map(H=>{const le=L("span.count.zero","0"),ge=L("button.floor",{"aria-label":H.name,onclick:()=>{rn(H.id)}},L("span",H.name),le);return Fe.set(H.id,{b:ge,count:le}),ge})),q=L("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},qe("fit",15,2)),J=L("div.card-clip",L("div.stage",E,We,q),L("div.tint"),L("header.top",L("div.home",L("div.home-badge",qe("home",17)),L("div",L("div.home-name",e.name),R)),I,M,D,v,T,x,O),A,k,V,z,ae,Le),be=L("div.card.booting",L("div.notch"),J);n.replaceChildren(be);const Ke=new Map;for(const H of e.scenes){const le=L("button.scene",{onclick:()=>{t.applyScene(H.id)}},qe(H.icon,19),H.name);Ke.set(H.id,le),U.append(le)}U.append(L("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Ye({kind:"routines"})}},qe("plus",19),"New"));const Ie="house3d:room",vt=120*1e3,zt=()=>{try{return localStorage.getItem(Ie)||null}catch{return null}},ft=H=>{try{H?localStorage.setItem(Ie,H):localStorage.removeItem(Ie)}catch{}};let dt=Date.now();for(const H of["pointerdown","keydown","wheel"])n.addEventListener(H,()=>{dt=Date.now()},{capture:!0,passive:!0});function Ft(){const H=zt();H&&xt.has(H)&&o.room!==H&&Gt(H)}setInterval(()=>{!o.sheet&&zt()&&Date.now()-dt>vt&&Ft()},15e3);const xt=new Map;for(const H of[{id:"all",name:"All"},...e.rooms.filter(le=>!le.hidden&&le.active!==!1)]){const le=L("span.count.zero","0"),ge=L("button.room",{onclick:()=>{Gt(H.id)}},H.name,le);xt.set(H.id,{b:ge,count:le}),F.append(ge)}function Gt(H){H!=="all"&&!xt.has(H)||(o.room===H&&(H="all"),o.room=H,me(),jn(),xt.get(H).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(H==="all"?null:{kind:"room",id:H}))}function rn(H){o.room!=="all"&&y.get(o.room)!==H&&(o.room="all",me()),a?.setLevel(H),Vt(H)}function Vt(H){o.level!==H&&(o.level=H,N&&o.room==="all"&&me(),jn())}function kt(H){return o.room==="all"||H.room===o.room}function Kt(H){if(o.room==="all"){t.setAllLights(H);return}for(const le of h)le.room===o.room&&!le.critical&&t.setLight(le.id,{on:H})}function Q(){if(Object.values(r.lights).some(le=>le.on)||Object.values(r.acs).some(le=>le.on)){t.setAllLights(!1);for(const le of Object.keys(r.acs))t.acCfg.get(le).critical||t.setAC(le,{on:!1})}else t.setAllLights(!0)}const sn=new Map;function pt(H){const le=H.capabilities.includes("brightness"),ge=()=>H.capabilities.length>0||_(H)||l.has(H.id),Ne=L("div.tile-sub"),j=qn?null:L("button.tile-more",{"aria-label":`${H.name} settings`,onclick:we=>{we.stopPropagation(),Ye({kind:"light",id:H.id})}},qe("sliders",15)),Te=L(`div.tile${le?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":H.name},L("div.bubble",qe(H.plate||H.device||H.capabilities.length?H.type:"plug",19)),L("div.tile-text",L("div.tile-name",H.name),Ne),H.critical?L("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},qe("lock",14,2.2)):null,j,L("div.tile-level"));let Re=null;Te.addEventListener("pointerdown",we=>{if(we.target.closest(".tile-more")||we.button!==0)return;Te.setPointerCapture(we.pointerId);const st=r.lights[H.id];Re={x:we.clientX,y:we.clientY,start:st.on?st.brightness:0,moved:!1,step:null},Te.classList.add("pressed"),qn&&ge()&&(Re.hold=setTimeout(()=>{!Re||Re.moved||(Re=null,Te.classList.remove("pressed"),Ye({kind:"light",id:H.id}))},420))}),Te.addEventListener("pointermove",we=>{if(!Re)return;const st=we.clientX-Re.x;if(Math.hypot(st,we.clientY-Re.y)>8&&clearTimeout(Re.hold),!Re.moved&&le&&Math.abs(st)>6&&Math.abs(st)>Math.abs(we.clientY-Re.y)&&(Re.moved=!0,Te.classList.add("dragging")),Re.moved){const je=Wn(Re.start+st/Te.clientWidth,0,1),nt=Math.round(je*20);nt!==Re.step&&(Re.step,Re.step=nt),t.setLight(H.id,je<.04?{on:!1}:{on:!0,brightness:je})}});const Ae=we=>{if(!Re)return;const st=!Re.moved&&we.type==="pointerup";clearTimeout(Re.hold),Re=null,Te.classList.remove("pressed","dragging"),st&&ue(H.id)};return Te.addEventListener("pointerup",Ae),Te.addEventListener("pointercancel",Ae),Te.addEventListener("keydown",we=>{(we.key===" "||we.key==="Enter")&&(we.preventDefault(),ue(H.id))}),{el:Te,cfg:H,kind:"light",update(){const we=r.lights[H.id];Te.classList.toggle("on",we.on),Te.style.setProperty("--c",El(Jo(we,fs))),Te.style.setProperty("--level",we.on?String(we.brightness):"0");const st=d.get(H.id),je=st?`${Tl(H,we)} · off in ${Ef(st.left)}`:Tl(H,we);Ne.textContent=o.room==="all"&&!qn?`${je} · ${c.get(H.room)}`:je,Te.classList.toggle("timing",!!st),j&&(j.hidden=!ge())}}}function G(H){const le=L("div.tile-sub"),ge=L("div.value"),Ne=L("div.bubble"),j=Ae=>we=>{we.stopPropagation();const st=r.acs[H.id];t.setAC(H.id,{on:!0,target:st.target+Ae})},Te=L("div.tile.ac",{role:"button",tabindex:0,"aria-label":H.name,onclick:()=>Ye({kind:"ac",id:H.id})},Ne,L("div.tile-text",L("div.tile-name",H.name),le),H.critical?L("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},qe("lock",14,2.2)):null,L("div.stepper",L("button",{"aria-label":"Cooler",onclick:j(-1)},qe("minus",15,2.2)),ge,L("button",{"aria-label":"Warmer",onclick:j(1)},qe("plus",15,2.2))),L("button.mini-power",{"aria-label":`${H.name} power`,onclick:Ae=>{Ae.stopPropagation();const we=!r.acs[H.id].on;fe(H,we,()=>{t.setAC(H.id,{on:we})})}},qe("power",16,2.2)));Te.addEventListener("keydown",Ae=>{Ae.key==="Enter"&&Ye({kind:"ac",id:H.id})});let Re=null;return{el:Te,cfg:H,kind:"ac",update(){const Ae=r.acs[H.id];Te.classList.toggle("on",Ae.on),Te.classList.toggle("idle",Ae.on&&Ae.idle),Te.style.setProperty("--c",Vn[Ae.mode]),Re!==Ae.mode&&(Ne.replaceChildren(qe(H.type==="thermostat"?"thermo":Ae.mode,19)),Re=Ae.mode),ge.textContent=`${Ae.target}°`,le.textContent=`${Ae.on?Ae.idle?"Idle":bl[Ae.mode]:"Off"} · Room ${Ae.roomTemp.toFixed(qn?0:1)}°`}}}for(const H of e.acs)sn.set(H.id,G(H));const w=new Set(e.lights.filter(H=>ii(H)).map(H=>H.id)),ee=new Set(e.lights.filter(H=>H.plate).map(H=>H.id)),ce=H=>H.plate?w.has(H.id):H.dumb?w.has(H.poweredBy)&&ee.has(H.poweredBy):!0;for(const H of e.lights)ce(H)&&sn.set(H.id,pt(H));function ue(H){const le=t.lightCfg.get(H);fe(le,!r.lights[H].on,()=>{a?.lights.get(H)?.bump(),t.toggleLight(H)})}const De=H=>["tv","soundbar"].includes(H?.type)||(H?.link?.id||"").startsWith("media_player."),Ue=(H,le)=>H?.confirm===!0||De(H)&&H?.confirm!==!1||!le&&H?.confirmOff===!0;function fe(H,le,ge){if(!Ue(H,le)){ge();return}const Ne=()=>{ae.classList.add("hidden"),ae.replaceChildren()};ae.replaceChildren(L("div.confirm-box",L("div.confirm-title",`Turn ${H.name} ${le?"on":"off"}?`),L("div.confirm-actions",L("button.pill",{onclick:Ne},"Cancel"),L("button.pill.primary",{onclick:()=>{Ne(),ge()}},le?"Turn on":"Turn off")))),ae.classList.remove("hidden"),ae.onclick=j=>{j.target===ae&&Ne()}}function me(){const H=[];let le=0;const ge=j=>{j.el.style.setProperty("--i",le++),H.push(j.el)},Ne=[...e.levels].sort((j,Te)=>(Te.id===o.level)-(j.id===o.level));for(const j of Ne){const Te=H.length;for(const Re of e.rooms){if(Re.level!==j.id||o.room!=="all"&&Re.id!==o.room)continue;const Ae=[...sn.values()].filter(we=>we.cfg.room===Re.id);Ae.length&&(o.room==="all"&&H.push(L("div.group-label",Re.name)),Ae.filter(we=>we.kind==="ac").forEach(ge),Ae.filter(we=>we.kind==="light").forEach(ge))}N&&o.room==="all"&&H.length>Te&&H.splice(Te,0,L("div.level-label",j.name))}H.length?qn&&e.lights.some(j=>j.capabilities.length&&kt(j))&&H.push(L("div.grid-hint","Touch and hold a light for brightness and colour")):H.push(L("div.group-label","No devices in this room yet")),B.replaceChildren(...H),B.parentElement.scrollTop=0}let Ee=null;function Ye(H){o.sheet=H,H.kind==="group"&&p?.show(m.get(H.id),!0),Ee=H.kind==="routines"?QS(e,t,{sheetHead:Ce,toast:oe,close:Oe}):H.kind==="display"?Mt():H.kind==="ac"?ht(H.id):H.kind==="group"?Ht(H.id):_(t.lightCfg.get(H.id))?$e(H.id):un(H.id),clearInterval(g),Ee.live&&(g=setInterval(()=>Ee?.update(),1e3)),V.replaceChildren(...Ee.nodes),k.classList.add("hidden"),V.classList.remove("hidden"),k.inert=!0,V.inert=!1,be.classList.add("detail"),wn(),H.kind!=="display"&&H.kind!=="routines"&&i(H.kind==="ac"?H:{kind:"room",id:t.lightCfg.get(H.kind==="group"?m.get(H.id).members[0]:H.id).room}),jn()}function Oe(){return o.sheet?(clearInterval(g),o.sheet.kind==="group"&&p?.show(m.get(o.sheet.id),!1),o.sheet=null,Ee=null,V.classList.add("hidden"),k.classList.remove("hidden"),k.inert=!1,V.inert=!0,be.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),jn(),!0):!1}function Ce(H,le,ge){return L("div.sheet-head",L("button.round",{"aria-label":"Back",onclick:Oe},qe("back",19,2.2)),L("div.sheet-title",L("div.sheet-name",H),le),ge)}function Ze(H){const le=L("span.num"),ge=L("div.big",le,L("small",H));let Ne=null;return{el:ge,set(j,Te){ge.classList.toggle("off",Te),j!==Ne&&(Ne!==null&&(le.classList.remove("tick-up","tick-down"),le.offsetWidth,le.classList.add(j>Ne?"tick-up":"tick-down")),le.textContent=j,Ne=j)}}}function ht(H){const le=t.acCfg.get(H),ge=()=>r.acs[H],Ne=S=>t.setAC(H,S),j=t.acCfg.get(H),Te=L("div.sheet-sub"),Re=L("button.round.power",{"aria-label":"Power",onclick:()=>{const S=!ge().on;fe(j,S,()=>{Ne({on:S})})}},qe("power",21,2.2)),Ae=Ze("°C"),we=L("button.toggle-chip",{onclick:()=>{Ne({eco:!ge().eco})}},qe("leaf",17),"Eco Mode",L("span.switch")),st=Pr({min:le.min,max:le.max,value:ge().target,gradient:nb,labels:[`${le.min}°`,`${le.max}°`],onInput:S=>Ne({on:!0,target:S})}),je=()=>t.acFeatures(H),nt=(S,X,ie,te,K)=>{const xe=L("div.option-value");let he=L("span");const Me=L("button.option",{onclick:()=>{Me.classList.add("open"),kM(J,Me,te().map(Pe=>({label:ie[Pe],selected:ge()[S]===Pe,icon:ge()[S]===Pe?qe("check",16,2.4):null,action:()=>{Ne(S==="mode"?{on:!0,mode:Pe}:{[S]:Pe})}})),{onClose:()=>Me.classList.remove("open")})}},he,L("span.corner",qe("down",15,2.2)),L("div.option-label",X),xe);let ye=null;return{el:Me,update(){xe.textContent=ie[ge()[S]];const Pe=K||ge().mode;if(ye!==Pe){const lt=qe(Pe,24,1.6);he.replaceWith(lt),he=lt,ye=Pe}}}},mt=nt("mode","Mode",bl,()=>je().modes,null),Lt=nt("fan",qn?"Fan":"Fan speed",eb,()=>je().fans,"fan"),Xt=nt("swing","Airflow",tb,()=>Rp,"wind"),jt=L("div.option-value"),on=L("button.option",{onclick:()=>{Ne({sleep:!ge().sleep})}},qe("moon",24,1.6),L("span.corner.dot"),L("div.option-label","Sleep"),jt),ln=L("div.options",mt.el,Lt.el,on,Xt.el);return{nodes:[Ce(le.name,Te,Re),L("div.readout",Ae.el,we),L("div.slider-row",L("button.round",{"aria-label":"Cooler",onclick:()=>{Ne({on:!0,target:ge().target-1})}},qe("minus",18,2.2)),st.el,L("button.round",{"aria-label":"Warmer",onclick:()=>{Ne({on:!0,target:ge().target+1})}},qe("plus",18,2.2))),ln],update(){const S=ge(),X=je(),ie=[[mt.el,X.modes.length>0],[Lt.el,X.fans.length>0],[on,X.sleep],[Xt.el,X.swing]];for(const[te,K]of ie)te.hidden=!K;we.hidden=!X.eco,ln.style.gridTemplateColumns=`repeat(${ie.filter(([,te])=>te).length||1}, 1fr)`,Re.classList.toggle("on",S.on),Te.replaceChildren(qe("thermo",14),"Room ",L("b",`${S.roomTemp.toFixed(1)}°C`),L("span.live",{style:{background:S.on?Vn[S.mode]:"rgba(255,255,255,.25)",boxShadow:S.on&&!S.idle?`0 0 8px ${Vn[S.mode]}`:"none"}})),Ae.set(S.target,!S.on),st.set(S.target),we.classList.toggle("on",S.eco),mt.update(),Lt.update(),Xt.update(),on.classList.toggle("active",S.sleep),jt.textContent=S.sleep?"On":"Off"}}}function Mt(){const H=L("div.sheet-sub"),le=()=>a?a.graphics:ti();let ge=null;const Ne=he=>{ad(he),Rc(),a?.setGraphics(he)&&oe("This one takes effect after a refresh (button below)"),xe.update()},j=(he,Me,ye)=>{const Pe=L("div.disp-seg");return{el:Pe,draw:()=>Pe.replaceChildren(...he.map(([it,_e])=>L(`button.pill${Me()===it?".on":""}`,{onclick:()=>{ye(it)}},_e)))}},Te=(()=>{const he=L("button.disp-toggle",{onclick:()=>{Ne({maxFps:(le().maxFps||0)>0?0:60})}},L("span.disp-knob"),L("span",L("b","Lock to 60 fps"),L("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:he,draw:()=>he.classList.toggle("on",(le().maxFps||0)>0)}})(),Re=(he,Me,ye)=>{const Pe=L("button.disp-toggle",{onclick:()=>{Ne({[he]:!le()[he]})}},L("span.disp-knob"),L("span",L("b",Me),ye?L("small",ye):null));return{el:Pe,draw:()=>Pe.classList.toggle("on",!!le()[he])}},Ae=j([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],If,he=>{CM(he),xe.update()}),we=j([[null,"Whole home"],...[...xt.keys()].filter(he=>he!=="all").map(he=>[he,c.get(he)])],zt,he=>{ft(he),he&&Ft(),xe.update()}),st=j([["low","Low power"],["full","Full"],["device","Device default"]],()=>LM()?Object.entries(od).find(([,he])=>Object.entries(he).every(([Me,ye])=>ti()[Me]===ye))?.[0]||null:"device",he=>{const Me=he==="device"?PM():ad(od[he]);Rc(),a?.setGraphics({...Me})&&oe("This one takes effect after a refresh (button below)"),xe.update()}),je=j([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ti().pixelRatio,he=>Ne({pixelRatio:he})),nt=j([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ti().motionPixelRatio>0?ti().motionPixelRatio:null,he=>Ne({motionPixelRatio:he})),mt=j([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ti().sharpFade??0,he=>Ne({sharpFade:he})),Lt=j([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ti().sunDetail,he=>Ne({sunDetail:he})),Xt=j([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ti().lampShadowCap,he=>Ne({lampShadowCap:he})),jt=j([[0,"Off"],[4,"4×"]],()=>ti().glowSamples,he=>Ne({glowSamples:he})),on=[Te,Re("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Re("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Re("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Re("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Re("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],ln=[Re("glow","Glow","bloom around lit lamps"),Re("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Re("sunShadows","Sun shadows"),Re("windowLight","Window light","soft daylight beams"),Re("antialias","Smooth edges","MSAA; after a refresh"),Re("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],S=L("span.disp-fps","—"),X=L("p.timer-note.disp-note.disp-fault"),ie=L("button.pill",{onclick:async()=>{a&&(ie.disabled=!0,S.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},ie.disabled=!1,xe.update())}},qe("activity",14),"Benchmark"),te=L("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},qe("rotate",14),"Refresh dashboard (load updates)"),xe={nodes:[Ce("Display",H,null),L("div.field-label",L("span","Layout")),Ae.el,L("div.field-label",L("span","Room on this device")),we.el,L("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),L("div.field-label",L("span","Graphics on this device")),st.el,L("div.field-label",L("span","Resolution when still (pixels per screen point)")),je.el,L("div.field-label",L("span","Resolution while moving")),nt.el,L("div.field-label",L("span","Sharpen after moving")),mt.el,L("div.disp-toggles",ln.map(he=>he.el)),L("div.field-label",L("span","Sun shadow detail")),Lt.el,L("div.field-label",L("span","Performance")),L("div.disp-toggles",on.map(he=>he.el)),L("div.field-label",L("span","Lamps casting shadows, at most")),Xt.el,L("div.field-label",L("span","Glow smoothing (MSAA; costly on old tablets)")),jt.el,L("div.disp-row",ie,S),X,te,L("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const he=le();Ae.draw(),we.draw(),st.draw(),je.draw(),nt.draw(),mt.draw(),Lt.draw(),Xt.draw(),jt.draw();for(const Pe of[...ln,...on])Pe.draw();H.replaceChildren(`${_s.gpu||"GPU unknown"} · started ${_s.low?"low power":"full"} (${_s.source})`),X.hidden=!he.fault,X.textContent=he.fault?`Graphics fallback: ${he.fault}. Refresh to try again.`:"";const Me=he.size?`${he.size[0]}×${he.size[1]}`:"",ye=ge;S.textContent=ye==null?`drawing ${Me} at ${he.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ye.fps} fps`,ye.frameP90!=null?`p90 ${ye.frameP90} ms`:null,ye.calls!=null?`${ye.calls} draws`:null,ye.cpuMed!=null?`CPU ${ye.cpuMed} ms`:null,ye.renderPixelRatio?`while moving at ${ye.renderPixelRatio}× (${Me})`:`${Me} at ${he.drawnPixelRatio}×`,ye.fastShaders?`fast shaders ${Object.values(ye.fastShaders).filter(Boolean).length}/${Object.keys(ye.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return xe}const Z={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Be=H=>H?.tvColour?{...H.tvColour}:{...Z},pe=H=>H?.tvColour?e.lights.find(le=>le.id===H.tvColour.light&&le.follow):e.lights.find(le=>le.follow),ke=()=>e.lights.filter(H=>(H.capabilities||[]).includes("color")&&H.link?.service==="homeassistant"&&String(H.link.id||"").startsWith("light.")),He=H=>!!an(`script.lamp_step_${String(H).split(".")[1]}`)||/KAJPLATS/i.test(Eh(H));function Se(H){let le=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const Ne=pe(ge),j=an(Be(ge).target)?.state;if(!(!Ne||!j)){if(j===H.link?.id)return Ne.follow;Ne.id===H.id&&(le=!0)}}return le?null:H.follow||null}function ot(H){const le=Be(H);if(!an(le.interval)&&!an(le.band))return null;const ge=pe(H),Ne=(K,xe)=>qi("input_number","set_value",{value:xe},K).catch(he=>oe(he.message||String(he))),j=K=>e.lights.find(xe=>xe.link?.id===K)?.name||an(K)?.attributes?.friendly_name||K,Te=()=>an(le.target)?an(le.target).state:null,Re=L("b"),Ae=ge?L("button.disp-toggle",{onclick:K=>{K.currentTarget.classList.toggle("on"),qi("input_boolean","toggle",{},ge.follow).catch(xe=>oe(xe.message||String(xe)))}},L("span.disp-knob"),L("span",Re,L("small","takes the colour of the top of the screen"))):null,we=async K=>{const xe=an(le.target)?.attributes?.options||[];try{xe.includes(K)||await qi("input_select","set_options",{options:[...xe,K]},le.target),await qi("input_select","select_option",{option:K},le.target)}catch(he){oe(he.message||String(he))}},st=L("div.field-label",L("span","Light that follows")),je=L("div.tv-target");let nt=null;const mt=()=>{const K=Te();st.style.display=je.style.display=K==null?"none":"";const xe=ke(),he=JSON.stringify([K,xe.map(ye=>[ye.id,ye.name])]);if(K==null||he===nt)return;nt=he;const Me=xe.filter((ye,Pe)=>xe.findIndex(lt=>lt.link.id===ye.link.id)===Pe).map(ye=>[ye.link.id,ye.name]);if(Me.some(([ye])=>ye===K)||Me.push([K,j(K)]),Me.length<=4)je.replaceChildren(L("div.disp-seg",...Me.map(([ye,Pe])=>L(`button.pill${ye===K?".on":""}`,{onclick:()=>{we(ye)}},Pe))));else{const ye=L("select.media-select",{"aria-label":"Light that follows",onchange:()=>we(ye.value)},...Me.map(([Pe,lt])=>L("option",{value:Pe},lt)));ye.value=K,je.replaceChildren(ye)}},Lt=(K,xe)=>{const he=L("div.disp-seg");let Me=null;return{row:he,draw:()=>{const Pe=Number(an(K)?.state);Pe!==Me&&(Me=Pe,he.replaceChildren(...xe.map(([lt,it])=>L(`button.pill${Pe===lt?".on":""}`,{onclick:()=>{Ne(K,lt)}},it))))}}},Xt=Lt(le.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),jt=Lt(le.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),on=Lt(le.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ln=L("div.field-label",L("span","Fade")),S=L("p.timer-note","This lamp can’t fade; steps only."),X=L("span"),ie=L("span");return{el:L("div.tv-colour",Ae,st,je,L("div.field-label",L("span","Colour sampled every"),X),Xt.row,L("div.field-label",L("span","Top band of the picture"),ie),jt.row,L("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Ae?.classList.toggle("on",an(ge.follow)?.state==="on");const K=Te();Ae&&(Re.textContent=`${K?j(K):ge.name} follows the picture`),mt();const xe=!!(K&&an(le.fade)),he=xe&&!He(K);ln.style.display=on.row.style.display=he?"":"none",S.style.display=xe&&!he?"":"none",xe&&!he&&(S.textContent=/KAJPLATS/i.test(Eh(K))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),he&&on.draw(),Xt.draw(),jt.draw();const Me=Number(an(le.interval)?.state),ye=Number(an(le.band)?.state);X.textContent=Number.isFinite(Me)?Me===0?"as fast as it can":`${Me} s + sampling`:"—",ie.textContent=Number.isFinite(ye)?`top ${ye} %`:"—"}}}function $e(H){const le=t.lightCfg.get(H),ge=le.link.id,Ne=()=>an(ge),j=(_e,et)=>to(ge,_e,et).catch(Et=>oe(`${le.name}: ${Et.message||Et.code||Et}`)),Te=L("div.sheet-sub"),Re=L("button.round.power",{"aria-label":"Power",onclick:()=>ue(H)},qe("power",21,2.2)),Ae=Ze("%"),we=[Ce(le.name,Te,Re),L("div.readout",Ae.el)];let st=0;const je=Pr({min:0,max:100,value:Math.round((Ne()?.attributes?.volume_level??0)*100),gradient:yd,detent:5,onInput:_e=>{st=Date.now(),Ae.set(_e,!1),clearTimeout(je.t),je.t=setTimeout(()=>j("volume_set",{volume_level:_e/100}),150)}}),nt=L("button.round",{"aria-label":"Mute",onclick:()=>{j("volume_mute",{is_volume_muted:!Ne()?.attributes?.is_volume_muted})}},qe("speaker",18)),mt=L("div.slider-row",nt,je.el,L("button.round",{"aria-label":"Louder",onclick:()=>{j("volume_up")}},qe("plus",18))),Lt=L("div.media-transport",L("button.round",{"aria-label":"Previous",onclick:()=>j("media_previous_track")},qe("skipBack",18,2.2)),L("button.round.play",{"aria-label":"Play or pause",onclick:()=>{j("media_play_pause")}},qe("play",20,2.2)),L("button.round",{"aria-label":"Next",onclick:()=>j("media_next_track")},qe("skipFwd",18,2.2))),Xt=Lt.children[1],jt=L("select.media-select",{onchange:()=>j("select_source",{source:jt.value})}),on=L("select.media-select",{onchange:()=>j("select_sound_mode",{sound_mode:on.value})}),ln=L("label.media-field",L("span","Input"),jt),S=L("label.media-field",L("span","Sound mode"),on),X=L("div.sheet-note");let ie=null,te=null,K=null,xe=null,he=null,Me=null;if(le.remote||le.volumeScript){const _e=bt=>qi("remote","send_command",{command:bt},le.remote).catch(Qt=>oe(`Remote: ${Qt.message||Qt.code||Qt}`)),et=bt=>(le.volumeScript?qi("script",le.volumeScript.replace(/^script\./,""),{steps:bt}):to(ge,bt>0?"volume_up":"volume_down")).catch(Qt=>oe(`Volume: ${Qt.message||Qt.code||Qt}`)),Et=(bt,Qt,At,Zt="")=>{let Bn=0;const It=()=>{clearInterval(Bn),Bn=0};return L(`button.round${Zt}`,{"aria-label":bt,onpointerdown:kn=>{kn.preventDefault(),At(),It(),Bn=setInterval(At,260)},onpointerup:It,onpointerleave:It,onpointercancel:It,oncontextmenu:kn=>kn.preventDefault()},Qt)},Ct=(bt,Qt,At,Zt="")=>L(`button.round${Zt}`,{"aria-label":bt,onclick:()=>{At()}},Qt);te=le.volumeScript?e.lights.find(bt=>bt.type==="soundbar"&&bt.room===le.room&&bt.link?.service==="homeassistant"&&bt.link.id.startsWith("media_player."))?.link.id||null:ge;const St=te;K=L("div.vol-track",L("i.vol-fill")),xe=L("span.vol-pct",""),he=L("button.vol-mute",{"aria-label":"Mute",onclick:()=>{St&&to(St,"volume_mute",{is_volume_muted:!an(St)?.attributes?.is_volume_muted}).catch(bt=>oe(`Mute: ${bt.message||bt.code||bt}`))}},qe("volume",20,2));let qt=null;const Ge=bt=>{const Qt=K.getBoundingClientRect();return Wn(1-(bt.clientY-Qt.top)/Qt.height,0,1)},tn=bt=>{st=Date.now(),K.style.setProperty("--v",String(bt)),xe.textContent=`${Math.round(bt*100)}%`};K.addEventListener("pointerdown",bt=>{!St||an(St)?.attributes?.volume_level==null||(bt.preventDefault(),K.setPointerCapture(bt.pointerId),qt=!0,tn(Ge(bt)))}),K.addEventListener("pointermove",bt=>{qt&&tn(Ge(bt))});const ct=bt=>{if(!qt)return;qt=null;const Qt=Ge(bt);tn(Qt),to(St,"volume_set",{volume_level:Math.round(Qt*100)/100}).catch(At=>oe(`Volume: ${At.message||At.code||At}`))};K.addEventListener("pointerup",ct),K.addEventListener("pointercancel",()=>{qt=null});const Wt=le.remote?L("div.dpad-ring",Et("Up",qe("up",26,2.4),()=>_e("DPAD_UP"),".arrow.up"),Et("Left",qe("back",26,2.4),()=>_e("DPAD_LEFT"),".arrow.left"),Et("Right",qe("next",26,2.4),()=>_e("DPAD_RIGHT"),".arrow.right"),Et("Down",qe("down",26,2.4),()=>_e("DPAD_DOWN"),".arrow.down"),Ct("OK",L("span","OK"),()=>_e("DPAD_CENTER"),".ok")):null;Me=le.remote?Ct("Play or pause",qe("play",20,2.2),()=>_e("MEDIA_PLAY_PAUSE")):null;const dn=le.remote?L("div.remote-keys",Ct("Back",qe("undo",20,2.2),()=>_e("BACK")),Ct("Home",qe("home",20,2),()=>_e("HOME")),Me):null;ie=L("div.remote-body",L("div.remote-main",Wt,dn),L("div.vol-pill",he,Et("Volume up",qe("plus",20,2.4),()=>et(1),".vol-key"),K,Et("Volume down",qe("minus",20,2.4),()=>et(-1),".vol-key"),xe))}const ye=le.type==="tv"?ot(le):null,Pe=L("div.field-label",L("span","Volume")),lt=L("div.field-label",L("span","Playback"));we.push(...ie?[L("div.field-label",L("span","Remote")),ie]:[],Pe,mt,lt,Lt,...ye?[L("div.field-label",L("span","Backlight from the picture")),ye.el]:[],ln,S,X);const it=(_e,et,Et)=>{const Ct=JSON.stringify(et);_e.dataset.key!==Ct&&(_e.dataset.key=Ct,_e.replaceChildren(...et.map(St=>L("option",{value:St},St)))),Et!=null&&document.activeElement!==_e&&(_e.value=Et)};return{nodes:we,live:!0,update(){const _e=Ne(),et=_e?.attributes||{},Et=r.lights[H].on;Re.classList.toggle("on",Et);const Ct=[et.app_name,et.media_title].filter(Boolean).join(" · ");Te.replaceChildren(c.get(le.room)," · ",L("b",_e?_e.state==="unavailable"?"Offline":_e.state[0].toUpperCase()+_e.state.slice(1):"Not found"),Ct?` · ${Ct}`:"");const qt=et.volume_level!=null&&!le.volumeScript&&!ie;mt.style.display=Pe.style.display=qt?"":"none",qt&&Date.now()-st>2500&&(je.set(Math.round(et.volume_level*100)),Ae.set(Math.round(et.volume_level*100),!Et||et.is_volume_muted)),qt||Ae.set(Et?100:0,!Et),we[1].style.display=ie?"none":"",nt.classList.toggle("on",!!et.is_volume_muted);const Ge=_e?.state==="playing";Xt.replaceChildren(qe(Ge?"pause":"play",20,2.2)),Me?.replaceChildren(qe(Ge?"pause":"play",20,2.2));const tn=["playing","paused","buffering"].includes(_e?.state)||!!et.media_title;if(lt.style.display=Lt.style.display=tn?"":"none",K){const ct=te?an(te)?.attributes||{}:{},Wt=ct.volume_level!=null;K.classList.toggle("unknown",!Wt),Wt&&Date.now()-st>2500&&(K.style.setProperty("--v",String(ct.volume_level)),xe.textContent=ct.is_volume_muted?"muted":`${Math.round(ct.volume_level*100)}%`),Wt||(xe.textContent=""),he.replaceChildren(qe(ct.is_volume_muted?"muted":"volume",20,2)),he.classList.toggle("on",!!ct.is_volume_muted)}ln.style.display=Array.isArray(et.source_list)&&et.source_list.length?"":"none",Array.isArray(et.source_list)&&it(jt,et.source_list,et.source),S.style.display=Array.isArray(et.sound_mode_list)&&et.sound_mode_list.length?"":"none",Array.isArray(et.sound_mode_list)&&it(on,et.sound_mode_list,et.sound_mode),X.textContent=_e?`${ge}${et.source?` · input ${et.source}`:""}`:`${ge} is not in Home Assistant right now`,ye?.update()}}}function Ht(H){const le=m.get(H),ge=le.members.filter(Te=>r.lights[Te]),Ne=[...new Set(ge.flatMap(Te=>t.lightCfg.get(Te).capabilities))],j=()=>r.lights[ge.find(Te=>r.lights[Te].on)||ge[0]];return un(ge[0],{name:le.name,caps:Ne,s:j,set:Te=>{for(const Re of ge)t.setLight(Re,Te)},toggle:()=>{const Te=!ge.some(Re=>r.lights[Re].on);f(le,Te)},sub:()=>{const Te=ge.filter(Re=>r.lights[Re].on).length;return[`Group · ${ge.length} lamps`," · ",L("b",Te?`${Te} on`:"Off")]}})}function Pt(H){const le=l.get(H);if(!le)return null;const ge=L("span.timer-text"),Ne=L("i"),j=(je,nt,mt,Lt)=>qi(je,nt,mt,Lt).catch(Xt=>oe(Xt.message||String(Xt))),Te=[L("div.timer-line",qe("clock",15,2.2),ge),L("div.timer-bar",Ne)];let Re=null,Ae=null;const we=le.tplink;if(we?.enabled||we?.minutes){const je=[];if(we.enabled&&(Re=L("button.disp-toggle.timer-auto",{onclick:()=>{j("switch","toggle",{},we.enabled)}},L("span.disp-knob"),L("span",L("b","Auto-off"),L("small","the plug switches itself off after a while"))),je.push(Re)),we.minutes){Ae=L("span.timer-mins");const nt=mt=>()=>{const Lt=an(we.minutes),Xt=Lt?.attributes||{},jt=Math.min(Xt.max??1440,Math.max(Xt.min??1,(Number(Lt?.state)||0)+mt));j("number","set_value",{value:jt},we.minutes)};je.push(L("div.timer-step",L("button.round",{"aria-label":"15 minutes less",onclick:nt(-15)},qe("minus",16,2.4)),Ae,L("button.round",{"aria-label":"15 minutes more",onclick:nt(15)},qe("plus",16,2.4))))}Te.push(...je)}if(le.countdown){const je=()=>an(le.countdown),nt=()=>({s:1,sec:1,min:60,h:3600})[je()?.attributes?.unit_of_measurement]||1,mt=Lt=>()=>{j("number","set_value",{value:Math.round(Lt/nt())},le.countdown)};Te.push(L("div.timer-pills",L("span.timer-pre","Turn off in"),L("button.pill",{onclick:mt(1800)},"30 min"),L("button.pill",{onclick:mt(3600)},"1 h"),L("button.pill",{onclick:mt(2*3600)},"2 h"),L("button.pill",{onclick:mt(0)},"Cancel")))}for(const je of le.autos)Te.push(L("p.timer-note",`“${je.name}” switches it off ${dl(je.delay)} after it comes on.`));const st=L("div.timer-box",...Te);return{el:st,update(){const je=d.get(H);if(st.classList.toggle("running",!!je),je)ge.replaceChildren("Turns off in ",L("b",Wx(je.left)),L("span.timer-how",` · ${je.how}`)),Ne.style.width=`${Math.max(0,Math.min(100,je.left/je.total*100))}%`;else{const nt=we?.enabled?an(we.enabled)?.state==="on":!!we,mt=Number(an(we?.minutes)?.state);ge.replaceChildren(we&&nt&&mt>0?`Auto-off ${dl(mt*60)} after it comes on`:le.autos.length?"Switched off by an automation after a while":we&&!nt?"Auto-off is off":"No timer running"),Ne.style.width="0%"}if(Re?.classList.toggle("on",an(we.enabled)?.state==="on"),Ae){const nt=Number(an(we.minutes)?.state);Ae.textContent=Number.isFinite(nt)?`after ${dl(nt*60)}`:"—"}}}}function un(H,le=null){const ge=le?{...t.lightCfg.get(H),name:le.name,capabilities:le.caps}:t.lightCfg.get(H),Ne=le?le.s:()=>r.lights[H],j=le?le.set:S=>t.setLight(H,S),Te=ge.capabilities,Re=L("div.sheet-sub"),Ae=L("button.round.power",{"aria-label":"Power",onclick:()=>le?le.toggle():ue(H)},qe("power",21,2.2)),we=Ze("%"),st=[Ce(ge.name,Re,Ae),L("div.readout",we.el)],je={};Te.includes("brightness")&&(je.brightness=Pr({min:5,max:100,value:Math.round(Ne().brightness*100),gradient:yd,detent:5,onInput:S=>j({on:!0,brightness:S/100})}),st.push(L("div.slider-row",L("button.round",{"aria-label":"Dimmer",onclick:()=>{j({on:!0,brightness:Ne().brightness-.1})}},qe("dim",18)),je.brightness.el,L("button.round",{"aria-label":"Brighter",onclick:()=>{j({on:!0,brightness:Ne().brightness+.1})}},qe("bright",18)))));let nt=null;Te.includes("temp")&&(nt=L("span"),je.temp=Pr({min:2200,max:6500,step:100,value:Ne().temp,gradient:ib,compact:!0,detent:500,onInput:S=>j({on:!0,temp:S})}),st.push(L("div.field-label",L("span","Colour temperature"),nt),L("div.slider-row",je.temp.el)));let mt=null;const Lt=le?null:Se(ge);Lt&&(mt=L("button.disp-toggle.follow",{onclick:()=>{mt.classList.toggle("on"),qi("input_boolean","toggle",{},Lt).catch(S=>oe(S.message||String(S)))}},L("span.disp-knob"),L("span",L("b",ge.followLabel||"Follow the TV picture"),L("small","its colour comes from the top of the TV screen"))),st.push(mt));const Xt=le?null:Pt(H);Xt&&st.push(Xt.el);let jt=[],on=null,ln=null;return Te.includes("color")?(ln=L("span"),on=HM({value:Ne().color,onInput:S=>j({on:!0,color:S})}),jt=Md.map(S=>L("button.swatch",{"aria-label":`Colour ${S}`,vars:{"--sw":S},onclick:()=>{j({on:!0,color:S})}})),st.push(L("div.field-label",L("span","Colour"),ln),on.el,L("div.swatches",jt))):st.push(L("div.sheet-note",qe(ge.type,20),`${c.get(ge.room)} · drag across a light tile to dim it, or ${qn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:st,live:!!mt,update(){const S=Ne();Ae.classList.toggle("on",S.on),mt&&mt.classList.toggle("on",an(Lt)?.state==="on"),Xt?.update(),le?Re.replaceChildren(...le.sub()):Re.replaceChildren(c.get(ge.room)," · ",L("b",S.on?"On":"Off")),we.set(Te.includes("brightness")?Math.round(S.brightness*100):S.on?100:0,!S.on),je.brightness?.set(Math.round(S.brightness*100)),je.temp?.set(S.temp),nt&&(nt.textContent=S.color?"—":`${S.temp} K`),jt.forEach((X,ie)=>X.classList.toggle("selected",S.color?.toLowerCase()===Md[ie])),on?.set(S.color),ln&&(ln.textContent=S.color?S.color.toUpperCase():"White")}}}function wn(){A.classList.remove("show")}function Xi(H){if(!H){wn();return}let le,ge,Ne,j;if(H.kind==="light"){const Te=t.lightCfg.get(H.id),Re=r.lights[H.id];le=Te.name,ge=Tl(Te,Re),Ne=Re.on,j=El(Jo(Re,fs))}else if(H.kind==="group"){const Te=m.get(H.id);if(!Te){wn();return}const Re=Te.members.filter(Ae=>r.lights[Ae]?.on).length;le=Te.name,ge=`${Re}/${Te.members.length} on · hold for controls`,Ne=Re>0,j=Te.color||"#7fb0ff"}else{const Te=t.acCfg.get(H.id),Re=r.acs[H.id];le=Te.name,ge=Re.on?`${Re.idle?"Idle":bl[Re.mode]} ${Re.target}°`:"Off",Ne=Re.on&&!Re.idle,j=Vn[Re.mode]}A.replaceChildren(L("i.dot"),le,L("span",ge)),A.classList.toggle("on",Ne),A.style.setProperty("--dot",j),A.style.left=`${Wn(H.x,70,be.clientWidth-70)}px`,A.style.top=`${Math.max(64,H.y)}px`,A.classList.add("show")}function ss(){if(o.sheet?.kind==="ac"){const ge=r.acs[o.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?sb(ge.target,t.acCfg.get(o.sheet.id)):new Je(Vn[ge.mode]).multiplyScalar(.38):wl.clone().multiplyScalar(.8)}const H=new Je(0,0,0);let le=0;for(const ge of e.lights){const Ne=r.lights[ge.id];if(!Ne.on)continue;const j=ge.capabilities.includes("brightness")?Ne.brightness:1;Jo(Ne,fs),H.r+=fs.r*j,H.g+=fs.g*j,H.b+=fs.b*j,le+=j}return le?(H.multiplyScalar(.42/le),wl.clone().lerp(H,Wn(le/3.5,.25,.8))):wl.clone()}function jn(){const H=h.map(Ae=>r.lights[Ae.id]),le=H.filter(Ae=>Ae.on).length,ge=Object.values(r.acs).filter(Ae=>Ae.on),Ne=le>0||ge.length>0;R.replaceChildren(L("span.hs-count",L("span.live",{style:Ne?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),L("b",le?`${le} of ${H.length}`:"No")),L("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),O.classList.toggle("on",Ne);for(const[Ae,we]of Ke)we.classList.toggle("active",t.sceneActive(Ae));for(const[Ae,{b:we,count:st}]of xt){we.classList.toggle("active",o.room===Ae);const je=h.filter(nt=>(Ae==="all"||nt.room===Ae)&&r.lights[nt.id].on).length;st.textContent=je,st.classList.toggle("zero",je===0||Ae==="all")}for(const[Ae,{b:we,count:st}]of Fe){we.classList.toggle("active",o.level===Ae),we.setAttribute("aria-pressed",String(o.level===Ae));const je=h.filter(nt=>nt.level===Ae&&r.lights[nt.id].on).length;st.textContent=je,st.classList.toggle("zero",je===0)}const j=h.filter(kt),Te=j.filter(Ae=>r.lights[Ae.id].on).length;b.replaceChildren(L("b",o.room==="all"?"Whole home":c.get(o.room)),` · ${Te} of ${j.length} on`);for(const Ae of sn.values())Ae.update();for(const Ae of u)Ae();Ee?.update();const Re=El(ss());be.style.setProperty("--mood",Re)}return t.on(()=>jn()),window.addEventListener("keydown",H=>{H.key==="Escape"&&!Oe()&&s(null,"escape")}),me(),jn(),{canvas:E,card:be,attach(H){a=H,be.classList.remove("booting"),Vt(H.level),Ft()},setTimerSources(H){l=H;for(const le of H.keys())sn.get(le)?.update()},setTimers(H){const le=new Set([...d.keys(),...H.keys()]);d=H;for(const ge of le)sn.get(ge)?.update();o.sheet?.kind==="light"&&(le.has(o.sheet.id)||l.has(o.sheet.id))&&Ee?.update()},levelShown:Vt,viewMoved(H){q.classList.toggle("show",H)},showTooltip:Xi,openSheet:Ye,closeSheet:Oe,selectRoom:Gt,toggleLight:ue,get room(){return o.room},setNotch(H){be.style.setProperty("--notch-x",`${H}px`)},setAgentLive(H){I.hidden=!H},relayout(){be.classList.remove("relayout"),be.offsetWidth,be.classList.add("relayout"),clearTimeout(be.relayoutTimer),be.relayoutTimer=setTimeout(()=>be.classList.remove("relayout"),600)},setGroups(H,le){u.length=0,p=le,m=new Map(H.map(ge=>[ge.id,ge])),C.replaceChildren(...H.map(ge=>{const Ne=L("span.group-dot",{style:{background:ge.color}}),j=L("span.group-n");let Te=0,Re=!1;const Ae=L("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Re){Re=!1;return}const we=!ge.members.some(st=>r.lights[st]?.on);f(ge,we),le.show(ge,!0),setTimeout(()=>le.show(ge,!1),1600)},onpointerdown:()=>{Re=!1,Te=setTimeout(()=>{Re=!0,Ye({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Te),onpointercancel:()=>clearTimeout(Te),onpointerenter:()=>le.show(ge,!0),onpointerleave:()=>{clearTimeout(Te),o.sheet?.id!==ge.id&&le.show(ge,!1)},oncontextmenu:we=>we.preventDefault()},Ne,L("span.group-name",ge.name),j);return u.push(()=>{const we=ge.members.filter(st=>r.lights[st]?.on).length;Ae.classList.toggle("on",we>0),j.textContent=`${we}/${ge.members.length}`}),Ae})),C.style.display=H.length?"":"none",jn()},confirmPower:fe,setKioskIcon(H){M.replaceChildren(qe(H?"minimize":"maximize",17))},choose(H,le,ge,{onHover:Ne=()=>{}}={}){const j=be.getBoundingClientRect(),Te=le.x-j.left,Re=le.y-j.top,Ae=H.length,we=Ae<=2?62:Ae<=4?74:88,st=()=>{Le.classList.add("hidden"),Le.replaceChildren(),Ne(null)},je=H.slice(0,8).map((nt,mt)=>{const Lt=nt.kind==="ac"?t.acCfg.get(nt.id):t.lightCfg.get(nt.id),Xt=-Math.PI/2+mt*2*Math.PI/Math.min(Ae,8),jt=nt.kind==="ac"?r.acs[nt.id]?.on:r.lights[nt.id]?.on,on=(Lt?.name||nt.id).length>16?`${(Lt?.name||nt.id).slice(0,15)}…`:Lt?.name||nt.id;return L(`button.ring-item${jt?".on":""}`,{style:{left:`${Te+Math.cos(Xt)*we}px`,top:`${Re+Math.sin(Xt)*we}px`},onclick:ln=>{ln.stopPropagation(),st(),ge(nt)},onpointerenter:()=>Ne(nt),onpointerleave:()=>Ne(null)},L("span.ring-icon",qe(nt.kind==="ac"?Lt?.type==="thermostat"?"thermo":"ac":Lt?.type||"bulb",17)),L("span.ring-name",on))});Le.replaceChildren(L("div.ring-dot",{style:{left:`${Te}px`,top:`${Re}px`}}),...je),Le.classList.remove("hidden"),Le.onpointerdown=nt=>{nt.target===Le&&st()}},toast:oe,anchorMenu:J}}const Ic=["sun","sofa","film","moon","door","bed","tv","sparkles"],Uc=["north","south","east","west"],ob=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Sd=["id","name","room","type","pos","y","rot","length","capabilities","color"],bd=["id","name","room","wall","pos","y","min","max"];class Gf extends Error{}const gt=n=>{throw new Gf(n)},zi=n=>typeof n=="number"&&Number.isFinite(n),ua=n=>Array.isArray(n)&&n.length===2&&n.every(zi),Ei=n=>Math.round(n*100)/100,Fr=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function ab(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(kr.some(s=>i[s])){for(const s of kr)delete i[s];i.linked=!0}return e}function lb(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Fr(s,kr)]));for(const s of n[t]||[]){delete s.linked;for(const r of kr)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function jo(n,e){(!n||typeof n!="object")&&gt(`${e}: a furniture item must be an object`),ca.includes(n.type)||gt(`${e}: unknown furniture type "${n.type}". Use one of: ${ca.join(", ")}`),ua(n.pos)||gt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Fr(n,ob);t.pos=t.pos.map(Ei),t.rot!=null&&(zi(t.rot)||gt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(zi(t[i])&&t[i]>.1&&t[i]<12)&&gt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(ua(t.size)&&t.size.every(i=>i>.1&&i<15))&&gt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&gt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&gt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Or(n,[e,t],i){const s=Bc(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&e>=r.rect[0]-.01&&e<=r.rect[0]+r.rect[2]+.01&&t>=r.rect[1]-.01&&t<=r.rect[1]+r.rect[3]+.01)}const Nc=(n,e)=>e?.level??Bc(n)[0].id,Al=(n,e,t)=>Nc(n,e)===Nc(n,t);function ds(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&gt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function wd(n,e){return Array.isArray(n)&&n.length===4&&n.every(zi)&&n[2]>.3&&n[3]>.3||gt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ei)}function cb(n,e){(!Array.isArray(e)||!e.length)&&gt('"operations" must be a non-empty list');const t=structuredClone(n);for(const l of["rooms","openings","furniture","lights","acs","scenes"])t[l]=t[l]||[];const i=t.furniture.length,s=t.openings.length,r=new Set,o=new Set,a=[],c=[],h=(l,d)=>((!Number.isInteger(l.index)||l.index<0||l.index>=i)&&gt(`${d}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(l.index)&&gt(`${d}: furniture #${l.index} is already removed in this edit`),l.index);return e.forEach((l,d)=>{const u=`Operation ${d+1} (${l?.op})`;switch((!l||typeof l!="object")&&gt(`Operation ${d+1} must be an object`),l.op){case"set_home":{l.name!=null&&(t.name=String(l.name).slice(0,60)),l.outdoorTemp!=null&&(zi(l.outdoorTemp)||gt(`${u}: outdoorTemp must be a number`),t.outdoorTemp=l.outdoorTemp),l.wallHeight!=null&&(zi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||gt(`${u}: wallHeight must be 1.8–6 m`),t.wallHeight=l.wallHeight),l.camera!=null&&(t.camera={...t.camera,...Fr(l.camera,["azimuth","elevation"])}),c.push("home settings");break}case"add_room":{(typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&gt(`${u}: "id" must be a short word like "office"`),t.rooms.some(g=>g.id===l.id)&&gt(`${u}: a room "${l.id}" already exists`),l.floor!=null&&!Ar.includes(l.floor)&&gt(`${u}: "floor" must be one of ${Ar.join(", ")}`);const f={id:l.id,name:String(l.name||l.id),rect:wd(l.rect,u),floor:l.floor||"oak"};l.level!=null&&(f.level=String(l.level)),t.rooms.push(f),c.push(`added room ${l.name||l.id}`);break}case"add_floor":case"update_floor":{const f=l.op==="add_floor";if((typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&gt(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of t[_])p.level??="ground"}let g=t.levels.find(_=>_.id===l.id);f&&g&&gt(`${u}: a floor "${l.id}" already exists`),!f&&!g&&gt(`${u}: there is no floor "${l.id}". Floors: ${t.levels.map(_=>_.id).join(", ")}`),f&&(g={id:l.id,name:String(l.name||l.id)},l.below?t.levels.unshift(g):t.levels.push(g)),l.name!=null&&(g.name=String(l.name).slice(0,40)),l.wallHeight!=null&&(zi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||gt(`${u}: wallHeight must be 1.8–6 m`),g.wallHeight=l.wallHeight),c.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=t.rooms[ds(t.rooms,l.id,"room")];if(l.name!=null&&(f.name=String(l.name)),l.rect!=null){const g=wd(l.rect,u),[_,p]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(l.moveContents!==!1&&(_||p)){const m=y=>Or({rooms:[f]},y);for(const y of t.furniture)Al(t,y,f)&&m(y.pos)&&(y.pos=[Ei(y.pos[0]+_),Ei(y.pos[1]+p)]);for(const y of[...t.lights,...t.acs])y.room===f.id&&(y.pos=[Ei(y.pos[0]+_),Ei(y.pos[1]+p)])}f.rect=g}l.floor!=null&&(Ar.includes(l.floor)||gt(`${u}: "floor" must be one of ${Ar.join(", ")}`),f.floor=l.floor),c.push(`updated room ${f.name}`);break}case"remove_room":{const f=ds(t.rooms,l.id,"room");[...t.lights,...t.acs].filter(p=>p.room===l.id).some(ii)&&gt(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=t.rooms[f];t.furniture.forEach((p,m)=>{m<i&&Al(t,p,_)&&Or({rooms:[_]},p.pos)&&r.add(m)}),t.lights=t.lights.filter(p=>p.room!==l.id),t.acs=t.acs.filter(p=>p.room!==l.id),t.rooms.splice(f,1),c.push(`removed room ${_.name}`);break}case"furnish_room":{const f=t.rooms[ds(t.rooms,l.room,"room")];Array.isArray(l.items)||gt(`${u}: "items" must be a list of furniture`),t.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Al(t,g,f)&&Or({rooms:[f]},g.pos)?.id===f.id&&r.add(_)}),l.items.forEach((g,_)=>a.push(jo(f.level&&!g?.level?{...g,level:f.level}:g,`${u}, item ${_+1}`))),c.push(`refurnished ${f.name} (${l.items.length} pieces)`);break}case"add_furniture":{const f=l.items||[l.item];f.forEach((g,_)=>a.push(jo(g,`${u}, item ${_+1}`))),c.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=h(l,u);t.furniture[f]=jo({...t.furniture[f],...l.set||{}},u),c.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=h(l,u);r.add(f),c.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=l.type||"door";["door","window","open"].includes(f)||gt(`${u}: "type" must be door, window or open`),(!ua(l.from)||!ua(l.to))&&gt(`${u}: "from" and "to" must be [x, z] points on a wall`),l.from[0]!==l.to[0]&&l.from[1]!==l.to[1]&&gt(`${u}: an opening must be horizontal or vertical`);const g={type:f,from:l.from.map(Ei),to:l.to.map(Ei)};l.level!=null&&(g.level=String(l.level)),f==="window"&&(zi(l.sill)&&(g.sill=l.sill),zi(l.head)&&(g.head=l.head)),t.openings.push(g),c.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(l.index)||l.index<0||l.index>=s)&&gt(`${u}: "index" must be 0–${s-1}`),o.add(l.index),c.push(`removed ${t.openings[l.index].type} #${l.index}`);break}case"add_light":case"add_ac":{const f=l.op==="add_light",g=f?t.lights:t.acs,_=Fr(l,f?Sd:bd);(typeof _.id!="string"||!_.id)&&gt(`${u}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===_.id)&&gt(`${u}: id "${_.id}" is taken`),f&&!Fl.includes(_.type)&&gt(`${u}: "type" must be one of ${Fl.join(", ")}`),!f&&!Uc.includes(_.wall)&&gt(`${u}: "wall" must be one of ${Uc.join(", ")}`),g.push(_),c.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=l.op==="update_light",g=f?t.lights:t.acs,_=ds(g,l.id,f?"light":"AC"),p=Fr(l.set,(f?Sd:bd).filter(m=>m!=="id"));(kr.some(m=>l.set?.[m])||l.set?.linked!=null)&&gt(`${u}: links to real devices are made in the editor, not here`),Object.assign(g[_],p),c.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=l.op==="remove_light",g=f?t.lights:t.acs,_=ds(g,l.id,f?"light":"AC");ii(g[_])&&gt(`${u}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(_,1);for(const m of t.scenes)delete m[f?"lights":"acs"]?.[p.id];c.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=l.op==="add_scene",g=f?l:{...t.scenes[ds(t.scenes,l.id,"scene")],...l.set||{}};f&&t.scenes.some(p=>p.id===l.id)&&gt(`${u}: a scene "${l.id}" already exists`),(typeof g.id!="string"||!g.id)&&gt(`${u}: "id" is required`),g.icon!=null&&!Ic.includes(g.icon)&&gt(`${u}: "icon" must be one of ${Ic.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(_.lights))p!=="*"&&!t.lights.some(y=>y.id===p)&&gt(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&gt(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&gt(`${u}: unknown AC "${p}"`);f?t.scenes.push(_):t.scenes[t.scenes.findIndex(p=>p.id===l.id)]=_,c.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=ds(t.scenes,l.id,"scene");c.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:gt(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((l,d)=>!r.has(d)).concat(a),t.openings=t.openings.filter((l,d)=>!o.has(d)),{plan:t,changes:c,warnings:Vf(t)}}function Vf(n){try{zc(structuredClone(n))}catch(t){gt(t.message)}const e=[];n.furniture.forEach((t,i)=>{ca.includes(t.type)||gt(`Furniture #${i} has unknown type "${t.type}"`),Or(n,t.pos,Nc(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Or({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function hb(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&gt('"plan" must be a floor plan object with a "rooms" list');const t=lb(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,r)=>jo(s,`Furniture #${r}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ii(s)&&![...t.lights||[],...t.acs||[]].some(r=>r.id===s.id));return i.length&&gt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Vf(t)}}const ub={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Cl(){return ca.map(n=>{const[e,t]=Bx({type:n});return{type:n,footprint:[Ei(e),Ei(t)],about:ub[n]||n}})}const Er={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Tr={warm:2700,neutral:4e3,cool:6500},Ho=(n,e,t)=>Math.min(t,Math.max(e,n)),Ed=n=>`${Math.round(n*100)}%`;class Fc extends Error{}const Fn=n=>{throw new Fc(n)};function db({store:n,config:e,raw:t,render:i,onAction:s}){const{state:r}=n,o=new Map(e.rooms.map(b=>[b.id,b.name]));function a(b){const B=b.capabilities;return B.length?[B.includes("brightness")&&"dims",B.includes("temp")&&"white temperature",B.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function c(b,B=r.lights[b.id]){if(!B.on)return"off";const k=["on"];return b.capabilities.includes("brightness")&&k.push(Ed(B.brightness)),B.color&&b.capabilities.includes("color")?k.push(`colour ${B.color}`):b.capabilities.includes("temp")&&k.push(`${B.temp} K`),k.join(", ")}function h(b,B=r.acs[b.id]){const k=`room ${B.roomTemp.toFixed(1)}°C`;return B.on?`on, ${B.mode}, target ${B.target}°C, fan ${B.fan} (${k})`:`off (${k})`}const l=b=>({id:b.id,name:b.name,room:b.room,type:b.type,abilities:b.capabilities,real:ii(b),...r.lights[b.id],brightness:Math.round(r.lights[b.id].brightness*100)}),d=b=>({id:b.id,name:b.name,room:b.room,real:ii(b),min:b.min,max:b.max,modes:n.acFeatures(b.id).modes,fans:n.acFeatures(b.id).fans,on:r.acs[b.id].on,target:r.acs[b.id].target,mode:r.acs[b.id].mode,fan:r.acs[b.id].fan,roomTemp:r.acs[b.id].roomTemp});function u(){const b=e.lights.filter(z=>r.lights[z.id].on).length,B=e.acs.filter(z=>r.acs[z.id].on).length,k=e.scenes.find(z=>z.id===r.scene),V=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${b} on), ${e.acs.length} air conditioners (${B} running).${k?` Active scene: ${k.name}.`:""}`];for(const z of e.rooms){const oe=e.lights.filter(Le=>Le.room===z.id),ae=e.acs.filter(Le=>Le.room===z.id);if(!oe.length&&!ae.length){V.push("",`${z.name} [${z.id}] — no devices`);continue}V.push("",`${z.name} [${z.id}]`);for(const Le of oe)V.push(`  • ${Le.name} [${Le.id}] — light (${Le.type}; ${a(Le)}): ${c(Le)}`);for(const Le of ae)V.push(`  • ${Le.name} [${Le.id}] — air conditioner (${Le.min}–${Le.max}°C): ${h(Le)}`)}return e.scenes.length&&V.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),V.join(`
`)}function f(){return{home:e.name,scene:r.scene,rooms:e.rooms.map(b=>({id:b.id,name:b.name,lights:e.lights.filter(B=>B.room===b.id).map(l),acs:e.acs.filter(B=>B.room===b.id).map(d)})),scenes:e.scenes.map(b=>({id:b.id,name:b.name}))}}const g=b=>String(b).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(b,B,k){b==null&&Fn(`Say which ${k} to change: ids, room ids, names, or "all".`);const V=Array.isArray(b)?b:[b];V.length||Fn(`The list of ${k} is empty.`);const z=new Set;for(const oe of V){const ae=g(oe);if(ae==="all"||ae==="*"||ae==="everything"){for(const J of B)z.add(J);continue}const Le=B.find(J=>J.id===oe);if(Le){z.add(Le);continue}const Fe=e.rooms.find(J=>J.id===oe||g(J.name)===ae);if(Fe){const J=B.filter(be=>be.room===Fe.id);J.length||Fn(`${Fe.name} has no ${k}.`);for(const be of J)z.add(be);continue}const We=B.filter(J=>g(J.name)===ae||g(`${o.get(J.room)} ${J.name}`)===ae);if(We.length===1){z.add(We[0]);continue}const q=B.filter(J=>g(`${o.get(J.room)} ${J.name} ${J.id}`).includes(ae));if((We.length>1||q.length>1)&&Fn(`"${oe}" matches several ${k}: ${(We.length>1?We:q).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),q.length===1){z.add(q[0]);continue}Fn(`No ${k.replace(/s$/,"")} matches "${oe}". Known: ${B.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...z]}function p(b){const B=g(b);if(Er[B])return Er[B];const k=String(b).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(k)?k.toLowerCase():(Fn(`Colour "${b}" is not understood. Use #rrggbb or one of ${Object.keys(Er).join(", ")}.`),null)}function m(b){const B=_(b.lights??b.targets??b.target,e.lights,"lights"),k=[],V=[];for(const z of B){const oe=z.capabilities,ae={};if(b.on!=null&&(ae.on=!!b.on),b.brightness!=null){const Le=Number(b.brightness);Number.isFinite(Le)||Fn('"brightness" is a percentage, 1–100.'),oe.includes("brightness")?(ae.brightness=Ho(Le>1||Le===0?Le/100:Le,.05,1),ae.on??=!0):k.push(`${z.name} cannot dim.`)}b.white!=null&&b.color_temperature==null&&(b.color_temperature=Tr[g(b.white)]??Fn('"white" is warm, neutral or cool.')),b.color_temperature!=null&&(oe.includes("temp")?(ae.temp=Ho(Number(b.color_temperature),2200,6500),ae.color=null,ae.on??=!0):k.push(`${z.name} has no adjustable white.`)),b.color!=null&&(oe.includes("color")?(ae.color=p(b.color),ae.on??=!0):k.push(`${z.name} cannot change colour.`)),b.toggle&&(ae.on=!r.lights[z.id].on),Object.keys(ae).length&&(n.setLight(z.id,ae),V.push(z))}return!V.length&&!k.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:V,notes:k}}function y(b){const B=_(b.acs??b.targets??b.target,e.acs,"air conditioners"),k=[],V=[];for(const z of B){const oe=n.acFeatures(z.id),ae={};if(b.temperature!=null){const Le=Math.round(Number(b.temperature));Number.isFinite(Le)||Fn('"temperature" is in °C.'),(Le<z.min||Le>z.max)&&k.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${Ho(Le,z.min,z.max)}.`),ae.target=Ho(Le,z.min,z.max)}b.mode!=null&&(oe.modes.includes(b.mode)||Fn(`${z.name} modes: ${oe.modes.join(", ")}.`),ae.mode=b.mode),b.fan!=null&&(oe.fans.includes(b.fan)||Fn(`${z.name} fan speeds: ${oe.fans.join(", ")}.`),ae.fan=b.fan),b.on!=null?ae.on=!!b.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(z.id,ae),V.push(z))}return V.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:V,notes:k}}function N(b){const B=g(b.scene??""),k=e.scenes.find(V=>V.id===b.scene||g(V.name)===B);return k||Fn(`No scene "${b.scene}". Scenes: ${e.scenes.map(V=>`${V.name} [${V.id}]`).join(", ")||"none"}.`),n.applyScene(k.id),k}function E(b,B,k){return[...b.map(z=>k==="light"?`${o.get(z.room)} · ${z.name}: ${c(z)}`:`${o.get(z.room)} · ${z.name}: ${h(z)}`),...B].join(`
`)}function A(b,B){const k=b.map(oe=>oe.name),V=k.length>3?`${k.length} ${B==="light"?"lights":"ACs"}`:k.join(", ");if(B==="light"){const oe=b.filter(We=>r.lights[We.id].on).length,ae=oe===b.length?"On":oe===0?"Off":"Set",Le=r.lights[b[0].id],Fe=b.length===1&&Le.on&&b[0].capabilities.includes("brightness")?` · ${Ed(Le.brightness)}`:"";return`${ae}: ${V}${Fe}`}const z=r.acs[b[0].id];return z.on?`${V} → ${z.target}° ${z.mode}`:`Off: ${V}`}const R={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},O={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Cl().map(b=>b.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},x=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:R,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Tr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Er).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const{changed:B,notes:k}=m(b);return{text:E(B,k,"light")||k.join(`
`),summary:B.length?A(B,"light"):k[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...R,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Bd},fan:{type:"string",enum:kd}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const{changed:B,notes:k}=y(b);return{text:E(B,k,"ac"),summary:A(B,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const B=N(b),k=e.lights.filter(V=>r.lights[V.id].on);return{text:`Scene "${B.name}" is on. Lights on now: ${k.map(V=>`${V.name} (${c(V)})`).join(", ")||"none"}.`,summary:`Scene · ${B.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const b=ab(t),B=(b.furniture||[]).map((k,V)=>({index:V,...k}));return{text:`${Td}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Cl().map(k=>`  ${k.type} — [${k.footprint.join(", ")}] — ${k.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...b,furniture:B},null,1)}`,data:{plan:{...b,furniture:B},catalogue:Cl()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Ar,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:O},item:O,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Fl.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Uc},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Ic},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(b){const{plan:B,changes:k,warnings:V}=cb(t,b.operations);return{text:`Saved: ${k.join("; ")}. The 3D model on the user's screen is updating now.`+(V.length?`
Check: ${V.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:b.note||fb(k.join(", ")),savePlan:B}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(b){const B=typeof b.plan=="string"?JSON.parse(b.plan):b.plan;for(const z of B?.furniture||[])delete z.index;const{plan:k,warnings:V}=hb(t,B);return{text:"Saved. The 3D model on the user's screen is updating now."+(V.length?`
Check: ${V.join("; ")}.`:""),summary:b.note||"Replaced the floor plan",savePlan:k}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(b){b.room&&!e.rooms.some(z=>z.id===b.room)&&Fn(`No room "${b.room}".`);const B=await i?.(b.room||null);B||Fn("The 3D view cannot draw right now.");const[k,V]=B.split(",");return{image:{data:V,mimeType:k.slice(5).split(";")[0]},text:`The 3D model${b.room?` of ${o.get(b.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],v=(b,B)=>b.group==="read"||b.group==="control"&&B?.control!==!1||b.group==="edit"&&B?.edit!==!1;function M(b){return x.filter(B=>v(B,b)).map(({name:B,title:k,description:V,inputSchema:z,annotations:oe})=>({name:B,title:k,description:V,inputSchema:z,annotations:oe}))}async function T(b,B,k,V){const z=x.find(oe=>oe.name===b);if(!z)return D(`Unknown tool "${b}". Tools: ${M(k).map(oe=>oe.name).join(", ")}.`,`Unknown tool ${b}`);if(!v(z,k))return D(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const oe=await z.run(B||{});z.group==="control"&&s?.({client:V,summary:oe.summary});const ae=[];oe.image&&ae.push({type:"image",...oe.image}),ae.push({type:"text",text:oe.text});const Le={content:ae,isError:!1,summary:oe.summary,quiet:oe.quiet||!1};return oe.data&&(Le.structuredContent=oe.data),oe.savePlan&&(Le.savePlan=oe.savePlan),oe.undo&&(Le.undo=!0),Le}catch(oe){return!(oe instanceof Fc)&&!(oe instanceof Gf)&&!(oe instanceof SyntaxError)&&console.error(oe),D(oe.message,`${z.title} failed: ${oe.message.length>80?`${oe.message.slice(0,78)}…`:oe.message}`)}}function D(b,B){return{content:[{type:"text",text:`Error: ${b}`}],isError:!0,summary:B}}function I(b,B,k,V){const[z,oe,ae,Le]=b,Fe=(q,J)=>({text:`${q}

${U(B)}`,summary:J,ok:!0}),We=(q,J=400)=>({text:`Not done: ${q}

The guide with every link: ${B}`,status:J,ok:!1,summary:`Link refused: ${q}`});try{if(z==="state"||!z)return{text:`${u()}

${U(B)}`,summary:"Looked at the home",ok:!0};if(k?.control===!1)return We("the owner has not allowed controlling devices through this link.",403);let q;if(z==="light"){const J={lights:[oe]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="toggle")J.toggle=!0;else if(ae==="brightness")J.brightness=Number(Le);else if(Tr[ae])J.color_temperature=Tr[ae];else if(ae==="kelvin")J.color_temperature=Number(Le);else if(ae==="color")J.color=Le;else return We(`unknown light action "${ae}".`);return q=m(J),s?.({client:V,summary:A(q.changed,"light")}),Fe(`Done.
${E(q.changed,q.notes,"light")}`,A(q.changed,"light"))}if(z==="ac"){const J={acs:[oe]};if(ae==="on"||ae==="off")J.on=ae==="on";else if(ae==="temp")J.temperature=Number(Le);else if(ae==="mode")J.mode=Le;else if(ae==="fan")J.fan=Le;else return We(`unknown AC action "${ae}".`);return q=y(J),s?.({client:V,summary:A(q.changed,"ac")}),Fe(`Done.
${E(q.changed,q.notes,"ac")}`,A(q.changed,"ac"))}if(z==="scene"){const J=N({scene:oe});return s?.({client:V,summary:`Scene · ${J.name}`}),Fe(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(z==="room"||z==="all"){const J=z==="room"?oe:"all",[be,Ke]=z==="room"?[ae,Le]:[oe,ae];if(z==="all"&&be==="off"){n.setAllLights(!1);for(const Ie of e.acs)n.setAC(Ie.id,{on:!1});return s?.({client:V,summary:"Everything off"}),Fe("Done. Every light and air conditioner is off.","Everything off")}if(be==="lights"&&(Ke==="on"||Ke==="off")){q=m({lights:[J],on:Ke==="on"});const Ie=`${Ke==="on"?"On":"Off"}: ${J==="all"?"all lights":`${o.get(J)||J} lights`}`;return s?.({client:V,summary:Ie}),Fe(`Done.
${E(q.changed,q.notes,"light")}`,Ie)}if(be==="acs"&&(Ke==="on"||Ke==="off")){q=y({acs:[J],on:Ke==="on"});const Ie=`${Ke==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${o.get(J)||J} ACs`}`;return s?.({client:V,summary:Ie}),Fe(`Done.
${E(q.changed,q.notes,"ac")}`,Ie)}}return We(`"${b.join("/")}" is not an action link.`,404)}catch(q){return q instanceof Fc||console.error(q),We(q.message)}}const U=b=>`The home now:
${u()}

All actions: ${b}`;function C(b){const B=[b?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",b?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${B.length?` and ${B.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(b?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function F(b,B){const k=B?.control!==!1,V=B?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),k||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${b}/mcp\` (Streamable HTTP, no sign-in). Tools: ${M(B).map(oe=>oe.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${b}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${b}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${b}/api/tools\`; OpenAPI: \`${b}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${b}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",u(),"```",""),z.push(`Fresh state at any time: ${b}/do/state`,""),k){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${b}/do/all/lights/on`),z.push(`- All lights off: ${b}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${b}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${b}/do/all/off`);for(const oe of e.scenes)z.push(`- Scene "${oe.name}": ${b}/do/scene/${encodeURIComponent(oe.id)}`);for(const oe of e.rooms){const ae=e.lights.filter(Fe=>Fe.room===oe.id),Le=e.acs.filter(Fe=>Fe.room===oe.id);if(!(!ae.length&&!Le.length)){z.push("",`### ${oe.name}`),ae.length>1&&z.push(`- All ${oe.name} lights: on ${b}/do/room/${oe.id}/lights/on · off ${b}/do/room/${oe.id}/lights/off`);for(const Fe of ae){const We=`${b}/do/light/${encodeURIComponent(Fe.id)}`,q=[`on ${We}/on`,`off ${We}/off`];if(Fe.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])q.push(`${J}% ${We}/brightness/${J}`);if(Fe.capabilities.includes("temp"))for(const J of Object.keys(Tr))q.push(`${J} white ${We}/${J}`);if(Fe.capabilities.includes("color"))for(const J of Object.keys(Er))q.push(`${J} ${We}/color/${J}`);z.push(`- ${Fe.name} [${c(Fe)}]: ${q.join(" · ")}`)}for(const Fe of Le){const We=`${b}/do/ac/${encodeURIComponent(Fe.id)}`,q=n.acFeatures(Fe.id),J=[];for(let be=Math.max(Fe.min,17);be<=Math.min(Fe.max,28);be++)J.push(`${be}° ${We}/temp/${be}`);z.push(`- ${Fe.name} [${h(Fe)}]: on ${We}/on · off ${We}/off`),z.push(`  - temperature (switches it on): ${J.join(" · ")}`),z.push(`  - mode: ${q.modes.map(be=>`${be} ${We}/mode/${be}`).join(" · ")}`),z.push(`  - fan: ${q.fans.map(be=>`${be} ${We}/fan/${be}`).join(" · ")}`)}}}z.push("")}if(V){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${b}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const oe=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${oe}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(Td,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(b){const{op:B,permissions:k,base:V,client:z}=b;switch(B){case"tools":return{tools:M(k)};case"call":return T(b.tool,b.arguments,k,z);case"guide":return{text:F(V,k)};case"instructions":return{text:C(k)};case"link":return I(b.path||[],V,k,z);default:return{error:`Unknown request ${B}`}}}}}const fb=n=>n.charAt(0).toUpperCase()+n.slice(1),Td=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,pb=720,Ad=360,Cd=480,mb=600;function gb(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Cd,Math.max(Ad,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=pb&&n>e*.8){const s=Math.min(Cd,Math.max(Ad,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=mb&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const _b=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function vb(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const r=e.lights.filter(a=>a.room===s).map(a=>a.id),o=t.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const xb=900;let Rl=0,Rd=0;function Mb(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Pd(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Ld(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const Pl=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function yb(){const n=Mb();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(Pd(n)){Ld(n,e),Rl=i+xb,Pl(t);return}if(i<Rl){Pl(t);return}e!=="pointermove"&&i-Rd>1e3&&(Rd=i,Ld(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<Rl||Pd(n))&&Pl(t)},{capture:!0,passive:!1})}}Rc();const Ll=[62,50],Js=document.getElementById("app");qn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));qn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}function Dd(){const n=document.body.appendChild(L("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function Sb(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function bb(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Br(n,e){console.error(e),Js.replaceChildren(L("div.fatal",L("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",L("code",String(e?.message||e)))),String(e?.message||e)}async function wb(){let n,e;try{e=await kc(),n=zc(structuredClone(e))}catch(T){Br("Could not open this home",T);return}const t=Dp(n);ap(n);const i=[...n.lights,...n.acs].some(ii);if(!t.restored&&!i){const T=n.scenes.find(D=>D.id==="cozy")||n.scenes[1]||n.scenes[0];T&&t.applyScene(T.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=rb(Js,n,t,{onFocus:T=>s?.focus(T),onMenu:(T,D)=>{if(D!=="escape"){if(D!=="agent")if(D==="scan")Sb("scan",r.room!=="all"?r.room:null);else if(D==="kiosk"){const{on:I,ok:U}=XS();r.setKioskIcon(I),r.toast(U?I?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else D==="layout"?r.openSheet({kind:"display"}):bb()}}});try{let T=function(I){if(I.kind==="ac"||I.kind==="group"){r.openSheet({kind:I.kind,id:I.id});return}const U=t.lightCfg.get(I.id);if(U.dumb||U.plate&&!ii(U)){D(I);return}r.openSheet({kind:"light",id:I.id})},D=function(I){if(I)if(I.kind==="light"){const U=t.lightCfg.get(I.id);if(U.dumb){const C=U.poweredBy&&t.lightCfg.get(U.poweredBy);C&&s.highlight(C.id),r.toast(C?`${U.name} is powered by ${C.name}${ii(C)?"":" (a plain switch)"}`:`${U.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(U.plate&&!ii(U)){s.highlight(U.id,2);const C=n.lights.filter(F=>F.poweredBy===U.id).map(F=>F.name);r.toast(`${U.name} is a plain switch${C.length?` for ${C.join(", ")}`:""}`);for(const F of n.lights)F.poweredBy===U.id&&s.highlight(F.id,2);return}r.confirmPower(U,!t.state.lights[I.id].on,()=>{t.toggleLight(I.id);for(const C of n.lights)C.poweredBy===I.id&&s.highlight(C.id,2)})}else I.kind==="ac"?r.openSheet(I):I.kind==="room"&&r.selectRoom(I.id)};s=Ff(r.canvas,n,t,{level:Eb(n),onLevel(I){r.levelShown(I);try{localStorage.setItem(Wf(n),I)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:I=>D(I),onAmbiguous:(I,U,C)=>r.choose(I,U,F=>C==="hold"?T(F):D(F),{onHover:F=>{F?.kind==="light"&&s.highlight(F.id,1.2)}}),onHold:I=>T(I)})}catch(T){Br("3D view failed to start",T);return}r.attach(s),qS(),mp(n,(T,D)=>s.setPresence(T,D));let o=new Map;$x(n,{sources(T){r.setTimerSources(T);const D=new Map;for(const[I,U]of T)D.set(U.entity,[...D.get(U.entity)||[],I]);o=new Map;for(const I of D.values()){const U=I.filter(C=>!n.lights.find(F=>F.id===C)?.plate);for(const C of U.length?U:I)o.set(C,!0)}},tick(T){r.setTimers(T),s.setTimers(new Map([...T].filter(([D])=>o.has(D))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[T,D]=a.split(",").map(Number);s.setSun({azimuth:T,elevation:D})}else pp(T=>s.setSun(T));const c=dp(n).map((T,D)=>({...T,color:ha[D%ha.length]}));c.length&&(s.setGroups(c),r.setGroups(c,{toggle:(T,D)=>fp(T.id,D).catch(I=>r.toast(`${T.name}: ${I.message||I}`)),show:(T,D)=>s.showGroup(T.id,D)}));const h=document.documentElement,[l,d,u,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(f?{x:l,y:d,width:u,height:f}:null),_=null,p=innerWidth>=600;function m(){if(!qn)return;const T=gb(innerWidth,innerHeight,g,If()),D=innerWidth>=600;if(_&&D&&!p&&s.intro(),p=D,_b(_,T))return;const I=_&&_.kind!==T.kind;_=T,h.classList.toggle("split",T.kind==="split"),h.classList.toggle("table",T.kind==="table");for(const[U,C]of[["--split-start",T.start],["--split-end",T.end]])C==null?h.style.removeProperty(U):h.style.setProperty(U,`${Math.round(C)}px`);I&&(r.relayout(),A())}si.setFold=T=>{g=T||null,m()},window.addEventListener("house3d:layout",m),window.addEventListener("resize",m),m();const y=n.levels.length>1?44:0,N=n.hideRoomList===!0;h.classList.toggle("no-list",N);const E=n.scenesDock;h.dataset.dock=E;function A(){const T=qn?50+Dd():Ll[0],D=innerWidth<600;N&&(E==="top"||D)?s.setInsets(T+84,y):N&&E==="bottomRight"?s.setInsets(T,y+90):N?s.setInsets(T,y,E==="rail"?84:112):qn?s.setInsets(50+Dd(),(_?.kind==="stack"?36:0)+y):s.setInsets(Ll[0],Ll[1]+y)}A(),new ResizeObserver(()=>qn?A():s.resize()).observe(r.canvas);const R=()=>{s.setRunning(!0),s.intro()},O=()=>{s.setRunning(!1)};if(si.shown=R,si.hidden=()=>{O(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},si.setNotch=T=>r.setNotch(T),qn){let T=null;window.addEventListener("pointerdown",D=>{const I=_?.kind==="split"?_.end:0;T=D.clientX>=I&&D.clientX-I<28?{x:D.clientX,y:D.clientY}:null},!0),window.addEventListener("pointerup",D=>{const I=T&&D.clientX-T.x>56&&Math.abs(D.clientY-T.y)<80;T=null,I&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{T=null},!0)}si.applyRemote=T=>t.applyRemote(T),t.onSettled=cp,hp(T=>t.applyRemote(T)),si.adopt=T=>t.adopt(T),si.share=()=>t.share(),si.widget=T=>{t.source="Widget";try{for(const D of[].concat(T))vb(t,n,D)}finally{t.source=null}},si.openDevice=T=>{t.acCfg.has(T)?r.openSheet({kind:"ac",id:T}):t.lightCfg.has(T)?r.openSheet({kind:"light",id:T}):n.rooms.some(D=>D.id===T)&&(r.closeSheet(),r.selectRoom(T))};const x=db({store:t,config:n,raw:e,render:T=>Tb(n,t,T),onAction:({client:T,summary:D})=>{D&&r.toast(D,T||"AI")}});si.agent=async T=>{t.source=T.client||"AI";try{return JSON.stringify(await x.handle(T))}finally{t.source=null}},si.agentLive=T=>r.setAgentLive(!!T),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,si.openAtLogin=T=>{},t.onDeviceError=(T,D)=>{const I=t.lightCfg.get(T)?.name||t.acCfg.get(T)?.name||T;r.toast(`${I}: ${D}`)};const v=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?O():v());for(const T of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(T,v,{passive:!0});const M=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(M)?r.openSheet({kind:"ac",id:M}):t.lightCfg.has(M)&&r.openSheet({kind:"light",id:M}),R(),t.summary(),window.__house={store:t,world:s,panel:r,config:n}}const Wf=n=>`house.level:${n.name}`;function Eb(n){try{return localStorage.getItem(Wf(n))}catch{return null}}async function Tb(n,e,t){const i=L("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=L("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Ff(i,n,e,{onHover(){},onPick(){}}),r.setInsets(0,0),t&&r.focus({kind:"room",id:t}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}yb();const Go=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Go==="editor"?(document.documentElement.classList.add("mode-editor"),eo(()=>import("./editor-wmfeP7h_.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Js)).catch(n=>Br("Editor failed to start",n))):Go==="scan"?(document.documentElement.classList.add("mode-scan"),eo(()=>import("./scan-Cf8svmrz.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Js)).catch(n=>Br("Scan page failed to start",n))):Go==="agent"?eo(()=>import("./console-DxkGLzI3.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Js)).catch(n=>Br("AI Access failed to start",n)):Go==="island"?(document.documentElement.classList.add("mode-island"),eo(()=>import("./island-C_B_u8hn.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Js)).catch(n=>console.error(n))):wb();export{Dp as A,Jo as B,Je as C,ca as F,Cb as L,Vn as M,_s as Q,Ah as R,Rb as S,vp as W,Cp as a,Lb as b,Od as c,kc as d,Bc as e,qn as f,Dn as g,L as h,qe as i,ii as j,Ff as k,Tp as l,Bx as m,zc as n,Mp as o,Wn as p,si as q,yp as r,Ep as s,Db as t,Ib as u,EM as v,TM as w,Ar as x,Fl as y,Pb as z};
